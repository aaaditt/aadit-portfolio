import { expect, test } from "vitest";
import { ACCENT_EVERY, BEAT, FIRST, LAST, landingBeat } from "./landingBeat";

test("nothing before the first ring lands, or once the land is down", () => {
  expect(landingBeat(0, FIRST - 0.01)).toBeNull();
  expect(landingBeat(LAST, LAST + 0.1)).toBeNull();
});

test("a steady beat of about a dozen knocks a second: quick, but not a rattle", () => {
  let count = 0;
  let before = 0;
  // Step at 120 frames a second through the whole rise.
  for (let now = 0; now <= LAST + 0.1; now += 1 / 120) {
    if (landingBeat(before, now)) count++;
    before = now;
  }
  expect(count).toBe(Math.floor((LAST - FIRST) / BEAT) + 1);
  const perSecond = count / (LAST - FIRST);
  expect(perSecond).toBeGreaterThan(10);
  expect(perSecond).toBeLessThan(16);
});

test("a slow frame knocks once, not for every knock it skipped", () => {
  expect(landingBeat(1, 1.5)).not.toBeNull();
  expect(landingBeat(1.5, 1.5)).toBeNull();
});

test("every fourth knock is a heavier one", () => {
  expect(landingBeat(0, FIRST)?.accent).toBe(true);
  expect(landingBeat(FIRST, FIRST + BEAT * 1.5)?.accent).toBe(false);
  const accent = FIRST + BEAT * ACCENT_EVERY + 0.001;
  expect(landingBeat(accent - BEAT, accent)?.accent).toBe(true);
});
