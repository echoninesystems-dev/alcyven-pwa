/**
 * Pages Function: POST /api/biorhythm/forecast
 *
 * Wave (7d) and Current/Sync (30d) tier gate enforced here.
 */

import { createClient } from '@supabase/supabase-js';
import type { Tier } from '../../../src/types';

interface Env {
  SUPABASE_URL:              string;
  SUPABASE_SERVICE_ROLE_KEY: string;
  ALCYVEN_API_KEY:           string;
  ALCYVEN_API_URL:           string;
}

const MAX_DAYS: Record<Tier, number> = {
  pulse:   0,
  wave:    7,
  current: 30,
  sync:    30,
};

export const onRequestPost: PagesFunction<Env> = async (ctx) => {
  const { request, env } = ctx;

  // ── Auth ────────────────────────────────────────────────────────────────────
  const jwt = request.headers.get('Authorization')?.slice(7);
  if (!jwt) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
  const { data: { user }, error: authErr } = await supabase.auth.getUser(jwt);
  if (authErr || !user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  // ── User profile + tier ──────────────────────────────────────────────────────
  const { data: profile } = await supabase
    .from('users')
    .select('birthdate, subscription_tier')
    .eq('id', user.id)
    .single();

  if (!profile?.birthdate) return Response.json({ error: 'Profile not found' }, { status: 404 });

  const tier    = (profile.subscription_tier ?? 'pulse') as Tier;
  const maxDays = MAX_DAYS[tier];

  if (maxDays === 0) {
    return Response.json({ error: 'Wave subscription required for forecast.' }, { status: 403 });
  }

  // ── Body ─────────────────────────────────────────────────────────────────────
  let body: { start_date?: string; days?: number };
  try { body = await request.json() as { start_date?: string; days?: number }; }
  catch { return Response.json({ error: 'Invalid JSON' }, { status: 400 }); }

  const requestedDays = body.days ?? maxDays;
  const days = Math.min(requestedDays, maxDays); // enforce tier ceiling

  // ── Proxy ───────────────────────────────────────────────────────────────────
  const workerRes = await fetch(`${env.ALCYVEN_API_URL}/forecast`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json', 'X-API-Key': env.ALCYVEN_API_KEY },
    body: JSON.stringify({
      birthdate:  profile.birthdate,
      start_date: body.start_date ?? new Date().toISOString().split('T')[0],
      days,
    }),
  });

  const data = await workerRes.json();
  return Response.json(data, { status: workerRes.status });
};
