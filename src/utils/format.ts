/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function formatPercent(value: number, total: number): string {
  if (total <= 0) return '0%';
  const prc = Math.round((value / total) * 100);
  return `${clamp(prc, 0, 100)}%`;
}

export function getLevelLabel(score: number, maxPossible: number): 'Rendah' | 'Sedang' | 'Tinggi' {
  if (maxPossible <= 0) return 'Sedang';
  const ratio = score / maxPossible;
  if (ratio < 0.35) return 'Rendah';
  if (ratio < 0.70) return 'Sedang';
  return 'Tinggi';
}
