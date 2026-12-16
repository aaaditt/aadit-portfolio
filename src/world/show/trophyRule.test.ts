import { expect, test } from "vitest";
import { DEPTH, FRAME, FRAME_COLS, displaySpot, roomCamera, roomSize, shelves, slots, wallSpans } from "./trophyRule";

const cert = (id: string, kind = "ai") => ({ id, kind, image: `/certs/${id}.jpg` });
const medal = (id: string) => ({ id, kind: "sport" });
const certs = (n: number) => Array.from({ length: n }, (_, i) => cert(`c${i}`));
const medals = (n: number) => Array.from({ length: n }, (_, i) => medal(`m${i}`));

test("the card's lists group by kind, in the order each kind first appears", () => {
  const list = [medal("a"), cert("b", "code"), medal("c"), cert("d", "ai")];
  expect(shelves(list).map((s) => s.kind)).toEqual(["sport", "code", "ai"]);
  expect(shelves(list)[0].items.map((c) => c.id)).toEqual(["a", "c"]);
  expect(shelves([{ id: "x", kind: " Course " }, { id: "y", kind: "course" }])).toHaveLength(1);
  expect(shelves([cert("a", "hackathon win")])[0].title).toBe("Hackathon win");
});

test("certificates with a picture are framed on one wall; everything else hangs on the medal wall beside it", () => {
  const placed = slots([...certs(5), ...medals(3)]);
  expect(placed.c0.wall).toBe("certificates");
  expect(placed.m0.wall).toBe("medals");
  // The medal wall stands to the right of every frame.
  const rightmostFrame = Math.max(...Object.values(placed).filter((p) => p.wall === "certificates").map((p) => p.x + FRAME.w / 2));
  for (const p of Object.values(placed).filter((p) => p.wall === "medals")) expect(p.x).toBeGreaterThan(rightmostFrame);
});

test("frames run four across, then wrap, and never overlap", () => {
  const placed = slots(certs(11));
  expect(placed.c0.y).toBeCloseTo(placed.c3.y);
  expect(placed.c4.y).toBeLessThan(placed.c0.y);
  const points = Object.values(placed);
  for (let i = 0; i < points.length; i++)
    for (let j = 0; j < i; j++) {
      const apart = Math.abs(points[i].x - points[j].x) >= FRAME.w - 1e-9 || Math.abs(points[i].y - points[j].y) >= FRAME.h - 1e-9;
      expect(apart).toBe(true);
    }
  expect(FRAME_COLS).toBe(4);
});

test("everything fits inside the wall, under the title boards", () => {
  const list = [...certs(11), ...medals(5)];
  const size = roomSize(list);
  const spans = wallSpans(list);
  for (const p of Object.values(slots(list))) {
    expect(Math.abs(p.x)).toBeLessThan(size.w / 2);
    expect(p.y).toBeGreaterThan(0);
    expect(p.y).toBeLessThan(spans.titleY);
  }
  expect(spans.titleY).toBeLessThan(size.h);
  expect(roomSize([...certs(20), ...medals(1)]).h).toBeGreaterThan(roomSize(certs(4)).h);
});

test("with no medals there is no medal wall, and the room is no wider than its frames need", () => {
  expect(wallSpans(certs(4)).medals).toBeNull();
  expect(roomSize(certs(4)).w).toBeLessThan(roomSize([...certs(4), ...medals(2)]).w);
});

test("the camera inside stands back far enough to take in the whole wall, and never through the room's far end", () => {
  const size = roomSize([...certs(11), ...medals(3)]);
  const wide = roomCamera(size, 1360 / 800);
  const phone = roomCamera(size, 390 / 844);
  expect(phone.distance).toBeGreaterThan(wide.distance);
  expect(phone.distance).toBeLessThan(DEPTH);
  const half = Math.tan((25 * Math.PI) / 180);
  expect(wide.distance * half * (1360 / 800)).toBeGreaterThanOrEqual(size.w / 2);
  expect(roomCamera(size, 1360 / 800, { across: 0.68, down: 1 }).distance).toBeGreaterThan(wide.distance);
});

test("a picked certificate is shown out in front of the wall, in the middle", () => {
  const size = roomSize([...certs(6), ...medals(3)]);
  const spot = displaySpot(size);
  expect(spot.x).toBe(0);
  expect(spot.z).toBeGreaterThan(1.5);
  expect(spot.y).toBeGreaterThan(0);
  expect(spot.y).toBeLessThan(size.h);
});
