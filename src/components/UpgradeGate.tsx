import { useNavigate } from 'react-router-dom';
import type { Tier } from '../types';

interface UpgradeGateProps {
  requiredTier: Tier;
  currentTier:  Tier;
  children:     React.ReactNode;
}

const TIER_ORDER: Tier[] = ['pulse', 'wave', 'current', 'sync'];
const TIER_NAMES: Record<Tier, string> = {
  pulse:   'Pulse',
  wave:    'Wave',
  current: 'Current',
  sync:    'Sync',
};
const TIER_PRICES: Record<Tier, string> = {
  pulse:   'Free',
  wave:    '$9.99/mo',
  current: '$19.99/mo',
  sync:    '$29.99/mo',
};

function hasTierAccess(current: Tier, required: Tier): boolean {
  return TIER_ORDER.indexOf(current) >= TIER_ORDER.indexOf(required);
}

export default function UpgradeGate({ requiredTier, currentTier, children }: UpgradeGateProps) {
  const navigate = useNavigate();

  if (hasTierAccess(currentTier, requiredTier)) {
    return <>{children}</>;
  }

  return (
    <div className="card border-dashed border-border text-center py-8 flex flex-col items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-teal/10 border border-teal/30 flex items-center justify-center text-teal text-lg">
        ≋
      </div>
      <div>
        <p className="text-textBase font-medium text-sm mb-1">
          {TIER_NAMES[requiredTier]} — {TIER_PRICES[requiredTier]}
        </p>
        <p className="text-textSub text-xs">Upgrade to access this feature.</p>
      </div>
      <button
        className="btn-primary text-xs px-5 py-2.5"
        onClick={() => navigate('/settings?tab=billing')}
      >
        Upgrade
      </button>
    </div>
  );
}
