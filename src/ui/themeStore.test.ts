import { expect, test } from "vitest";
import { ARRIVAL_THEME } from "./themeRule";

test("every visit arrives in day", () => {
  expect(ARRIVAL_THEME).toBe("day");
});
