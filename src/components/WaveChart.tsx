/**
 * Animated sine-wave visualization for biorhythm cycles.
 * Renders multi-cycle overlay using Recharts + SVG.
 */

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceLine,
  Tooltip,
} from 'recharts';
import type { ForecastDay } from '../types';

interface WaveChartProps {
  data: ForecastDay[];
  /** Which cycles to show. Defaults to all 4. */
  cycles?: ('physical' | 'emotional' | 'intellectual' | 'intuitive')[];
  height?: number;
}

const COLORS = {
  physical:     '#00d4aa',
  emotional:    '#c8a85c',
  intellectual: '#6699ff',
  intuitive:    '#cc77ff',
};

const LABELS = {
  physical:     'Physical',
  emotional:    'Emotional',
  intellectual: 'Intellectual',
  intuitive:    'Intuitive',
};

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

interface TooltipPayload {
  name: string;
  value: number;
  color: string;
}

interface CustomTooltipProps {
  active?: boolean;
  label?: string;
  payload?: TooltipPayload[];
}

function CustomTooltip({ active, label, payload }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-surface border border-border rounded-lg p-3 text-xs shadow-xl">
      <p className="text-textSub mb-2">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2 mb-1">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: p.color }} />
          <span className="text-textSub">{p.name}:</span>
          <span className="text-textBase font-medium">{p.value > 0 ? '+' : ''}{p.value.toFixed(1)}</span>
        </div>
      ))}
    </div>
  );
}

export default function WaveChart({
  data,
  cycles = ['physical', 'emotional', 'intellectual', 'intuitive'],
  height = 200,
}: WaveChartProps) {
  const chartData = data.map((d) => ({
    date:         formatDate(d.date),
    physical:     Math.round(d.physical * 10) / 10,
    emotional:    Math.round(d.emotional * 10) / 10,
    intellectual: Math.round(d.intellectual * 10) / 10,
    intuitive:    Math.round(d.intuitive * 10) / 10,
  }));

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 4, right: 4, left: -32, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2e" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fill: '#4a4a6a', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            domain={[-100, 100]}
            tick={{ fill: '#4a4a6a', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            ticks={[-100, -50, 0, 50, 100]}
          />
          <ReferenceLine y={0} stroke="#1e1e2e" strokeWidth={1.5} />
          <Tooltip content={<CustomTooltip />} />
          {cycles.map((cycle) => (
            <Line
              key={cycle}
              type="monotone"
              dataKey={cycle}
              name={LABELS[cycle]}
              stroke={COLORS[cycle]}
              strokeWidth={1.5}
              dot={false}
              activeDot={{ r: 3, fill: COLORS[cycle] }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
