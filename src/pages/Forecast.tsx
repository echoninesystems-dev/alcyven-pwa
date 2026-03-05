/**
 * Forecast page — Wave (7d) and Current/Sync (30d).
 */

import { useEffect, useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { forecast as fetchForecast } from '../lib/api';
import Layout from '../components/Layout';
import WaveChart from '../components/WaveChart';
import UpgradeGate from '../components/UpgradeGate';
import Disclaimer from '../components/Disclaimer';
import type { ForecastResponse, Tier } from '../types';

function todayISO() { return new Date().toISOString().split('T')[0]; }

const TIER_DAYS: Record<Tier, number> = {
  pulse:   0,
  wave:    7,
  current: 30,
  sync:    30,
};

export default function Forecast() {
  const { profile }              = useAuth();
  const [data, setData]          = useState<ForecastResponse | null>(null);
  const [loading, setLoading]    = useState(false);
  const [error, setError]        = useState<string | null>(null);

  const tier = (profile?.subscription_tier ?? 'pulse') as Tier;
  const days = TIER_DAYS[tier];

  const load = useCallback(async () => {
    if (!profile?.birthdate || days === 0) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetchForecast(profile.birthdate, todayISO(), days);
      setData(res);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to load forecast.');
    } finally {
      setLoading(false);
    }
  }, [profile?.birthdate, days]);

  useEffect(() => { load(); }, [load]);

  if (tier === 'pulse') {
    return (
      <Layout title="Forecast">
        <p className="text-textSub text-xs mb-5">Multi-day cycle terrain ahead.</p>
        <UpgradeGate requiredTier="wave" currentTier={tier}>
          <div />
        </UpgradeGate>
      </Layout>
    );
  }

  return (
    <Layout title="Forecast">
      <p className="text-textSub text-xs mb-5">
        {days}-day outlook — {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
      </p>

      {/* Full wave chart */}
      <div className="card mb-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-textBase text-sm font-medium">Cycle Waves</span>
          <div className="flex items-center gap-3">
            {(['physical','emotional','intellectual','intuitive'] as const).map(c => (
              <span key={c} className="flex items-center gap-1 text-[9px] text-textSub">
                <span className="w-2 h-0.5 inline-block rounded" style={{
                  background: { physical:'#00d4aa', emotional:'#c8a85c', intellectual:'#6699ff', intuitive:'#cc77ff' }[c]
                }} />
                {c.charAt(0).toUpperCase()}
              </span>
            ))}
          </div>
        </div>
        {loading ? (
          <div className="h-40 flex items-center justify-center">
            <div className="w-5 h-5 border-2 border-teal border-t-transparent rounded-full animate-spin" />
          </div>
        ) : data ? (
          <WaveChart data={data.forecast} height={220} />
        ) : null}
        {error && <p className="text-red-400 text-xs text-center mt-2">{error}</p>}
      </div>

      {/* 30-day gate for wave tier */}
      <UpgradeGate requiredTier="current" currentTier={tier}>
        <div className="card mb-5">
          <p className="text-textBase text-sm font-medium mb-1">Peak Day Alerts</p>
          <p className="text-textSub text-xs">Upcoming high phases and critical day warnings — Current tier.</p>
        </div>
      </UpgradeGate>

      {/* Daily score table */}
      {data && (
        <div className="card mb-5 overflow-hidden">
          <p className="text-textBase text-sm font-medium mb-3">Daily Positions</p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-muted text-[10px] uppercase tracking-wide">
                  <th className="text-left pb-2 font-medium">Date</th>
                  <th className="text-right pb-2 font-medium" style={{color:'#00d4aa'}}>Phy</th>
                  <th className="text-right pb-2 font-medium" style={{color:'#c8a85c'}}>Emo</th>
                  <th className="text-right pb-2 font-medium" style={{color:'#6699ff'}}>Int</th>
                  <th className="text-right pb-2 font-medium" style={{color:'#cc77ff'}}>Int</th>
                </tr>
              </thead>
              <tbody>
                {data.forecast.map(day => {
                  const d = new Date(day.date + 'T00:00:00');
                  const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                  const hasCritical = day.criticalCycles.length > 0;
                  return (
                    <tr key={day.date} className={hasCritical ? 'bg-gold/5' : ''}>
                      <td className={`py-1.5 pr-3 ${hasCritical ? 'text-gold' : 'text-textSub'}`}>
                        {label}{hasCritical ? ' ⚡' : ''}
                      </td>
                      {[day.physical, day.emotional, day.intellectual, day.intuitive].map((v, i) => (
                        <td key={i} className={`text-right py-1.5 ${v > 0 ? 'text-textBase' : 'text-textSub'}`}>
                          {v > 0 ? '+' : ''}{Math.round(v)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Disclaimer className="text-center mb-6" />
    </Layout>
  );
}
