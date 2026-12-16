import { expect, test } from "vitest";
import { initialSound } from "./soundRule";

test("sound is on unless the visitor turned it off", () => {
  expect(initialSound(null)).toBe(true);
  expect(initialSound("on")).toBe(true);
  expect(initialSound("off")).toBe(false);
  expect(initialSound("yes please")).toBe(true);
});
