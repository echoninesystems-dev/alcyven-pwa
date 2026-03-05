// ─── Subscription Tiers ───────────────────────────────────────────────────────

export type Tier = 'pulse' | 'wave' | 'current' | 'sync';

// ─── API Response Types ────────────────────────────────────────────────────────

export interface CycleData {
  score: number;
  percentage: number;
  phase: ApiPhase;
  isCriticalDay: boolean;
  interpretation: string;
}

export type ApiPhase =
  | 'critical'
  | 'high'
  | 'low'
  | 'neutral_rising'
  | 'neutral_falling';

export type DisplayPhase =
  | 'peak'
  | 'high'
  | 'neutral_rising'
  | 'neutral'
  | 'critical'
  | 'neutral_falling'
  | 'low'
  | 'deep_low';

export interface CalculateResponse {
  targetDate: string;
  daysLived: number;
  physical: CycleData;
  emotional: CycleData;
  intellectual: CycleData;
  intuitive: CycleData;
  overallPhase: string;
  disclaimer: string;
}

export interface ForecastDay {
  date: string;
  daysLived: number;
  physical: number;
  emotional: number;
  intellectual: number;
  intuitive: number;
  criticalCycles: string[];
}

export interface ForecastResponse {
  startDate: string;
  days: number;
  forecast: ForecastDay[];
  disclaimer: string;
}

export interface CompatibilityResponse {
  daysDifference: number;
  physical: number;
  emotional: number;
  intellectual: number;
  intuitive: number;
  composite: number;
  summary: string;
  disclaimer: string;
}

// ─── User & Auth ──────────────────────────────────────────────────────────────

export interface UserProfile {
  id: string;
  email: string;
  birthdate: string;
  subscription_tier: Tier;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Partner {
  id: string;
  user_id: string;
  partner_name: string;
  partner_birthdate: string;
  created_at: string;
}

export interface EmailPreferences {
  id: string;
  user_id: string;
  daily_digest: boolean;
  weekly_digest: boolean;
}

// ─── Phase Display ────────────────────────────────────────────────────────────

export interface PhaseInfo {
  displayPhase: DisplayPhase;
  label: string;
  color: string;       // tailwind text color class
  bgColor: string;     // tailwind bg color class
  borderColor: string; // tailwind border color class
}

export type CycleKey = 'physical' | 'emotional' | 'intellectual' | 'intuitive';
