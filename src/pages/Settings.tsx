/**
 * Settings page — account info, billing/upgrade, data deletion, email prefs.
 */

import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import Layout from '../components/Layout';
import Disclaimer from '../components/Disclaimer';
import type { Tier } from '../types';

const TIERS: { tier: Tier; name: string; price: string; tagline: string; features: string[] }[] = [
  {
    tier:     'pulse',
    name:     'Pulse',
    price:    'Free',
    tagline:  'Enough to feel it',
    features: ["Today's 4 cycle scores", 'Animated wave chart', 'Basic interpretations', 'Daily cycle email'],
  },
  {
    tier:     'wave',
    name:     'Wave',
    price:    '$9.99/mo',
    tagline:  'Your week in full view',
    features: ['Everything in Pulse', '7-day forecast', 'Deeper interpretation text', 'Weekly digest email'],
  },
  {
    tier:     'current',
    name:     'Current',
    price:    '$19.99/mo',
    tagline:  'Deep intelligence, daily',
    features: ['Everything in Wave', '30-day forecast', 'Full interpretation depth', 'Peak day alerts', 'Shareable cycle cards'],
  },
  {
    tier:     'sync',
    name:     'Sync',
    price:    '$29.99/mo',
    tagline:  'Two people, one rhythm',
    features: ['Everything in Current', '2-person support', 'Shared compatibility dashboard', 'Compatibility scoring'],
  },
];

const TIER_ORDER: Tier[] = ['pulse', 'wave', 'current', 'sync'];

// ─── Email Prefs Sub-Component ────────────────────────────────────────────────

interface EmailPrefsTabProps {
  userId: string;
  onSave: (daily: boolean, weekly: boolean) => void;
}

function EmailPrefsTab({ userId, onSave }: EmailPrefsTabProps) {
  const [daily, setDaily]   = useState(true);
  const [weekly, setWeekly] = useState(false);

  useEffect(() => {
    if (!userId) return;
    supabase
      .from('email_preferences')
      .select('*')
      .eq('user_id', userId)
      .single()
      .then(({ data }) => {
        if (data) { setDaily(data.daily_digest); setWeekly(data.weekly_digest); }
      });
  }, [userId]);

  return (
    <div className="flex flex-col gap-4">
      <div className="card flex flex-col gap-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={daily}
            onChange={e => setDaily(e.target.checked)}
            className="mt-0.5 rounded border-border bg-surface text-teal focus:ring-teal"
          />
          <div>
            <p className="text-textBase text-sm font-medium">Daily Cycle Digest</p>
            <p className="text-textSub text-xs mt-0.5">Today's 4 cycle scores every morning.</p>
          </div>
        </label>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={weekly}
            onChange={e => setWeekly(e.target.checked)}
            className="mt-0.5 rounded border-border bg-surface text-teal focus:ring-teal"
          />
          <div>
            <p className="text-textBase text-sm font-medium">Weekly Forecast Digest</p>
            <p className="text-textSub text-xs mt-0.5">7-day outlook every Sunday. Wave tier and above.</p>
          </div>
        </label>
      </div>
      <button className="btn-primary w-full" onClick={() => onSave(daily, weekly)}>
        Save preferences
      </button>
    </div>
  );
}

// ─── Main Settings Page ───────────────────────────────────────────────────────

