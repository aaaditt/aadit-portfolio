import { expect, test } from "vitest";
import { getProject } from "./projects";
import { sectionForPath } from "./sections";
import { tourStops } from "./tour";

test("the tour starts at home and ends at About", () => {
  const stops = tourStops();
  expect(stops[0].href).toBe("/");
  expect(stops.at(-1)!.href).toBe("/about");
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
