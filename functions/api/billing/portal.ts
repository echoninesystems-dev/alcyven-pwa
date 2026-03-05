/**
 * Pages Function: POST /api/billing/portal
 *
 * Creates a Stripe Customer Portal session for subscription management.
 */

import { createClient } from '@supabase/supabase-js';
import Stripe from 'stripe';

interface Env {
  SUPABASE_URL:              string;
  SUPABASE_SERVICE_ROLE_KEY: string;
  STRIPE_SECRET_KEY:         string;
}

export const onRequestPost: PagesFunction<Env> = async (ctx) => {
  const { request, env } = ctx;

  const jwt = request.headers.get('Authorization')?.slice(7);
  if (!jwt) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
  const { data: { user }, error: authErr } = await supabase.auth.getUser(jwt);
  if (authErr || !user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const { data: profile } = await supabase
    .from('users')
    .select('stripe_customer_id')
    .eq('id', user.id)
    .single();

  if (!profile?.stripe_customer_id) {
    return Response.json({ error: 'No Stripe customer found.' }, { status: 404 });
  }

  const stripe  = new Stripe(env.STRIPE_SECRET_KEY, { apiVersion: '2026-02-25.clover' });
  const origin  = new URL(request.url).origin;

  const portalSession = await stripe.billingPortal.sessions.create({
    customer:   profile.stripe_customer_id,
    return_url: `${origin}/settings?tab=billing`,
  });

  return Response.json({ url: portalSession.url });
};
