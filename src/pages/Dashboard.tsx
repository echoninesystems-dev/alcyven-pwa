/**
 * Dashboard — Free tier (Pulse): today's 4 cycles + animated wave.
 * Gated content shown inline as upgrade prompts.
 */

import { useEffect, useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { calculate } from '../lib/api';
import { getCriticalStackAlert } from '../lib/phaseLanguage';
import Layout from '../components/Layout';
import CycleCard from '../components/CycleCard';
import WaveChart from '../components/WaveChart';
import UpgradeGate from '../components/UpgradeGate';
import Disclaimer from '../components/Disclaimer';
import type { CalculateResponse, CycleKey, ForecastDay, Tier } from '../types';
import { forecast } from '../lib/api';

const CYCLES: CycleKey[] = ['physical', 'emotional', 'intellectual', 'intuitive'];

function todayISO() {
  return new Date().toISOString().split('T')[0];
}

function formatDate(iso: string) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

export default function Dashboard() {
  const { profile }       = useAuth();
  const [data, setData]   = useState<CalculateResponse | null>(null);
  const [chartData, setChartData] = useState<ForecastDay[]>([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState<string | null>(null);

  const tier = (profile?.subscription_tier ?? 'pulse') as Tier;

  const load = useCallback(async () => {
    if (!profile?.birthdate) return;
    setLoading(true);
    setError(null);
    try {
      const [calc, fc] = await Promise.all([
        calculate(profile.birthdate, todayISO()),
        forecast(profile.birthdate, todayISO(), 7),
      ]);
      setData(calc);
      setChartData(fc.forecast);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to load cycles.');
    } finally {
      setLoading(false);
    }
  }, [profile?.birthdate]);

  useEffect(() => { load(); }, [load]);

  // Critical day stacking
  const criticalCycles = CYCLES.filter(c => data?.[c]?.isCriticalDay);
  const stackAlert     = getCriticalStackAlert(criticalCycles);

  if (loading) {
    return (
      <Layout title="Today">
        <div className="flex items-center justify-center py-20">
          <div className="w-6 h-6 border-2 border-teal border-t-transparent rounded-full animate-spin" />
        </div>
      </Layout>
    );
  }

  if (error || !data) {
    return (
      <Layout title="Today">
        <div className="card text-center py-8">
          <p className="text-red-400 text-sm mb-3">{error ?? 'No data.'}</p>
          <button className="btn-secondary text-xs" onClick={load}>Try again</button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Today">
      {/* Date */}
      <p className="text-textSub text-xs mb-5">{formatDate(todayISO())}</p>

      {/* Critical stack alert */}
      {stackAlert && (
        <div className="mb-5 p-4 rounded-xl border border-gold/30 bg-gold/5">
          <p className="text-gold text-xs leading-relaxed">{stackAlert}</p>
        </div>
      )}

      {/* 7-day preview wave — all tiers get a teaser, Wave+ gets the full chart */}
      <div className="card mb-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-textBase text-sm font-medium">7-Day Wave</span>
          {tier === 'pulse' && (
            <button
              className="text-[10px] text-teal border border-teal/30 rounded-full px-2.5 py-0.5"
              onClick={() => window.location.href = '/settings?tab=billing'}
            >
              Upgrade to Wave
            </button>
          )}
        </div>
        <WaveChart data={chartData} height={160} />
        {tier === 'pulse' && (
          <p className="text-muted text-[10px] mt-2 text-center">
            Full 7-day forecast with Wave — $9.99/mo
          </p>
        )}
      </div>

      {/* Cycle cards */}
      <div className="flex flex-col gap-3 mb-6">
        {CYCLES.map(cycle => (
          <CycleCard key={cycle} cycle={cycle} data={data[cycle]} tier={tier} />
        ))}
      </div>

      {/* Days lived */}
      <p className="text-muted text-[10px] text-center mb-4">
        Day {data.daysLived.toLocaleString()} of your cycle timeline
      </p>

      {/* Upgrade prompts for pulse tier */}
      {tier === 'pulse' && (
        <div className="flex flex-col gap-3 mb-6">
          <UpgradeGate requiredTier="wave" currentTier={tier}>
            <div />
          </UpgradeGate>
        </div>
      )}

      <Disclaimer className="text-center mb-6" />
    </Layout>
  );
}
