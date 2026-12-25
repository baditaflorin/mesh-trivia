import { describe, expect, it } from "vitest";
import { ANSWER_WINDOW_MS, basePoints } from "../../src/features/trivia/scoring";

describe("points for an answer", () => {
  it("fall evenly over the thirty seconds a question is open", () => {
    expect(basePoints(true, 0)).toBe(1000);
    expect(basePoints(true, 3_000)).toBe(900);
    expect(basePoints(true, ANSWER_WINDOW_MS / 2)).toBe(500);
    expect(basePoints(true, ANSWER_WINDOW_MS)).toBe(0);
    expect(basePoints(true, ANSWER_WINDOW_MS + 5_000)).toBe(0);
  });

  it("a quicker answer never gets fewer points", () => {
    for (let ms = 0; ms < ANSWER_WINDOW_MS; ms += 250)
      expect(basePoints(true, ms)).toBeGreaterThanOrEqual(basePoints(true, ms + 250));
  });

  it("a wrong answer gets nothing", () => {
    expect(basePoints(false, 100)).toBe(0);
    expect(basePoints(true, -1)).toBe(0);
    expect(basePoints(true, Number.NaN)).toBe(0);
  });
});
