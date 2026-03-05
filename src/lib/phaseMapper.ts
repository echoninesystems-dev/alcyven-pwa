import type { ApiPhase, DisplayPhase, PhaseInfo } from '../types';

/**
 * Maps the API's 5-phase enum + raw score to the PWA's 8 display phases.
 * This is deterministic and lives in the PWA only — the API does not change.
 */
export function mapToDisplayPhase(apiPhase: ApiPhase, score: number): DisplayPhase {
  const abs = Math.abs(score);

  if (apiPhase === 'critical') return 'critical';

  if (apiPhase === 'high') {
    return abs >= 76 ? 'peak' : 'high';
  }

  if (apiPhase === 'neutral_rising') {
    return score >= 26 ? 'neutral_rising' : 'neutral';
  }

  if (apiPhase === 'neutral_falling') {
    return score >= -25 ? 'neutral_falling' : 'neutral_falling';
  }

  if (apiPhase === 'low') {
    return abs >= 76 ? 'deep_low' : 'low';
  }

  return 'neutral';
}

/** Display metadata for each phase — label, Tailwind color classes. */
export function getPhaseInfo(phase: DisplayPhase): PhaseInfo {
  const map: Record<DisplayPhase, PhaseInfo> = {
    peak: {
      displayPhase: 'peak',
      label:       'Peak',
      color:       'text-teal',
      bgColor:     'bg-teal/10',
      borderColor: 'border-teal/40',
    },
    high: {
      displayPhase: 'high',
      label:       'High',
      color:       'text-teal',
      bgColor:     'bg-teal/10',
      borderColor: 'border-teal/30',
    },
    neutral_rising: {
      displayPhase: 'neutral_rising',
      label:       'Neutral Rising',
      color:       'text-textBase',
      bgColor:     'bg-textBase/5',
      borderColor: 'border-textBase/20',
    },
    neutral: {
      displayPhase: 'neutral',
      label:       'Neutral',
      color:       'text-textSub',
      bgColor:     'bg-textSub/5',
      borderColor: 'border-textSub/20',
    },
    critical: {
      displayPhase: 'critical',
      label:       'In Transition',
      color:       'text-gold',
      bgColor:     'bg-gold/10',
      borderColor: 'border-gold/40',
    },
    neutral_falling: {
      displayPhase: 'neutral_falling',
      label:       'Neutral Falling',
      color:       'text-textSub',
      bgColor:     'bg-textSub/5',
      borderColor: 'border-textSub/20',
    },
    low: {
      displayPhase: 'low',
      label:       'Low',
      color:       'text-muted',
      bgColor:     'bg-muted/10',
      borderColor: 'border-muted/30',
    },
    deep_low: {
      displayPhase: 'deep_low',
      label:       'Deep Low',
      color:       'text-muted',
      bgColor:     'bg-muted/10',
      borderColor: 'border-muted/20',
    },
  };

  return map[phase];
}

/** Micro-tag per cycle + display phase. */
export function getMicroTag(cycle: string, phase: DisplayPhase): string {
  const tags: Record<string, Record<DisplayPhase, string>> = {
    physical: {
      peak:            'Peak Output',
      high:            'Elevated Output',
      neutral_rising:  'Building',
      neutral:         'Steady',
      critical:        'In Transition',
      neutral_falling: 'Tapering',
      low:             'Recovery Mode',
      deep_low:        'Deep Recovery',
    },
    emotional: {
      peak:            'Peak Connection',
      high:            'Elevated Attunement',
      neutral_rising:  'Opening',
      neutral:         'Balanced',
      critical:        'In Transition',
      neutral_falling: 'Turning Inward',
      low:             'Introspective',
      deep_low:        'Deep Quiet',
    },
    intellectual: {
      peak:            'Peak Clarity',
      high:            'Elevated Focus',
      neutral_rising:  'Expanding',
      neutral:         'Functional',
      critical:        'In Transition',
      neutral_falling: 'Consolidating',
      low:             'Routine Mode',
      deep_low:        'Deep Consolidation',
    },
    intuitive: {
      peak:            'Peak Signal',
      high:            'Elevated Perception',
      neutral_rising:  'Sensitizing',
      neutral:         'Stable',
      critical:        'In Transition',
      neutral_falling: 'Quieting',
      low:             'Low Signal',
      deep_low:        'Deep Quiet',
    },
  };

  return tags[cycle]?.[phase] ?? phase;
}
