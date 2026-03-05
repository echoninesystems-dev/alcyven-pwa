/**
 * Browser-side API client.
 * ALL calls go through /api/* Pages Function routes.
 * The Worker URL and API key NEVER appear here — they live server-side only.
 */

import { supabase } from './supabase';
import type { CalculateResponse, ForecastResponse, CompatibilityResponse } from '../types';

async function getAuthHeaders(): Promise<Record<string, string>> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.access_token) throw new Error('Not authenticated');
  return {
    'Content-Type':  'application/json',
    'Authorization': `Bearer ${session.access_token}`,
  };
}

async function apiFetch<T>(path: string, body: unknown): Promise<T> {
  const headers = await getAuthHeaders();
  const res = await fetch(path, {
    method:  'POST',
    headers,
    body:    JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error((err as { error?: string }).error ?? `HTTP ${res.status}`);
  }

  return res.json() as Promise<T>;
}

/**
 * Single-day biorhythm calculation.
 * The browser passes target_date only — birthdate is read server-side from user profile.
 */
export function calculate(
  _birthdate: string,  // unused: birthdate fetched server-side from DB
  target_date: string,
): Promise<CalculateResponse> {
  return apiFetch<CalculateResponse>('/api/biorhythm/calculate', { target_date });
}

/**
 * Multi-day forecast.
 */
export function forecast(
  _birthdate: string,  // unused: birthdate fetched server-side
  start_date: string,
  days: number,
): Promise<ForecastResponse> {
  return apiFetch<ForecastResponse>('/api/biorhythm/forecast', { start_date, days });
}

/**
 * Two-person compatibility.
 * partner_birthdate is passed from client (the partner record stored in Supabase).
 * User's own birthdate is fetched server-side.
 */
export function compatibility(
  _birthdate_1: string,     // unused: user's birthdate fetched server-side
  partner_birthdate: string,
): Promise<CompatibilityResponse> {
  return apiFetch<CompatibilityResponse>('/api/biorhythm/compatibility', { partner_birthdate });
}
