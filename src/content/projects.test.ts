import { expect, test } from "vitest";
import { EXHIBITS } from "../world/voxel/exhibitData";
import { PROJECTS, TOP_WORK, exhibitFor, myPartFor, topWork, getProject, liveLinks, mainLink, neighbours, projectFor, projectsIn, whereIs } from "./projects";

const SECTIONS = ["design", "code", "events"] as const;

test("each section has a project for every exhibit; Code holds up to ten, the first three in the world", () => {
  for (const section of SECTIONS) {
    expect(EXHIBITS.filter((e) => e.section === section)).toHaveLength(3);
    expect(projectsIn(section).length, section).toBeGreaterThanOrEqual(3);
  }
  expect(projectsIn("code").length).toBeLessThanOrEqual(10);
  expect(projectsIn("events").length).toBeLessThanOrEqual(8);
  expect(projectsIn("design").length).toBeLessThanOrEqual(8);
});

test("only the projects that stand in the world say where they are", () => {
  const extra = projectsIn("code").slice(3);
  for (const p of extra) {
    expect(exhibitFor(p.id), p.id).toBeUndefined();
    expect(whereIs(p), p.id).toBe("");
  }
});

test("a real build or role has results short enough for a tile, and its results are short enough for a tile", () => {
  for (const p of PROJECTS.filter((p) => !p.sample)) {
    for (const h of p.highlights ?? []) {
      expect(h.value.length, p.id).toBeLessThanOrEqual(8);
      expect(h.label.length, p.id).toBeGreaterThan(5);
    }
    if (p.cover) expect(p.cover, p.id).toMatch(/^\/work\/[a-z0-9-]+\.(png|jpe?g|webp)$/);
  }
});

test("every project can be linked to: a unique, URL-safe name", () => {
  const ids = PROJECTS.map((p) => p.id);
  expect(new Set(ids).size).toBe(ids.length);
  for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
});

