import { expect, test } from "vitest";
import { ACCENT_EVERY, FIRST, LAST, RING, landingBeat } from "./landingBeat";

test("nothing before the first ring lands, or once the land is down", () => {
  expect(landingBeat(0, FIRST - 0.01)).toBeNull();
  expect(landingBeat(LAST, LAST + 0.1)).toBeNull();
});

test("one knock per ring, at a pace of tens a second", () => {
  let count = 0;
  let before = 0;
  // Step at 120 frames a second through the whole rise.
  for (let now = 0; now <= LAST + 0.1; now += 1 / 120) {
    if (landingBeat(before, now)) count++;
    before = now;
  }
  const rings = Math.floor((LAST - FIRST) / RING) + 1;
  expect(count).toBe(rings);
  expect(count / (LAST - FIRST)).toBeGreaterThan(20);
});

test("a slow frame knocks once, not for every ring it skipped", () => {
  expect(landingBeat(1, 1.5)).not.toBeNull();
  expect(landingBeat(1.5, 1.5)).toBeNull();
});

test("every sixth ring is a heavier knock", () => {
  expect(landingBeat(0, FIRST)?.accent).toBe(true);
  expect(landingBeat(FIRST, FIRST + RING * 1.5)?.accent).toBe(false);
  const accent = FIRST + RING * ACCENT_EVERY + 0.001;
  expect(landingBeat(accent - RING, accent)?.accent).toBe(true);
});
