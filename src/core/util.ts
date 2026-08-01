/**
 * TriNetra — Small shared utilities
 * ---------------------------------
 * Kept tiny on purpose: components import from here instead of the heavy
 * AI module, so the AI code can be lazy-loaded and the app starts fast.
 */
import type { Detection } from '../types'

/** Convenience: how sure the top detection is (percentage 0-100). */
export function confidencePercent(detection: Detection): number {
  return Math.round(detection.score * 100)
}