export default function Settings() {
  const { profile, user, signOut, refreshProfile } = useAuth();
  const [searchParams]   = useSearchParams();
  const [tab, setTab]    = useState(searchParams.get('tab') ?? 'account');
  const [upgradeLoading, setUpgradeLoading] = useState<Tier | null>(null);
  const [deleteConfirm, setDeleteConfirm]   = useState(false);
  const [deleteLoading, setDeleteLoading]   = useState(false);
  const [error, setError]                   = useState<string | null>(null);
  const [successMsg, setSuccessMsg]         = useState<string | null>(null);

  const currentTier = (profile?.subscription_tier ?? 'pulse') as Tier;

  async function handleUpgrade(tier: Tier) {
    if (tier === 'pulse') return;
    setUpgradeLoading(tier);
    setError(null);
    try {
      const res = await fetch('/api/billing/checkout', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ tier }),
      });
      const json = await res.json() as { url?: string; error?: string };
      if (json.error) throw new Error(json.error);
      if (json.url) window.location.href = json.url;
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to start checkout.');
    } finally {
      setUpgradeLoading(null);
    }
  }

  async function handleManageBilling() {
    setError(null);
    try {
      const res = await fetch('/api/billing/portal', { method: 'POST' });
      const json = await res.json() as { url?: string; error?: string };
      if (json.error) throw new Error(json.error);
      if (json.url) window.location.href = json.url;
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to open billing portal.');
    }
  }

  async function handleDeleteAccount() {
    setDeleteLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/account/delete', { method: 'POST' });
      const json = await res.json() as { error?: string };
      if (json.error) throw new Error(json.error);
      await signOut();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to delete account.');
      setDeleteLoading(false);
    }
  }

  async function handleSaveEmailPrefs(daily: boolean, weekly: boolean) {
    if (!user?.id) return;
    const { error: err } = await supabase
      .from('email_preferences')
      .upsert({ user_id: user.id, daily_digest: daily, weekly_digest: weekly });
    if (err) { setError(err.message); return; }
    setSuccessMsg('Email preferences saved.');
    setTimeout(() => setSuccessMsg(null), 3000);
    await refreshProfile();
  }

  return (
    <Layout title="Settings">
      {/* Tabs */}
      <div className="flex border-b border-border mb-6 gap-6">
        {([['account','Account'],['billing','Billing'],['email','Email']] as const).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`pb-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
              tab === id ? 'text-teal border-teal' : 'text-textSub border-transparent hover:text-textBase'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-900/20 border border-red-800/40 rounded-lg">
          <p className="text-red-400 text-xs">{error}</p>
        </div>
      )}
      {successMsg && (
        <div className="mb-4 p-3 bg-teal/10 border border-teal/30 rounded-lg">
          <p className="text-teal text-xs">{successMsg}</p>
        </div>
      )}

      {/* ── Account tab ─── */}
      {tab === 'account' && (
        <div className="flex flex-col gap-4">
          <div className="card">
            <p className="label-text">Email</p>
            <p className="text-textBase text-sm">{profile?.email}</p>
          </div>
          <div className="card">
            <p className="label-text">Current Plan</p>
            <p className="text-textBase text-sm capitalize">{currentTier}</p>
          </div>
          <div className="card">
            <p className="label-text">Member Since</p>
            <p className="text-textBase text-sm">
              {profile?.created_at
                ? new Date(profile.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
                : '—'}
            </p>
          </div>

          <button className="btn-secondary w-full" onClick={signOut}>Sign out</button>

          {/* Delete account */}
          <div className="mt-4">
            <p className="text-textSub text-xs mb-2">Danger Zone</p>
            {!deleteConfirm ? (
              <button
                className="text-red-500 text-xs border border-red-900/40 rounded-lg px-4 py-2.5 w-full hover:bg-red-900/10 transition-colors"
                onClick={() => setDeleteConfirm(true)}
              >
                Delete my account
              </button>
            ) : (
              <div className="card border-red-800/40">
                <p className="text-textBase text-sm mb-1 font-medium">This action is permanent.</p>
                <p className="text-textSub text-xs mb-4 leading-relaxed">
                  Your account, biorhythm data, and all personal information will be permanently deleted. This cannot be undone.
                </p>
                <div className="flex gap-2">
                  <button
                    className="flex-1 bg-red-900/30 border border-red-800/40 text-red-400 rounded-lg py-2.5 text-xs font-medium disabled:opacity-50"
                    onClick={handleDeleteAccount}
                    disabled={deleteLoading}
                  >
                    {deleteLoading ? 'Deleting…' : 'Yes, delete everything'}
                  </button>
                  <button
                    className="btn-secondary text-xs py-2.5 px-4"
                    onClick={() => setDeleteConfirm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Billing tab ─── */}
      {tab === 'billing' && (
        <div className="flex flex-col gap-3">
          {currentTier !== 'pulse' && (
            <button className="btn-secondary w-full text-sm mb-2" onClick={handleManageBilling}>
              Manage current subscription
            </button>
          )}
          {TIERS.map(({ tier, name, price, tagline, features }) => {
            const isCurrent = tier === currentTier;
            const isUpgrade = TIER_ORDER.indexOf(tier) > TIER_ORDER.indexOf(currentTier);
            const isLoading = upgradeLoading === tier;
            return (
              <div key={tier} className={`card ${isCurrent ? 'border-teal/40' : ''}`}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-textBase font-semibold text-sm">{name}</p>
                    <p className="text-textSub text-xs mt-0.5">{tagline}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-textBase font-semibold text-sm">{price}</p>
                    {isCurrent && <p className="text-teal text-[10px] mt-0.5">Current plan</p>}
                  </div>
                </div>
                <ul className="mb-3 flex flex-col gap-1.5">
                  {features.map(f => (
                    <li key={f} className="text-textSub text-xs flex items-center gap-2">
                      <span className="text-teal text-[10px]">✓</span> {f}
                    </li>
                  ))}
                </ul>
                {isUpgrade && tier !== 'pulse' && (
                  <button
                    className="btn-primary w-full text-xs py-2.5"
                    onClick={() => handleUpgrade(tier)}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Redirecting…' : `Upgrade to ${name}`}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── Email tab ─── */}
      {tab === 'email' && (
        <EmailPrefsTab userId={user?.id ?? ''} onSave={handleSaveEmailPrefs} />
      )}

      <Disclaimer className="text-center mt-8 mb-6" />
    </Layout>
  );
}
