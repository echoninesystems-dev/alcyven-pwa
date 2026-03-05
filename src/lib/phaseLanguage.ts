/**
 * Complete Phase Language Library — all interpretation text.
 * Static, hardcoded, deterministic. No external AI API.
 * Same phase + same tier = same text, every time.
 */

import type { DisplayPhase, Tier, CycleKey } from '../types';

type TierText = Record<'pulse' | 'wave' | 'current', string>;
type PhaseText = Record<DisplayPhase, TierText>;
type CycleText = Record<CycleKey, PhaseText>;

export const PHASE_LANGUAGE: CycleText = {
  physical: {
    peak: {
      pulse:   'Physical cycle is at peak. Stamina and output are elevated.',
      wave:    'Physical cycle is in peak phase. Stamina, strength, and coordination are operating at high output. High-intensity execution is well-supported today.',
      current: 'Physical cycle is in peak phase. Stamina, strength, and coordination are operating at elevated capacity. This window supports high-intensity execution, demanding physical tasks, and output requiring sustained energy. Recovery-oriented pacing after exertion is also well-supported during peak phases — effort introduced now is efficiently integrated.',
    },
    high: {
      pulse:   'Physical cycle is elevated. Energy levels are running strong.',
      wave:    'Physical cycle is in an elevated phase. Energy and physical output are above baseline. Progressive workloads respond well in this window.',
      current: 'Physical cycle is in an elevated phase. Energy reserves and physical output are running above baseline. The body is responsive to demand without yet being at full peak amplitude. This is a reliable execution window for sustained physical effort, with consistent output available across extended durations.',
    },
    neutral_rising: {
      pulse:   'Physical cycle is building. Energy is on the rise.',
      wave:    'Physical cycle is in an ascending phase. Energy is climbing toward elevated output. Physical tasks introduced now gain natural support from the building trajectory.',
      current: 'Physical cycle is in ascending mid-range. The body is moving out of its lower phase and building toward elevated output. Energy is not yet at peak but the trajectory is upward. Workloads introduced now benefit from the building momentum and set a foundation for the approaching high phase.',
    },
    neutral: {
      pulse:   'Physical cycle is in mid-range. Output is steady and functional.',
      wave:    'Physical cycle is in a mid-range phase. Energy is stable and consistent. Moderate-intensity activity is well-matched to this window.',
      current: 'Physical cycle is in mid-range — a stable, functional phase with no strong amplitude in either direction. Energy is consistent and reliable without being elevated. Routine physical demands are well-supported. This phase is useful for establishing consistent habits and sustainable rhythms rather than peak-demand output.',
    },
    critical: {
      pulse:   'Physical cycle is at a transition point today. Energy variability is common.',
      wave:    'Physical cycle is crossing zero today — a critical transition. Stamina and coordination may show increased variability. High-demand physical tasks may benefit from additional margin today.',
      current: 'Physical cycle is at a critical transition point — crossing from one phase to the next. Variability is elevated during zero crossings. Coordination, stamina, and recovery responses may fluctuate. High-stakes physical demands may benefit from additional preparation and margin. This is a well-supported window for observation, preparation, and low-commitment physical activity.',
    },
    neutral_falling: {
      pulse:   'Physical cycle is declining. Energy is tapering from its recent level.',
      wave:    'Physical cycle is in a descending phase. Output is tapering from its previous level. Sustainable pacing is well-matched over maximum exertion in this window.',
      current: 'Physical cycle is in descending mid-range. The body is transitioning from its active phase into recovery territory. Output remains functional but is no longer at peak responsiveness. Pacing, maintenance-level activity, and preparation for the approaching recovery phase are well-matched inputs for this window.',
    },
    low: {
      pulse:   'Physical cycle is in low phase. Recovery activity is well-supported.',
      wave:    'Physical cycle is in a low phase. Energy is suppressed relative to baseline. Rest and low-intensity activity are well-matched to this window.',
      current: 'Physical cycle is in a low phase. Energy and physical output are running below baseline. High-intensity demands introduced in this window require more effort for less return. Recovery-oriented activity, adequate sleep, and lower-demand physical engagement are well-matched to this phase. The body is preparing its resources for the next ascending cycle.',
    },
    deep_low: {
      pulse:   'Physical cycle is in deep recovery. Low-intensity activity is well-supported.',
      wave:    'Physical cycle is at its lowest amplitude. The body is in a natural recovery and restoration phase. Rest and minimal physical demand are well-matched to this window.',
      current: 'Physical cycle is at minimum amplitude — deep recovery phase. Recovery-oriented pacing, adequate sleep, nutrition, and low-demand physical engagement are the highest-leverage inputs during this window. High-output demands introduced at deep low phase require significantly more effort for equivalent return. This phase completes the cycle and sets the foundation for the next ascending period.',
    },
  },

  emotional: {
    peak: {
      pulse:   'Emotional cycle is at peak. Connection and expression are heightened.',
      wave:    'Emotional cycle is in peak phase. Interpersonal attunement, creative expression, and emotional resilience are elevated. High-bandwidth relational exchanges are well-timed.',
      current: 'Emotional cycle is at peak coherence. Empathy, creative expression, relational attunement, and emotional resilience are all operating at elevated amplitude. This is a high-signal window for meaningful connection, creative output, and interpersonal communication that benefits from depth or nuance. Emotional processing introduced in this window lands with clarity and receptivity.',
    },
    high: {
      pulse:   'Emotional cycle is elevated. Social connection and expression flow naturally.',
      wave:    'Emotional cycle is in an elevated phase. Mood and relational attunement are above baseline. Connection-oriented activity and creative expression are well-supported.',
      current: 'Emotional cycle is in an elevated phase. Social attunement, mood stability, and expressive capacity are running above baseline. This window supports meaningful conversation, collaborative creative work, and relational investment. Emotional bandwidth is available without being at peak saturation.',
    },
    neutral_rising: {
      pulse:   'Emotional cycle is building. Social energy is gradually increasing.',
      wave:    'Emotional cycle is in an ascending phase. Mood and social engagement are gradually amplifying. Connection-oriented activities gain natural traction.',
      current: 'Emotional cycle is in ascending mid-range. Emotional energy is building from a quieter phase toward greater expressiveness and social engagement. Connection, creativity, and relational activity introduced now benefit from the building emotional momentum approaching the elevated phase.',
    },
    neutral: {
      pulse:   'Emotional cycle is in mid-range. Mood is steady and balanced.',
      wave:    'Emotional cycle is in a mid-range phase. Emotional output is stable and consistent. Routine social engagement and creative work are well-supported.',
      current: 'Emotional cycle is in mid-range — a stable, balanced phase without strong amplitude in either direction. Mood is consistent and functional. Routine social engagement, collaborative work, and creative tasks are well-supported. This phase is particularly useful for measured communication and deliberate relational investment.',
    },
    critical: {
      pulse:   'Emotional cycle is at a transition point today. Mood variability may be elevated.',
      wave:    'Emotional cycle is crossing zero today. Mood shifts and heightened reactivity are common during emotional critical days. High-stakes interpersonal exchanges may benefit from deliberate pacing.',
      current: 'Emotional cycle is at a critical crossover point. The emotional rhythm is shifting phase — this creates a window of elevated sensitivity and reactivity that is a normal part of the cycle. High-stakes conversations, major relational decisions, and emotionally charged exchanges may benefit from additional patience and deliberation. Low-stimulus, low-demand social engagement is well-matched to this transition.',
    },
    neutral_falling: {
      pulse:   'Emotional cycle is declining. Social energy is tapering inward.',
      wave:    'Emotional cycle is in a descending phase. Emotional output is tapering. Internal processing and quieter social engagement are naturally supported.',
      current: 'Emotional cycle is in descending mid-range. Emotional energy is shifting from expressive outward engagement toward a more inward, processing-oriented register. High-stimulus social demands may feel less resonant. Quieter forms of connection, reflection, and lower-demand relational engagement are well-matched to this phase.',
    },
    low: {
      pulse:   'Emotional cycle is in low phase. Quiet and solitude are well-supported.',
      wave:    'Emotional cycle is in a low phase. Sensitivity and introspection are elevated. Lower-stimulus environments and solitary activity are well-matched to this window.',
      current: 'Emotional cycle is in a low phase. Emotional energy is directed inward. High-stimulus social demands, emotionally charged negotiations, and high-exposure relational exchanges may carry elevated friction in this window. Solitary creative work, reflection, journaling, and quiet restoration are well-matched to this phase and can be highly productive uses of low emotional amplitude.',
    },
    deep_low: {
      pulse:   'Emotional cycle is in deep low phase. Solitude and reflection are well-supported.',
      wave:    'Emotional cycle is at minimum amplitude. Sensitivity and introspection are at their peak. Quiet, low-stimulus activity is well-matched. High-stimulus social environments may feel draining in this window.',
      current: 'Emotional cycle is at minimum amplitude — deep introspective phase. Emotional energy is fully turned inward. High-stimulus social demands, emotionally charged negotiations, and vulnerable disclosures carry elevated friction in this window. Solitary creative work, deep reflection, and quiet restoration are naturally supported and represent the highest-leverage use of deep low emotional phase. This phase completes the emotional cycle and prepares the ground for the next ascending period.',
    },
  },

  intellectual: {
    peak: {
      pulse:   'Intellectual cycle is at peak. Mental clarity and analytical focus are sharp.',
      wave:    'Intellectual cycle is in peak phase. Analytical processing, strategic thinking, and information synthesis are at elevated capacity. Complex cognitive work is well-supported.',
      current: 'Intellectual cycle is at peak clarity. Analytical processing, pattern recognition, strategic synthesis, and problem-solving are all operating at maximum amplitude. This is a high-leverage window for complex cognitive work — decisions requiring logic, planning requiring multi-variable thinking, and learning requiring deep encoding are all well-supported in this phase.',
    },
    high: {
      pulse:   'Intellectual cycle is elevated. Mental bandwidth is above baseline.',
      wave:    'Intellectual cycle is in an elevated phase. Analytical capacity and strategic thinking are above baseline. Complex work and learning are well-supported.',
      current: 'Intellectual cycle is in an elevated phase. Analytical capacity, mental bandwidth, and strategic thinking are running above baseline. Complex problems, planning sessions, and learning-intensive tasks are well-matched to this window. Mental bandwidth is available for sustained cognitive effort without yet being at peak amplitude.',
    },
    neutral_rising: {
      pulse:   'Intellectual cycle is building. Mental bandwidth is expanding.',
      wave:    'Intellectual cycle is in an ascending phase. Mental clarity is building. Learning, planning, and problem-solving activities gain natural momentum.',
      current: 'Intellectual cycle is in ascending mid-range. Analytical capacity is building from a quieter phase toward greater sharpness. Learning, strategic planning, and problem-solving introduced now benefit from the building cognitive momentum approaching the elevated phase.',
    },
    neutral: {
      pulse:   'Intellectual cycle is in mid-range. Mental output is steady and functional.',
      wave:    'Intellectual cycle is in a mid-range phase. Cognitive output is stable and consistent. Routine mental work and learning are well-supported.',
      current: 'Intellectual cycle is in mid-range — a stable, functional phase with consistent cognitive output. Routine analytical work, review of existing material, and structured problem-solving are well-matched to this window. Novel complex challenges benefit from the higher-amplitude phases, while mid-range is reliable for sustained, methodical cognitive work.',
    },
    critical: {
      pulse:   'Intellectual cycle is at a transition point. A second look at key decisions may be useful today.',
      wave:    'Intellectual cycle is crossing zero today. Cognitive processing may show increased variability. Complex analysis and critical decisions may benefit from a secondary review.',
      current: 'Intellectual cycle is at a critical transition point. Analytical clarity may fluctuate during zero crossings. Conclusions reached in this window may benefit from a second pass before being acted upon. Complex decisions, contract reviews, and strategic planning often pair well with a secondary check or a brief delay to the next ascending phase where clarity is more stable.',
    },
    neutral_falling: {
      pulse:   'Intellectual cycle is declining. Mental output is tapering.',
      wave:    'Intellectual cycle is in a descending phase. Cognitive output is tapering from its recent level. Review and refinement of existing work are well-matched to this window.',
      current: 'Intellectual cycle is in descending mid-range. Analytical capacity is transitioning from its active phase toward consolidation. Novel complex problem-solving may require more effort per unit of output. Reviewing and refining existing work, routine cognitive tasks, and consolidation of previously learned material are well-matched inputs for this phase.',
    },
    low: {
      pulse:   'Intellectual cycle is in low phase. Familiar, routine tasks are well-matched.',
      wave:    'Intellectual cycle is in a low phase. Cognitive output is below baseline. Routine, familiar tasks are better matched than novel problem-solving in this window.',
      current: 'Intellectual cycle is in a low phase. Analytical capacity and mental bandwidth are running below baseline. Novel problem-solving and complex strategic planning require significantly more effort per unit of output during this phase. Routine, familiar cognitive tasks, administrative work, and review of established processes are well-matched inputs. The intellectual cycle is consolidating and preparing for the next ascending phase.',
    },
    deep_low: {
      pulse:   'Intellectual cycle is in deep low phase. Familiar, low-demand tasks are well-matched.',
      wave:    'Intellectual cycle is at minimum amplitude. Cognitive processing is at its lowest output level. Familiar, routine tasks and low-demand mental activity are well-supported in this window.',
      current: 'Intellectual cycle is at minimum amplitude. Complex analytical work, novel problem-solving, and strategic decision-making require the highest effort-to-output ratio in this phase. Familiar, routine cognitive tasks, simple administrative work, and passive learning are well-matched inputs. This phase represents the intellectual cycle at its deepest consolidation point before the next ascending period begins.',
    },
  },

  intuitive: {
    peak: {
      pulse:   'Intuitive cycle is at peak. Pattern recognition and gut signal are clear.',
      wave:    'Intuitive cycle is at peak resonance. Creative leaps, pattern recognition, and intuitive signal clarity are heightened. Synthesis-based decisions are naturally supported.',
      current: 'Intuitive cycle is at peak resonance. Integrative, non-linear processing — pattern recognition across disparate inputs, creative synthesis, and gut-level signal clarity — is operating at its highest amplitude. Decisions that require synthesis over pure analysis, and creative work requiring inspired leaps rather than methodical construction, are highly favored in this window.',
    },
    high: {
      pulse:   'Intuitive cycle is elevated. Creative and integrative thinking are strong.',
      wave:    'Intuitive cycle is in an elevated phase. Pattern recognition and creative synthesis are above baseline. Intuition-driven decisions are well-supported in this window.',
      current: 'Intuitive cycle is in an elevated phase. Perceptual sensitivity, pattern recognition, and creative synthesis are running above baseline. Integrative thinking and decisions that rely on synthesis across multiple inputs are well-supported. The intuitive signal is available and reliable without being at peak amplitude.',
    },
    neutral_rising: {
      pulse:   'Intuitive cycle is building. Creative sensitivity is increasing.',
      wave:    'Intuitive cycle is in an ascending phase. Perceptual sensitivity is increasing. Creative and integrative thinking gain natural organic support.',
      current: 'Intuitive cycle is in ascending mid-range. Intuitive perceptual sensitivity is building from a quieter phase toward greater signal clarity. Creative work and integrative thinking introduced now benefit from the building intuitive momentum approaching the elevated phase.',
    },
    neutral: {
      pulse:   'Intuitive cycle is in mid-range. Intuitive signal is steady and functional.',
      wave:    'Intuitive cycle is in a mid-range phase. Intuitive output is stable and consistent. Creative work and pattern recognition are well-supported at a functional level.',
      current: 'Intuitive cycle is in mid-range — a stable phase with consistent intuitive signal. Creative work and integrative thinking are well-supported without strong amplification in either direction. This phase is reliable for steady creative output and decisions that blend analytical and intuitive inputs.',
    },
    critical: {
      pulse:   'Intuitive cycle is at a transition point. Grounding instincts in data may be useful today.',
      wave:    'Intuitive cycle is crossing zero today. Signal clarity may fluctuate. Decisions relying heavily on intuition may benefit from grounding in additional data in this window.',
      current: 'Intuitive cycle is at a critical crossover. Intuitive signal — the non-verbal, pattern-synthesis intelligence that operates below conscious reasoning — is in transition and may produce noise alongside signal in this window. Decisions that would normally rely on gut clarity may benefit from analytical grounding until the intuitive cycle re-establishes stable amplitude.',
    },
    neutral_falling: {
      pulse:   'Intuitive cycle is declining. Intuitive signal is tapering.',
      wave:    'Intuitive cycle is in a descending phase. Intuitive signal is tapering. Analytical frameworks may compensate effectively during this transition.',
      current: 'Intuitive cycle is in descending mid-range. Intuitive perceptual sensitivity is transitioning from its active phase toward a quieter register. Creative synthesis and gut-signal-based decisions may require more deliberate effort. Analytical frameworks and structured approaches are well-matched to compensate during this phase.',
    },
    low: {
      pulse:   'Intuitive cycle is in low phase. Structured, analytical approaches are well-supported.',
      wave:    'Intuitive cycle is in a low phase. Intuitive signal is below baseline. Evidence-based, analytical approaches are better matched than intuitive leaps in this window.',
      current: 'Intuitive cycle is in a low phase. Perceptual sensitivity and intuitive signal clarity are running below baseline. Creative synthesis and instinct-driven decisions require more effort per unit of output during this phase. Structured, evidence-based, and analytical approaches are well-matched alternatives. The intuitive cycle is in a consolidation and preparation phase.',
    },
    deep_low: {
      pulse:   'Intuitive cycle is in deep low phase. Structured, evidence-based approaches are well-supported.',
      wave:    'Intuitive cycle is at minimum amplitude. Intuitive signal is at its lowest level. Structured, analytical, evidence-based approaches are well-matched in this window.',
      current: 'Intuitive cycle is at minimum amplitude — deep quiet phase. Perceptual sensitivity and creative signal clarity are at their lowest output level. Intuition-driven decisions and creative leaps that depend on gut clarity require the highest effort-to-output ratio in this phase. Structured, methodical, evidence-based approaches are the most reliable cognitive tools available in this window. This phase represents the intuitive cycle at its deepest consolidation before the next ascending period.',
    },
  },
};

