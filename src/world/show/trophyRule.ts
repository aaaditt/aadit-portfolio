/**
 * The trophy tent: the room inside the camp's tent. Its back wall has two parts side by side:
 * - the certificate wall, a gallery of framed certificates, each showing the real certificate;
 * - the medal wall, one medal hanging on its ribbon for each sporting result.
 * Plain arithmetic, in the room's own units: x across the wall from its middle, y up from the floor.
 */

export type Shape = "scroll" | "medal" | "badge" | "frame";

/** The kinds with a name and an object of their own. Any other kind is shown as framed certificates. */
export const KINDS: Record<string, { title: string; shape: Shape }> = {
  ai: { title: "AI", shape: "frame" },
  code: { title: "Code", shape: "frame" },
  design: { title: "Design", shape: "frame" },
  course: { title: "Courses", shape: "frame" },
  sport: { title: "Sports", shape: "medal" },
  event: { title: "Events", shape: "badge" },
};

/** A certificate's frame on the wall: the picture's own shape (a landscape A4 page), in room units. */
export const FRAME = { w: 2.5, h: 1.93 };
/** Frames across the certificate wall before it wraps, and the gaps between them. */
export const FRAME_COLS = 4;
export const FRAME_GAP = { across: 0.45, down: 0.5 };
/** Medals across the medal wall, and the room each one takes. */
export const MEDAL_COLS = 2;
export const MEDAL_CELL = { across: 1.3, down: 1.9 };
/** How much bigger than their models the medals are drawn. */
export const OBJECT_SCALE = 1.9;
/** How much bigger than on the wall a picked certificate is shown, so it can be read. */
export const DISPLAY_SCALE = 2.5;
/** How deep the room runs, front to back: deep enough for the camera to take in the whole wall on a phone. */
export const DEPTH = 52;
/** The camera's lens inside the room: wide, as rooms are filmed. */
export const ROOM_FOV = 50;

/** The room above the top row (for each wall's title board), below the bottom one, at the sides, and between the walls. */
const MARGIN = { top: 1.7, bottom: 1.5, side: 0.9, between: 1.4 };

const keyOf = (kind: string) => kind.trim().toLowerCase();

/** A kind's name: its own, or the kind itself with a capital letter. */
function titleOf(key: string) {
  return KINDS[key]?.title ?? key.charAt(0).toUpperCase() + key.slice(1);
}

type Item = { id: string; kind: string; image?: string };

export type Shelf<T> = { kind: string; title: string; shape: Shape; items: T[] };

/** The kinds, each with its items, in the order each kind first appears in the list. Used for the card's lists. */
export function shelves<T extends { kind: string }>(list: T[]): Shelf<T>[] {
  const out: Shelf<T>[] = [];
  for (const item of list) {
    const key = keyOf(item.kind);
    let shelf = out.find((s) => s.kind === key);
    if (!shelf) {
      shelf = { kind: key, title: titleOf(key), shape: KINDS[key]?.shape ?? "frame", items: [] };
      out.push(shelf);
    }
    shelf.items.push(item);
  }
  return out;
}

/** Which wall a thing goes on: a certificate with a picture is framed; anything else hangs as a medal. */
export const wallOf = (item: Item): "certificates" | "medals" => (item.image ? "certificates" : "medals");

function walls<T extends Item>(list: T[]) {
  const certificates = list.filter((c) => wallOf(c) === "certificates");
  const medals = list.filter((c) => wallOf(c) === "medals");
  const certCols = Math.min(FRAME_COLS, Math.max(1, certificates.length));
  const medalCols = Math.min(MEDAL_COLS, Math.max(1, medals.length));
  const certW = certificates.length ? certCols * FRAME.w + (certCols - 1) * FRAME_GAP.across : 0;
  const medalW = medals.length ? medalCols * MEDAL_CELL.across : 0;
  const certRows = Math.ceil(certificates.length / FRAME_COLS);
  const medalRows = Math.ceil(medals.length / MEDAL_COLS);
  const certH = certRows ? certRows * FRAME.h + (certRows - 1) * FRAME_GAP.down : 0;
  const medalH = medalRows * MEDAL_CELL.down;
  return { certificates, medals, certW, medalW, certH, medalH };
}

