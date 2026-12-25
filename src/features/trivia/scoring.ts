export const MAX_BASE_POINTS = 1000;
export const FIRST_CORRECT_BONUS = 500;
/** How long a question stays open. */
export const ANSWER_WINDOW_MS = 30_000;

/**
 * Score a single answer. `responseMs` is the mesh-time difference between
 * the question reveal and the tap. Both are measured in mesh-time on the
 * same phone that tapped, so they're directly comparable.
 *
 * Base points fall evenly over the whole answer window: 1000 at once, 500 half
 * way, 0 when the window closes. Wrong answers always score 0 (no
 * participation prize).
 */
export function basePoints(correct: boolean, responseMs: number): number {
  if (!correct) return 0;
  if (!Number.isFinite(responseMs) || responseMs < 0) return 0;
  return Math.max(0, Math.round(MAX_BASE_POINTS * (1 - responseMs / ANSWER_WINDOW_MS)));
}
