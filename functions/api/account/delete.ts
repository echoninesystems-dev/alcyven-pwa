/**
 * Pages Function: POST /api/account/delete
 *
 * Permanent account deletion:
 *   1. Cancel Stripe subscription (if any)
 *   2. Delete all user data rows
 *   3. Delete auth user via service role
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

  // 1. Get Stripe subscription ID before deleting profile
  const { data: profile } = await supabase
    .from('users')
    .select('stripe_subscription_id')
    .eq('id', user.id)
    .single();

  // 2. Cancel Stripe subscription
  if (profile?.stripe_subscription_id) {
    try {
      const stripe = new Stripe(env.STRIPE_SECRET_KEY, { apiVersion: '2026-02-25.clover' });
      await stripe.subscriptions.cancel(profile.stripe_subscription_id);
    } catch {
      // non-fatal — proceed with deletion
    }
  }

  // 3. Delete data rows (RLS enforced, service role bypasses for deletion)
  await supabase.from('email_preferences').delete().eq('user_id', user.id);
  await supabase.from('partners').delete().eq('user_id', user.id);
  await supabase.from('users').delete().eq('id', user.id);

  // 4. Delete auth user
  await supabase.auth.admin.deleteUser(user.id);

  return Response.json({ deleted: true });
};
