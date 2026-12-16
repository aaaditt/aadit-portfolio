import { expect, test } from "vitest";
import { STORY } from "../content/about";
import { pagesOf } from "./dialogueRule";

test("short text is one page", () => {
  expect(pagesOf("Read the sign!")).toEqual(["Read the sign!"]);
  expect(pagesOf("")).toEqual([]);
});

test("pages keep whole sentences and never run over", () => {
  const text = `${STORY[0]} ${STORY[2]}`;
  const pages = pagesOf(text, 140);
  expect(pages.length).toBeGreaterThan(1);
  for (const page of pages) expect(page.length).toBeLessThanOrEqual(140);
  expect(pages.join(" ")).toBe(text);
});

test("a sentence too long for a page is broken between words", () => {
  const long = Array.from({ length: 60 }, (_, i) => `word${i}`).join(" ") + ".";
  const pages = pagesOf(long, 100);
  for (const page of pages) expect(page.length).toBeLessThanOrEqual(100);
  expect(pages.join(" ")).toBe(long);
});
