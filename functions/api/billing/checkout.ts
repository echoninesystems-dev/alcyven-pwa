/**
 * Pages Function: POST /api/billing/checkout
 *
 * Creates a Stripe Checkout Session for tier upgrades.
 */

import { createClient } from '@supabase/supabase-js';
import Stripe from 'stripe';
import type { Tier } from '../../../src/types';

interface Env {
  SUPABASE_URL:              string;
  SUPABASE_SERVICE_ROLE_KEY: string;
  STRIPE_SECRET_KEY:         string;
}

const STRIPE_PRICE_IDS: Record<Exclude<Tier, 'pulse'>, string> = {
  wave:    'price_wave_placeholder',     // replace with actual Stripe Price ID
  current: 'price_current_placeholder', // replace with actual Stripe Price ID
  sync:    'price_sync_placeholder',    // replace with actual Stripe Price ID
};

export const onRequestPost: PagesFunction<Env> = async (ctx) => {
  const { request, env } = ctx;

  const jwt = request.headers.get('Authorization')?.slice(7);
  if (!jwt) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
  const { data: { user }, error: authErr } = await supabase.auth.getUser(jwt);
  if (authErr || !user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const { data: profile } = await supabase
    .from('users')
    .select('email, stripe_customer_id')
    .eq('id', user.id)
    .single();

  let body: { tier?: Tier };
  try { body = await request.json() as { tier?: Tier }; }
  catch { return Response.json({ error: 'Invalid JSON' }, { status: 400 }); }

  const tier = body.tier;
  if (!tier || tier === 'pulse') {
    return Response.json({ error: 'Invalid tier' }, { status: 400 });
  }

  const priceId = STRIPE_PRICE_IDS[tier as Exclude<Tier, 'pulse'>];
  if (!priceId || priceId.includes('placeholder')) {
    return Response.json({ error: 'Stripe price not configured — add real Price IDs to checkout.ts' }, { status: 500 });
  }

  const stripe = new Stripe(env.STRIPE_SECRET_KEY, { apiVersion: '2026-02-25.clover' });

  const origin = new URL(request.url).origin;

  const session = await stripe.checkout.sessions.create({
    mode:               'subscription',
    customer:           profile?.stripe_customer_id ?? undefined,
    customer_email:     !profile?.stripe_customer_id ? (profile?.email ?? undefined) : undefined,
    line_items:         [{ price: priceId, quantity: 1 }],
    success_url:        `${origin}/?upgraded=true`,
    cancel_url:         `${origin}/settings?tab=billing`,
    metadata:           { user_id: user.id, tier },
    allow_promotion_codes: true,
  });

  return Response.json({ url: session.url });
};
