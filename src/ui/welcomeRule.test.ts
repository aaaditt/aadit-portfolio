import { expect, test } from "vitest";
import { shouldGreet, themeLine } from "./welcomeRule";

test("greets before the opening, unless the visitor chose no sound before", () => {
  expect(shouldGreet(true, null)).toBe(true);
  expect(shouldGreet(true, "on")).toBe(true);
  expect(shouldGreet(true, "off")).toBe(false);
  expect(shouldGreet(false, null)).toBe(false);
});

test("says when the theme follows the device", () => {
  expect(themeLine("night", true)).toBe("It's night here, to match your device's dark mode.");
  expect(themeLine("day", false)).toBe("It's day here, to match your device's light mode.");
  expect(themeLine("day", true)).toBe("It's day here.");
});