test("every project has what its card shows", () => {
  for (const p of PROJECTS) {
    expect(p.title.length, p.id).toBeGreaterThan(0);
    expect(p.blurb.length, p.id).toBeGreaterThan(10);
    expect(p.blurb.length, p.id).toBeLessThanOrEqual(110);
    expect(p.role.length, p.id).toBeGreaterThan(0);
    expect(p.tools.length, p.id).toBeGreaterThan(0);
    expect(p.year, p.id).toBeGreaterThanOrEqual(2015);
    expect(p.colours, p.id).toHaveLength(3);
    for (const c of p.colours) expect(c).toMatch(/^#[0-9a-f]{6}$/i);
    for (const link of p.links) expect(link.href, p.id).toMatch(/^(https?:\/\/|\/)/);
    // What recruiters look for first: what came of it, who it was with, and where it got to.
    expect(p.outcome.length, p.id).toBeGreaterThan(10);
    expect(p.team.length, p.id).toBeGreaterThan(0);
    expect(["Shipped", "Prototype", "In progress", "Held"]).toContain(p.status);
  }
});

test("placeholders are clearly marked as samples, and say so in their one line", () => {
  for (const p of PROJECTS) {
    if (!p.sample) continue;
    expect(p.blurb, p.id).toMatch(/^A placeholder/);
    // The SAMPLE badge says it once; the title should not say it again.
    expect(p.title, p.id).not.toMatch(/sample/i);
    // Their links are shown, but as not ready yet.
    expect(p.links.length, p.id).toBeGreaterThan(0);
    for (const link of p.links) expect(link.soon, p.id).toBe(true);
  }
});

test("you can step from each project to the next and back, round and round", () => {
  const list = projectsIn("code");
  const [first, second] = list;
  const last = list.at(-1)!;
  expect(neighbours(first)).toEqual({ previous: last, next: second, position: 1, count: list.length });
  expect(neighbours(last).next).toBe(first);
});

test("each project says where its exhibit stands", () => {
  const [left, middle, right] = projectsIn("design");
  expect(whereIs(left)).toBe("the left easel");
  expect(whereIs(middle)).toBe("the middle easel");
  expect(whereIs(projectsIn("events")[2])).toBe("the right cart");
  expect(whereIs(projectsIn("code")[1])).toBe("the middle terminal");
  expect(right.id).toBeTruthy();
});

test("exhibits and projects find each other", () => {
  for (const e of EXHIBITS) {
    const p = projectFor(e.id);
    expect(p.section).toBe(e.section);
    expect(exhibitFor(p.id)?.id).toBe(e.id);
  }
  expect(getProject("design", projectsIn("design")[0].id)).toBe(projectsIn("design")[0]);
  expect(getProject("code", projectsIn("design")[0].id)).toBeUndefined();
  expect(getProject("design", "nope")).toBeUndefined();
});

test("links that are not ready are left out, and the first ready one is the main link", () => {
  const base = { ...PROJECTS[0], links: [{ label: "Case study", href: "/", soon: true }] };
  const p = { ...base, links: [{ label: "Case study", href: "/", soon: true }, { label: "Live", href: "https://example.com" }] };
  expect(liveLinks(p)).toEqual([{ label: "Live", href: "https://example.com" }]);
  expect(mainLink(p)?.label).toBe("Live");
  expect(liveLinks(base)).toEqual([]);
  expect(mainLink(base)).toBeUndefined();
});

test("every project has something for the world to show, of the kind its section shows", () => {
  for (const p of PROJECTS) {
    expect(p.show, p.id).toBeDefined();
    if (p.section !== "design") expect(Boolean(p.show!.sheets), p.id).toBe(false);
    // Code builds are shown by their case file, not by a machine in the world.
    if (p.section !== "code") expect(Boolean(p.show!.parts), p.id).toBe(false);
    // Only things with a real head count bring out a crowd.
    if (p.section !== "events") expect(Boolean(p.show!.attendance), p.id).toBe(false);
  }
});

test("a design project has a few named sheets, each with something to say, ending on the final piece", () => {
  for (const p of projectsIn("design").filter((p) => p.show?.sheets)) {
    const sheets = p.show!.sheets!;
    expect(sheets.length, p.id).toBeGreaterThanOrEqual(3);
    expect(sheets.length, p.id).toBeLessThanOrEqual(5);
    expect(new Set(sheets.map((s) => s.kind)).size, p.id).toBe(sheets.length);
    expect(sheets.at(-1)!.kind, p.id).toBe("final");
    for (const s of sheets) {
      expect(s.label.length, p.id).toBeGreaterThan(0);
      expect(s.note.length, p.id).toBeGreaterThan(10);
      if (p.sample) expect(s.note, p.id).toMatch(/^A placeholder/);
      if (s.image !== undefined) expect(s.image, p.id).toMatch(/^\/work\/[a-z0-9-]+\/[\w.-]+\.(png|jpe?g|webp)$/);
      if (s.weeks !== undefined) expect(Number.isInteger(s.weeks) && s.weeks > 0 && s.weeks < 100, `${p.id} weeks`).toBe(true);
    }
  }
  // Those with sheets do not all look alike.
  const withSheets = projectsIn("design").filter((p) => p.show?.sheets);
  expect(new Set(withSheets.map((p) => p.show!.layout)).size).toBe(withSheets.length);
});

test("a code project has three to five working parts with short names, and says what comes out", () => {
  for (const p of projectsIn("code").filter((p) => p.show?.parts)) {
    const parts = p.show!.parts!;
    expect(parts.length, p.id).toBeGreaterThanOrEqual(3);
    expect(parts.length, p.id).toBeLessThanOrEqual(5);
    expect(new Set(parts.map((part) => part.id)).size, p.id).toBe(parts.length);
    for (const part of parts) {
      expect(part.id, p.id).toMatch(/^[a-z0-9-]+$/);
      // Short enough for a chip.
      expect(part.label.length, p.id).toBeLessThanOrEqual(10);
      expect(part.note.length, p.id).toBeGreaterThan(10);
      if (p.sample) expect(part.note, p.id).toMatch(/^A placeholder/);
    }
    expect(p.show!.result!.length, p.id).toBeGreaterThan(3);
    if (p.sample) expect(p.show!.result, p.id).toMatch(/^A placeholder/);
  }
});

test("an event says how many came, as a whole number of people", () => {
  for (const p of projectsIn("events").filter((p) => p.show?.attendance)) {
    expect(Number.isInteger(p.show!.attendance), p.id).toBe(true);
    expect(p.show!.attendance, p.id).toBeGreaterThan(0);
  }
});

test("each section has exactly one lead project", () => {
  for (const section of SECTIONS) expect(projectsIn(section).filter((p) => p.lead), section).toHaveLength(1);
});

test("the top three are real, distinct projects", () => {
  expect(new Set(TOP_WORK).size).toBe(3);
  for (const p of topWork()) expect(p, "a top-work id with no project").toBeDefined();
});

test("a draft 'my part' line shows only in local development, and is tagged there", () => {
  // Built here rather than borrowed, so the test holds once every real line is confirmed.
  const draft = { ...PROJECTS[0], myPart: "I wrote the parser.", myPartDraft: true };
  expect(myPartFor(draft, false)).toBeUndefined();
  expect(myPartFor(draft, true)).toEqual({ text: draft.myPart, draft: true });
  const confirmed = PROJECTS.find((p) => p.myPart && !p.myPartDraft)!;
  expect(myPartFor(confirmed, false)).toEqual({ text: confirmed.myPart, draft: false });
});

test("every story has its three parts written out", () => {
  for (const p of PROJECTS.filter((p) => p.story)) {
    for (const part of [p.story!.problem, p.story!.decisions, p.story!.failed]) expect(part.length, p.id).toBeGreaterThan(40);
  }
});
