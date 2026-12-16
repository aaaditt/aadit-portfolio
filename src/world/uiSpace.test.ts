import { expect, test } from "vitest";
import { settle } from "./uiSpace";

const heights = { peek: 120, half: 400, full: 760 };

test("a flick goes one step in its direction, and no further than the ends", () => {
  expect(settle("peek", 150, -0.9, heights)).toBe("half");
  expect(settle("half", 380, -0.9, heights)).toBe("full");
  expect(settle("full", 700, -0.9, heights)).toBe("full");
  expect(settle("half", 380, 0.9, heights)).toBe("peek");
  expect(settle("peek", 110, 0.9, heights)).toBe("peek");
});

test("a slow drag settles at the nearest height", () => {
  expect(settle("peek", 300, 0.1, heights)).toBe("half");
  expect(settle("half", 620, 0, heights)).toBe("full");
  expect(settle("full", 200, 0, heights)).toBe("peek");
});
