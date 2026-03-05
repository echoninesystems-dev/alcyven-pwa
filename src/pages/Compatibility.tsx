/**
 * Compatibility page — Sync tier only.
 * Manages partner list, runs compatibility calc, displays results.
 */

import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { compatibility as fetchCompatibility } from '../lib/api';
import { getCompatibilityText } from '../lib/phaseLanguage';
import Layout from '../components/Layout';
import UpgradeGate from '../components/UpgradeGate';
import Disclaimer from '../components/Disclaimer';
import { supabase } from '../lib/supabase';
import type { CompatibilityResponse, Partner, Tier } from '../types';

const CYCLE_LABELS: Record<string, string> = {
  physical: 'Physical', emotional: 'Emotional', intellectual: 'Intellectual', intuitive: 'Intuitive',
};

function ScoreBar({ label, score }: { label: string; score: number }) {
  const pct   = Math.round(score);
  const color = pct >= 65 ? '#00d4aa' : pct >= 40 ? '#c8a85c' : '#4a4a6a';
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1.5">
        <span className="text-textSub text-xs">{label}</span>
        <span className="text-textBase text-xs font-medium">{pct}%</span>
      </div>
      <div className="h-1 bg-border rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: color }} />
      </div>
      <p className="text-muted text-[10px] mt-1 leading-relaxed">
        {getCompatibilityText(score, label.toLowerCase())}
      </p>
    </div>
  );
}

export default function Compatibility() {
  const { profile, user } = useAuth();
  const tier = (profile?.subscription_tier ?? 'pulse') as Tier;

  const [partners, setPartners]    = useState<Partner[]>([]);
  const [selected, setSelected]    = useState<Partner | null>(null);
  const [result, setResult]        = useState<CompatibilityResponse | null>(null);
  const [loading, setLoading]      = useState(false);
  const [addMode, setAddMode]      = useState(false);
  const [partnerName, setPartnerName] = useState('');
  const [partnerDOB, setPartnerDOB]   = useState('');
  const [saveLoading, setSaveLoading] = useState(false);
  const [error, setError]          = useState<string | null>(null);

  useEffect(() => {
    if (tier !== 'sync' || !user?.id) return;
    supabase.from('partners').select('*').eq('user_id', user.id)
      .then(({ data }) => setPartners(data ?? []));
  }, [tier, user?.id]);

  async function runCompatibility(partner: Partner) {
    if (!profile?.birthdate) return;
    setSelected(partner);
    setLoading(true);
    setError(null);
    try {
      const res = await fetchCompatibility(profile.birthdate, partner.partner_birthdate);
      setResult(res);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to load compatibility.');
    } finally {
      setLoading(false);
    }
  }

  async function addPartner(e: React.FormEvent) {
    e.preventDefault();
    if (!user?.id) return;
    setSaveLoading(true);
    const { data, error: err } = await supabase.from('partners').insert({
      user_id:           user.id,
      partner_name:      partnerName,
      partner_birthdate: partnerDOB,
    }).select().single();
    setSaveLoading(false);
    if (err) { setError(err.message); return; }
    setPartners(prev => [...prev, data]);
    setPartnerName('');
    setPartnerDOB('');
    setAddMode(false);
    if (data) runCompatibility(data);
  }

  if (tier !== 'sync') {
    return (
      <Layout title="Sync">
        <p className="text-textSub text-xs mb-5">Two-person cycle compatibility.</p>
        <UpgradeGate requiredTier="sync" currentTier={tier}><div /></UpgradeGate>
      </Layout>
    );
  }

  return (
    <Layout title="Sync">
      <p className="text-textSub text-xs mb-5">Cycle alignment between you and another person.</p>

      {/* Partner list */}
      <div className="flex flex-col gap-2 mb-5">
        {partners.map(p => (
          <button
            key={p.id}
            onClick={() => runCompatibility(p)}
            className={`card text-left transition-all ${selected?.id === p.id ? 'border-teal/50' : ''}`}
          >
            <p className="text-textBase text-sm font-medium">{p.partner_name}</p>
            <p className="text-textSub text-xs mt-0.5">Born {p.partner_birthdate}</p>
          </button>
        ))}

        {/* Add partner form */}
        {addMode ? (
          <form onSubmit={addPartner} className="card flex flex-col gap-3">
            <p className="text-textBase text-sm font-medium">Add Person</p>
            <div>
              <label className="label-text">Name</label>
              <input className="input-field" placeholder="Alex" value={partnerName}
                onChange={e => setPartnerName(e.target.value)} required />
            </div>
            <div>
              <label className="label-text">Date of Birth</label>
              <input type="date" className="input-field" value={partnerDOB}
                onChange={e => setPartnerDOB(e.target.value)}
                max={new Date().toISOString().split('T')[0]} required />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="btn-primary flex-1 text-xs py-2.5" disabled={saveLoading}>
                {saveLoading ? 'Saving…' : 'Save & Compare'}
              </button>
              <button type="button" className="btn-secondary text-xs py-2.5 px-4"
                onClick={() => setAddMode(false)}>Cancel</button>
            </div>
          </form>
        ) : (
          <button className="btn-secondary text-sm" onClick={() => setAddMode(true)}>
            + Add person
          </button>
        )}
      </div>

      {/* Results */}
      {loading && (
        <div className="card flex items-center justify-center py-10">
          <div className="w-6 h-6 border-2 border-teal border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {error && <p className="text-red-400 text-xs text-center mb-4">{error}</p>}

      {result && selected && !loading && (
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <p className="text-textBase font-medium">You & {selected.partner_name}</p>
              <span className="text-2xl font-bold text-teal">{Math.round(result.composite)}%</span>
            </div>
            <p className="text-textSub text-xs mb-4 leading-relaxed">{result.summary}</p>
            <div className="w-full h-1 bg-border rounded-full overflow-hidden mb-5">
              <div className="h-full bg-teal rounded-full transition-all duration-700"
                style={{ width: `${result.composite}%` }} />
            </div>
            {(['physical','emotional','intellectual','intuitive'] as const).map(cycle => (
              <ScoreBar key={cycle} label={CYCLE_LABELS[cycle]} score={result[cycle]} />
            ))}
          </div>

          <Disclaimer className="text-center" />
        </div>
      )}
    </Layout>
  );
}
