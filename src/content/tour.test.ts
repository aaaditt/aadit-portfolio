import { expect, test } from "vitest";
import { getProject } from "./projects";
import { sectionForPath } from "./sections";
import { tourStops } from "./tour";

test("the tour starts in a place, not at home where nothing moves, and ends at About", () => {
  const stops = tourStops();
  expect(stops[0].href).not.toBe("/");
  expect(stops.at(-1)!.href).toBe("/about");
});

test("no stop just repeats the card's own subtitle", () => {
  for (const stop of tourStops()) {
    const [section, id] = stop.href.split("/").filter(Boolean);
    const card = id ? getProject(section, id)! : sectionForPath(stop.href);
    expect(stop.text, stop.href).not.toBe(card.blurb);
    if (id) expect(stop.text, stop.href).not.toBe(getProject(section, id)!.outcome);
  }
});

test("every stop is a real page with something to say", () => {
  for (const stop of tourStops()) {
    const [section, id] = stop.href.split("/").filter(Boolean);
    if (id) expect(getProject(section, id), stop.href).toBeDefined();
    else if (section) expect(sectionForPath(stop.href).href, stop.href).toBe(`/${section}`);
    expect(stop.text.length, stop.href).toBeGreaterThan(20);
  }
});

test("no page is visited twice", () => {
  const hrefs = tourStops().map((s) => s.href);
  expect(new Set(hrefs).size).toBe(hrefs.length);
});
