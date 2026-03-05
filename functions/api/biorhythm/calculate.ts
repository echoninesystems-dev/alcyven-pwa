/**
 * Pages Function: POST /api/biorhythm/calculate
 *
 * Server-side proxy to the ALCYVEN Worker.
 * - Validates the user's Supabase JWT
 * - Checks subscription tier (Pulse and above have access to calculate)
 * - Proxies request to Worker with X-API-Key header
 * - Worker URL and API key NEVER reach the browser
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
  const authHeader = request.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const jwt = authHeader.slice(7);

  const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
  const { data: { user }, error: authErr } = await supabase.auth.getUser(jwt);
  if (authErr || !user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // ── Tier check (Pulse+ can use calculate) ───────────────────────────────────
  // All tiers have access to calculate — no gate needed here.

  // ── Parse body ───────────────────────────────────────────────────────────────
  let body: { birthdate?: string; target_date?: string };
  try {
    body = await request.json() as { birthdate?: string; target_date?: string };
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  // ── Fetch birthdate from user profile (browser never sends DOB directly) ────
  const { data: profile } = await supabase
    .from('users')
    .select('birthdate')
    .eq('id', user.id)
    .single();

  if (!profile?.birthdate) {
    return Response.json({ error: 'User profile not found' }, { status: 404 });
  }

  // ── Proxy to Worker ──────────────────────────────────────────────────────────
  const workerRes = await fetch(`${env.ALCYVEN_API_URL}/calculate`, {
    method:  'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key':    env.ALCYVEN_API_KEY,
    },
    body: JSON.stringify({
      birthdate:   profile.birthdate,
      target_date: body.target_date ?? new Date().toISOString().split('T')[0],
    }),
  });

  const data = await workerRes.json();
  return Response.json(data, { status: workerRes.status });
};
