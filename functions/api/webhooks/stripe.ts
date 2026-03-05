/**
 * Pages Function: POST /api/webhooks/stripe
 *
 * Handles Stripe webhook events:
 *   - checkout.session.completed  → activate subscription, update tier
 *   - customer.subscription.updated → update tier
 *   - customer.subscription.deleted → downgrade to pulse
 */

import { createClient } from '@supabase/supabase-js';
import Stripe from 'stripe';
import type { Tier } from '../../../src/types';

interface Env {
  SUPABASE_URL:              string;
  SUPABASE_SERVICE_ROLE_KEY: string;
  STRIPE_SECRET_KEY:         string;
  STRIPE_WEBHOOK_SECRET:     string;
}

const PRICE_TO_TIER: Record<string, Tier> = {
  price_wave_placeholder:    'wave',    // replace with real Stripe Price IDs
  price_current_placeholder: 'current',
  price_sync_placeholder:    'sync',
};

async function getTierFromSubscription(
  stripe: Stripe,
  subscriptionId: string,
): Promise<Tier | null> {
  const sub = await stripe.subscriptions.retrieve(subscriptionId, {
    expand: ['items.data.price'],
  });
  const priceId = (sub.items.data[0]?.price as Stripe.Price)?.id ?? '';
  return PRICE_TO_TIER[priceId] ?? null;
}

export const onRequestPost: PagesFunction<Env> = async (ctx) => {
  const { request, env } = ctx;

  const sig  = request.headers.get('stripe-signature') ?? '';
  const body = await request.text();

  let event: Stripe.Event;
  const stripe = new Stripe(env.STRIPE_SECRET_KEY, { apiVersion: '2026-02-25.clover' });

  try {
    event = await stripe.webhooks.constructEventAsync(body, sig, env.STRIPE_WEBHOOK_SECRET);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Webhook signature verification failed';
    return new Response(JSON.stringify({ error: msg }), { status: 400 });
  }

  const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;
      if (session.mode !== 'subscription') break;

      const userId  = session.metadata?.user_id;
      const tier    = session.metadata?.tier as Tier | undefined;
      const subId   = session.subscription as string;
      const custId  = session.customer as string;

      if (!userId || !tier) break;

      await supabase.from('users').update({
        subscription_tier:     tier,
        stripe_customer_id:    custId,
        stripe_subscription_id: subId,
        updated_at:            new Date().toISOString(),
      }).eq('id', userId);
      break;
    }

    case 'customer.subscription.updated': {
      const sub    = event.data.object as Stripe.Subscription;
      const custId = sub.customer as string;
      const tier   = await getTierFromSubscription(stripe, sub.id);
      if (!tier) break;

      await supabase.from('users').update({
        subscription_tier:     tier,
        stripe_subscription_id: sub.id,
        updated_at:            new Date().toISOString(),
      }).eq('stripe_customer_id', custId);
      break;
    }

    case 'customer.subscription.deleted': {
      const sub    = event.data.object as Stripe.Subscription;
      const custId = sub.customer as string;

      await supabase.from('users').update({
        subscription_tier:     'pulse',
        stripe_subscription_id: null,
        updated_at:            new Date().toISOString(),
      }).eq('stripe_customer_id', custId);
      break;
    }
  }

  return Response.json({ received: true });
};