/** The back wall's size, and the height from the floor to the ceiling. */
export function roomSize(list: Item[]): { w: number; h: number } {
  const { certW, medalW, certH, medalH } = walls(list);
  const between = certW && medalW ? MARGIN.between : 0;
  return { w: Math.max(6, certW + between + medalW + 2 * MARGIN.side), h: Math.max(5, Math.max(certH, medalH) + MARGIN.top + MARGIN.bottom) };
}

/** Where each wall starts and ends across the room, and the height of its title board. */
export function wallSpans(list: Item[]) {
  const size = roomSize(list);
  const { certW, medalW } = walls(list);
  const left = -size.w / 2 + MARGIN.side;
  const between = certW && medalW ? MARGIN.between : 0;
  return {
    certificates: certW ? { from: left, to: left + certW } : null,
    medals: medalW ? { from: left + certW + between, to: left + certW + between + medalW } : null,
    titleY: size.h - MARGIN.top + 0.55,
  };
}

export type Slot = { x: number; y: number; wall: "certificates" | "medals" };

/** Where each thing hangs on the wall, by its id: the middle of its frame, or the top of a medal's ribbon. */
export function slots<T extends Item>(list: T[]): Record<string, Slot> {
  const out: Record<string, Slot> = {};
  const size = roomSize(list);
  const spans = wallSpans(list);
  const { certificates, medals } = walls(list);
  const top = size.h - MARGIN.top;
  certificates.forEach((c, i) => {
    const col = i % FRAME_COLS;
    const row = Math.floor(i / FRAME_COLS);
    // A short last row is centred under the full ones.
    const inRow = Math.min(FRAME_COLS, certificates.length - row * FRAME_COLS);
    const indent = ((Math.min(FRAME_COLS, certificates.length) - inRow) * (FRAME.w + FRAME_GAP.across)) / 2;
    out[c.id] = { x: spans.certificates!.from + indent + col * (FRAME.w + FRAME_GAP.across) + FRAME.w / 2, y: top - row * (FRAME.h + FRAME_GAP.down) - FRAME.h / 2, wall: "certificates" };
  });
  medals.forEach((c, i) => {
    const col = i % MEDAL_COLS;
    const row = Math.floor(i / MEDAL_COLS);
    out[c.id] = { x: spans.medals!.from + (col + 0.5) * MEDAL_CELL.across, y: top - row * MEDAL_CELL.down - 0.6, wall: "medals" };
  });
  return out;
}

/**
 * Where the camera stands inside the room: how far out from the back wall, and how high, so the
 * whole wall fits the screen (`aspect` is its width over its height) with a little room round it.
 * `free` is how much of the half-screen either side of the picture's middle the page leaves clear:
 * on a desktop the card takes the left of the screen, on a phone the sheet takes the bottom.
 */
export function roomCamera(size: { w: number; h: number }, aspect: number, free = { across: 1, down: 1 }): { distance: number; height: number } {
  const half = Math.tan(((ROOM_FOV / 2) * Math.PI) / 180);
  // Room to the right for him to stand beside the walls.
  const across = (size.w / 2 + 1.6) / (half * aspect * free.across);
  const down = (size.h / 2 + 0.5) / (half * free.down);
  return { distance: Math.min(DEPTH - 1, Math.max(across, down)), height: size.h * 0.45 };
}

/**
 * Where a picked certificate is shown: brought well out towards the camera, at the middle of the
 * screen, so it is seen up close, large enough to read, and clear of the wall behind.
 */
export const displaySpot = (size: { w: number; h: number }) => ({ x: 0, y: size.h * 0.4, z: 6.5 });
