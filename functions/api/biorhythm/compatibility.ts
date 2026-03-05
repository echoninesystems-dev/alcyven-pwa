/**
 * Pages Function: POST /api/biorhythm/compatibility
 *
 * Sync tier only. Reads user's birthdate from DB; accepts partner birthdate.
 */

import { createClient } from '@supabase/supabase-js';

interface Env {
  SUPABASE_URL:              string;
  SUPABASE_SERVICE_ROLE_KEY: string;
  ALCYVEN_API_KEY:           string;
  ALCYVEN_API_URL:           string;
}

export const onRequestPost: PagesFunction<Env> = async (ctx) => {
  const { request, env } = ctx;

  // ── Auth ────────────────────────────────────────────────────────────────────
  const jwt = request.headers.get('Authorization')?.slice(7);
  if (!jwt) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
  const { data: { user }, error: authErr } = await supabase.auth.getUser(jwt);
  if (authErr || !user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  // ── Tier check — Sync only ──────────────────────────────────────────────────
  const { data: profile } = await supabase
    .from('users')
    .select('birthdate, subscription_tier')
    .eq('id', user.id)
    .single();

  if (!profile?.birthdate) return Response.json({ error: 'Profile not found' }, { status: 404 });

  if (profile.subscription_tier !== 'sync') {
    return Response.json({ error: 'Sync subscription required for compatibility.' }, { status: 403 });
  }

  // ── Body — partner birthdate ─────────────────────────────────────────────────
  let body: { partner_birthdate?: string };
  try { body = await request.json() as { partner_birthdate?: string }; }
  catch { return Response.json({ error: 'Invalid JSON' }, { status: 400 }); }

  if (!body.partner_birthdate) {
    return Response.json({ error: 'partner_birthdate is required' }, { status: 400 });
  }

  // ── Proxy ───────────────────────────────────────────────────────────────────
  const workerRes = await fetch(`${env.ALCYVEN_API_URL}/compatibility`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json', 'X-API-Key': env.ALCYVEN_API_KEY },
    body: JSON.stringify({
      birthdate_1: profile.birthdate,
      birthdate_2: body.partner_birthdate,
    }),
  });

  const data = await workerRes.json();
  return Response.json(data, { status: workerRes.status });
};
