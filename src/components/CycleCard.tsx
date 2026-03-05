/**
 * Single-cycle display card with score arc, phase label, and interpretation.
 */

import { mapToDisplayPhase, getPhaseInfo, getMicroTag } from '../lib/phaseMapper';
import { getInterpretation } from '../lib/phaseLanguage';
import type { CycleData, CycleKey, Tier } from '../types';

interface CycleCardProps {
  cycle: CycleKey;
  data:  CycleData;
  tier:  Tier;
}

const CYCLE_LABELS: Record<CycleKey, string> = {
  physical:     'Physical',
  emotional:    'Emotional',
  intellectual: 'Intellectual',
  intuitive:    'Intuitive',
};

function ScoreArc({ score }: { score: number }) {
  const radius = 36;
  const cx = 44, cy = 44;
  const startAngle = -220;
  const totalArc   = 260;
  const pct = (score + 100) / 200;
  const sweepAngle = totalArc * pct;

  function polar(angleDeg: number) {
    const rad = (angleDeg * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  }

  const start = polar(startAngle);
  const end   = polar(startAngle + sweepAngle);
  const large = sweepAngle > 180 ? 1 : 0;

  const trackStart = polar(startAngle);
  const trackEnd   = polar(startAngle + totalArc);

  const isPositive = score >= 0;
  const color = score > 10 ? '#00d4aa' : score < -10 ? '#4a4a6a' : '#c8a85c';

  return (
    <svg width="88" height="88" viewBox="0 0 88 88">
      {/* Track */}
      <path
        d={`M ${trackStart.x} ${trackStart.y} A ${radius} ${radius} 0 1 1 ${trackEnd.x} ${trackEnd.y}`}
        fill="none"
        stroke="#1e1e2e"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Value arc */}
      {sweepAngle > 0 && (
        <path
          d={`M ${start.x} ${start.y} A ${radius} ${radius} 0 ${large} 1 ${end.x} ${end.y}`}
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
        />
      )}
      {/* Score text */}
      <text x={cx} y={cy - 4} textAnchor="middle" fill="#e2e2f0" fontSize="14" fontWeight="600" fontFamily="Inter, sans-serif">
        {isPositive ? '+' : ''}{Math.round(score)}
      </text>
      <text x={cx} y={cy + 12} textAnchor="middle" fill="#4a4a6a" fontSize="9" fontFamily="Inter, sans-serif">
        / 100
      </text>
    </svg>
  );
}

export default function CycleCard({ cycle, data, tier }: CycleCardProps) {
  const displayPhase  = mapToDisplayPhase(data.phase, data.score);
  const phaseInfo     = getPhaseInfo(displayPhase);
  const microTag      = getMicroTag(cycle, displayPhase);
  const interpretation = getInterpretation(cycle, displayPhase, tier);

  return (
    <div className={`card border ${phaseInfo.borderColor} bg-surface`}>
      <div className="flex items-start gap-4">
        <ScoreArc score={data.score} />

        <div className="flex-1 min-w-0 pt-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-textBase font-semibold text-sm">{CYCLE_LABELS[cycle]}</span>
            {data.isCriticalDay && (
              <span className="text-[10px] bg-gold/10 text-gold border border-gold/30 px-1.5 py-0.5 rounded-full">
                Critical
              </span>
            )}
          </div>
          <div className={`inline-flex items-center gap-1.5 mb-2`}>
            <span className={`text-xs font-medium ${phaseInfo.color}`}>{phaseInfo.label}</span>
            <span className="text-muted text-xs">·</span>
            <span className="text-xs text-textSub">{microTag}</span>
          </div>
          <p className="text-textSub text-xs leading-relaxed line-clamp-3">{interpretation}</p>
        </div>
      </div>
    </div>
  );
}