/**
 * Returns the correct interpretation text for a cycle, display phase, and tier.
 * Sync tier maps to current text (same depth).
 */
export function getInterpretation(
  cycle: CycleKey,
  displayPhase: DisplayPhase,
  tier: Tier,
): string {
  const tierKey = tier === 'sync' ? 'current' : tier === 'pulse' ? 'pulse' : tier === 'wave' ? 'wave' : 'current';
  return PHASE_LANGUAGE[cycle][displayPhase][tierKey as 'pulse' | 'wave' | 'current'];
}

/** Compatibility text by score range and cycle name. */
export function getCompatibilityText(score: number, cycle: string): string {
  if (score >= 85) return `Cycle alignment is in strong constructive resonance across ${cycle} domain.`;
  if (score >= 65) return `Cycle alignment shows meaningful resonance in ${cycle} domain with minor phase offset.`;
  if (score >= 40) return `Cycles show moderate alignment in ${cycle} domain — a balance of resonance and complementary contrast.`;
  if (score >= 20) return `Significant phase offset in ${cycle} domain. Complementary differences may provide balance where synchrony is reduced.`;
  return `Cycles are in near-opposite phases in ${cycle} domain — maximum contrast. Dynamic tension or complementary contrast depending on context and awareness.`;
}

/** Critical day stacking alert text. */
export function getCriticalStackAlert(cycles: string[]): string | null {
  if (cycles.length < 2) return null;
  const names = cycles.map(c => c.charAt(0).toUpperCase() + c.slice(1));
  if (cycles.length === 2) {
    return `Two cycles are at transition points today — ${names[0]} and ${names[1]}. Multi-domain variability is elevated. Additional awareness across these domains may be supportive.`;
  }
  if (cycles.length === 3) {
    return `Three cycles are simultaneously at transition points — ${names[0]}, ${names[1]}, and ${names[2]}. Multi-domain variability is elevated across most domains. Deliberate pacing across physical, relational, and cognitive demands may be supportive today.`;
  }
  return `All four cycles are at critical transition simultaneously. This is a rare convergence. Multi-domain variability is at maximum across all domains. Observation, low-commitment activity, and measured pacing are well-supported inputs for this window.`;
}

export const DISCLAIMER =
  'Biorhythm data is provided for informational and entertainment purposes only and does not constitute medical, psychological, financial, or professional advice. Cycle readings describe mathematical rhythm patterns and should not be used as the sole basis for any significant decision.';
