import { expect, test } from "vitest";
import { certStep } from "./certRule";

const list = [{ id: "a" }, { id: "b" }, { id: "c" }];

test("steps forward and back, wrapping round at the ends", () => {
  expect(certStep(list, "a", 1)?.id).toBe("b");
  expect(certStep(list, "c", 1)?.id).toBe("a");
  expect(certStep(list, "a", -1)?.id).toBe("c");
});

test("an unknown id starts at the first, and an empty list has none", () => {
  expect(certStep(list, "zz", 1)?.id).toBe("a");
  expect(certStep([], "a", 1)).toBeUndefined();
});
