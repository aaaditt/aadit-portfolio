import { b, place, type Box } from "./box";
import { pixelText } from "./lettering";

/** Every colour used by the models. */
export const K = {
  cream: "#efe3c8",
  creamD: "#dfd0ac",
  timber: "#6f4e37",
  wood: "#8b6b4a",
  woodD: "#5e4630",
  coral: "#c8553d",
  coralD: "#a8432f",
  teal: "#2f7f79",
  tealD: "#25655f",
  navy: "#27374d",
  navyD: "#1c2838",
  glass: "#9fd3e6",
  /** The Code Lab's big upper window, which reads as a screen rather than a room. */
  screen: "#8fcfe4",
  stone: "#9aa0a6",
  stoneD: "#7d848b",
  stoneL: "#c3c7c9",
  leaf: "#4f9a4d",
  leafD: "#3d7f3f",
  leafL: "#66ad5b",
  pine: "#2c6e5a",
  pineD: "#205848",
  yellow: "#e8c15a",
  white: "#f5f3ea",
  red: "#d2493a",
  pink: "#e79aa0",
  orange: "#e58f3c",
  black: "#22252b",
  soil: "#6d4c35",
  crop: "#9bbf4f",
  gold: "#e3b341",
  fire: "#ffb347",
  blue: "#4f86c6",
} as const;

export const AUTUMN: [string, string, string] = ["#e0913a", "#c9772b", "#edb05a"];
export const BLOSSOM: [string, string, string] = ["#f0a9b8", "#e08fa3", "#f7c6d0"];

export function tree(variant: number, leaves?: [string, string, string]): Box[] {
  const h = 3 + (variant % 2);
  const [a, c, l] = leaves ?? (variant % 3 === 0 ? [K.leafD, K.leaf, K.leafL] : [K.leaf, K.leafD, K.leafL]);
  return [
    b(-0.5, 0, -0.5, 1, h, 1, K.wood),
    b(-1.5, h - 1, -1.5, 3, 2, 3, a),
    b(-2.5, h - 1, -0.5, 5, 1, 1, c),
    b(-0.5, h - 1, -2.5, 1, 1, 5, c),
    b(-1, h + 1, -1, 2, 1, 2, l),
  ];
}

export function pine(variant: number, snowy = false): Box[] {
  const top = snowy ? K.white : K.pine;
  const t = variant % 2;
  return [
    b(-0.5, 0, -0.5, 1, 2 + t, 1, K.woodD),
    b(-2.5, 2 + t, -1.5, 5, 1, 3, K.pineD),
    b(-1.5, 2 + t, -2.5, 3, 1, 5, K.pineD),
    b(-1.5, 3 + t, -1.5, 3, 1, 3, K.pine),
    b(-1.5, 4 + t, -0.5, 3, 1, 1, K.pineD),
    b(-0.5, 4 + t, -1.5, 1, 1, 3, K.pineD),
    b(-0.5, 5 + t, -0.5, 1, 2, 1, top),
  ];
}

export const bush = (): Box[] => [b(-0.5, 0, -0.5, 1.4, 0.8, 1, K.leafD), b(0, 0.5, -0.2, 0.8, 0.6, 0.8, K.leaf)];

export const rock = (): Box[] => [b(-1, 0, -0.5, 2, 1, 1.4, K.stone), b(-0.2, 0.8, -0.2, 1, 0.6, 0.9, K.stoneD)];

export const flower = (color: string): Box[] => [
  b(-0.08, 0, -0.08, 0.16, 0.45, 0.16, K.leafD),
  b(-0.2, 0.45, -0.2, 0.4, 0.35, 0.4, color),
];

export const tuft = (): Box[] => [b(-0.3, 0, -0.1, 0.2, 0.5, 0.2, K.leafL), b(0.1, 0, 0.1, 0.2, 0.7, 0.2, K.leaf)];

export function lamp(): { solid: Box[]; glow: Box[] } {
  return {
    solid: [b(-0.3, 0, -0.3, 0.6, 0.3, 0.6, K.navyD), b(-0.12, 0.3, -0.12, 0.24, 2.6, 0.24, K.navyD), b(-0.45, 3.5, -0.45, 0.9, 0.2, 0.9, K.navyD)],
    glow: [b(-0.3, 2.9, -0.3, 0.6, 0.6, 0.6, K.fire)],
  };
}

function gableRoof(width: number, depth: number, y: number, a: string, d: string): Box[] {
  const out: Box[] = [];
  for (let k = 0; depth + 1 - 2 * k > 0; k++) {
    out.push(b(-width / 2 - 0.5, y + k, -(depth + 1) / 2 + k, width + 1, 1, depth + 1 - 2 * k, k % 2 ? d : a));
  }
  return out;
}

export function cottage(roof: string, roofD: string): Box[] {
  return [
    b(-3, 0, -2.5, 6, 3, 5, K.cream),
    b(-3.1, 0, -2.6, 6.2, 0.5, 5.2, K.stone),
    ...[-3.1, 2.7].flatMap((x) => [-2.6, 2.2].map((z) => b(x, 0, z, 0.4, 3, 0.4, K.timber))),
    ...gableRoof(6, 5, 3, roof, roofD),
    b(-0.5, 0, 2.5, 1, 2, 0.15, K.timber),
    b(-2.3, 1.2, 2.5, 1, 1, 0.12, K.glass),
    b(1.3, 1.2, 2.5, 1, 1, 0.12, K.glass),
    // shutters in the roof colour, and a box of flowers under each front window
    ...[-2.3, 1.3].flatMap((x) => [
      b(x - 0.32, 1.15, 2.5, 0.3, 1.1, 0.16, roofD),
      b(x + 1.02, 1.15, 2.5, 0.3, 1.1, 0.16, roofD),
      b(x - 0.1, 0.92, 2.55, 1.2, 0.26, 0.32, K.wood),
      ...[0, 1, 2, 3].map((i) => b(x + 0.02 + i * 0.26, 1.18, 2.65, 0.18, 0.18, 0.18, [K.pink, K.yellow, K.white, K.coral][(i + (x > 0 ? 2 : 0)) % 4])),
    ]),
    // the back and sides, which show once the view is turned
    b(-2.3, 1.2, -2.62, 1, 1, 0.12, K.glass),
    b(1.3, 1.2, -2.62, 1, 1, 0.12, K.glass),
    b(-3.12, 1.2, -0.5, 0.12, 1, 1, K.glass),
    b(3, 1.2, -0.5, 0.12, 1, 1, K.glass),
    b(1.4, 4, -1.6, 1, 2.6, 1, K.stoneD),
  ];
}

/** The paint in the studio's four buckets when no project is open. */
export const PAINTS = [K.coral, K.yellow, K.teal, K.blue];

/** The middle of the paint in bucket `i`, in the studio's own units. */
export const paintAt = (i: number): [number, number, number] => [-4.32 + i * 0.75, 0.54, 4.48 + (i % 2) * 0.4];

/** The Design Studio: a timber-framed workshop with an easel outside and a giant pencil beside it. */
export function studio(): { solid: Box[]; glow: Box[] } {
  return {
    solid: [
      b(-4.5, 0, -3, 9, 4, 6, K.cream),
      b(-4.6, 0, -3.1, 9.2, 0.6, 6.2, K.stone),
      ...[-4.6, -0.2, 4.2].flatMap((x) => [-3.1, 2.7].map((z) => b(x, 0, z, 0.4, 4, 0.4, K.timber))),
      b(-4.6, 3.6, 2.7, 9.2, 0.4, 0.4, K.timber),
      ...gableRoof(9, 6, 4, K.coral, K.coralD),
      b(2.4, 5, -2, 1, 3.4, 1, K.stoneD),
      // back and side windows, with sills, for when the view is turned
      ...[-3.5, 1.6].flatMap((x) => [b(x, 1.3, -3.12, 1.6, 1.4, 0.12, K.glass), b(x - 0.1, 1.2, -3.2, 1.8, 0.14, 0.2, K.timber)]),
      ...[-4.62, 4.5].flatMap((x) => [b(x, 1.3, -1, 0.12, 1.4, 1.6, K.glass), b(x === 4.5 ? 4.5 : -4.7, 1.2, -1.1, 0.2, 0.14, 1.8, K.timber)]),
      b(-0.6, 0, -3.15, 1.2, 2.3, 0.15, K.timber),
      // the big studio window
      b(-3.7, 1.1, 3, 3.2, 2.1, 0.12, K.glass),
      b(-3.8, 1, 3, 3.4, 0.14, 0.2, K.timber),
      b(-2.17, 1.1, 3, 0.14, 2.1, 0.2, K.timber),
      // a signboard over the door
      b(0.65, 2.98, 2.98, 3.3, 0.94, 0.1, K.woodD),
      b(0.75, 3.05, 3.0, 3.1, 0.8, 0.12, K.wood),
      ...place(pixelText("STUDIO", 0.1, K.cream), [2.3, 3.2, 3.12]),
      // door and striped awning
      b(1.6, 0, 3, 1.4, 2.5, 0.15, K.teal),
      b(2.7, 1.2, 3.1, 0.15, 0.15, 0.1, K.gold),
      ...Array.from({ length: 6 }, (_, i) => b(1.2 + i * 0.37, 2.7, 3, 0.37, 0.2, 1.1, i % 2 ? K.white : K.coral)),
      // easel with a pixel painting
      b(-6.9, 0, 3.6, 0.15, 2.4, 0.15, K.wood),
      b(-5.3, 0, 3.6, 0.15, 2.4, 0.15, K.wood),
      b(-6.1, 0, 3, 0.15, 2.2, 0.15, K.wood),
      b(-7, 0.9, 3.75, 1.9, 1.5, 0.12, K.white),
      b(-6.8, 1.1, 3.87, 0.6, 0.5, 0.05, K.blue),
      b(-6.2, 1.1, 3.87, 0.9, 0.3, 0.05, K.leaf),
      b(-5.9, 1.7, 3.87, 0.45, 0.45, 0.05, K.yellow),
      b(-6.7, 1.6, 3.87, 0.5, 0.6, 0.05, K.coral),
      // paint buckets
      // paint buckets; the paint in them is drawn apart (see PAINTS), as it takes the open project's colours
      ...PAINTS.map((_, i) => b(-4.6 + i * 0.75, 0, 4.2 + (i % 2) * 0.4, 0.55, 0.5, 0.55, K.stoneL)),
      // giant pencil, point up
      b(5.8, 0, 2.9, 1.4, 0.8, 1.4, K.pink),
      b(5.75, 0.8, 2.85, 1.5, 0.4, 1.5, K.stoneL),
      b(5.8, 1.2, 2.9, 1.4, 5.3, 1.4, K.yellow),
      b(5.8, 1.2, 2.9, 0.3, 5.3, 1.4, K.gold),
      b(5.95, 6.5, 3.05, 1.1, 0.6, 1.1, K.creamD),
      b(6.15, 7.1, 3.25, 0.7, 0.5, 0.7, K.creamD),
      b(6.3, 7.6, 3.4, 0.4, 0.6, 0.4, K.black),
    ],
    glow: [],
  };
}

const BRACKETS = ["..#...#.#..", ".#...#...#.", "#....#....#", ".#..#....#.", "..#.#...#.."];

/** The Code Lab: a block with a wall listing the projects, an aerial, servers and a `</>` sculpture. Its upper storey is `labHood`. */
export function lab(): { solid: Box[]; glow: Box[] } {
  // Small enough that the sculpture stays to the side of the lab's project board.
  const px = 0.5;
  return {
    solid: [
      b(-4.5, 0, -3, 9, 4, 6, K.navy),
      b(-4.6, 0, -3.1, 9.2, 0.5, 6.2, K.navyD),
      b(-4.7, 4, -3.2, 9.4, 0.4, 6.4, K.white),
      // the works under the hood: a bed for the three cores (see LAB_CORES)
      b(-3.2, 4.4, -1.4, 4.4, 0.35, 2.8, K.navyD),
      b(-3.6, 0.9, 3, 5.2, 2.6, 0.12, K.black),
      // back and side windows, for when the view is turned
      ...[-3.5, 1.2].map((x) => b(x, 1.2, -3.12, 2, 1.5, 0.12, K.glass)),
      ...[-4.62, 4.5].map((x) => b(x, 1.2, -1.5, 0.12, 1.5, 2, K.glass)),
      b(2.4, 0, 3, 1.4, 2.5, 0.15, K.orange),
      b(2.0, 2.65, 3.0, 2.2, 0.75, 0.12, K.navyD),
      // aerial
      b(2.6, 4.4, -1.2, 0.3, 4.4, 0.3, K.stoneL),
      b(2.3, 6.8, -1.2, 0.9, 0.15, 0.3, K.stoneL),
      // server racks outside
      ...[0, 1].flatMap((i) => [b(5.2 + i * 1.5, 0, 1.2, 1.2, 2.6, 1.2, K.stoneL), b(5.2 + i * 1.5, 2.6, 1.2, 1.2, 0.15, 1.2, K.stoneD)]),
      // the </> sculpture, on a plinth
      b(-9.6, 0, 3.4, BRACKETS[0].length * px + 0.6, 0.5, 1.4, K.stoneD),
    ],
    glow: [
      b(2.55, 8.8, -1.25, 0.4, 0.4, 0.4, K.red),
      ...place(pixelText("LAB", 0.12, "#bfe9ff"), [3.1, 2.73, 3.12]),
      ...[0, 1].flatMap((i) => [0, 1, 2].flatMap((r) => [b(5.35 + i * 1.5, 0.5 + r * 0.75, 2.4, 0.18, 0.18, 0.06, K.crop), b(5.7 + i * 1.5, 0.5 + r * 0.75, 2.4, 0.18, 0.18, 0.06, r === 1 ? K.red : K.gold)])),
    ],
  };
}

/** Where the hood is hinged: along the back of the lab's flat roof, in the lab's own units. */
export const LAB_HINGE: [number, number, number] = [0, 4.4, -2];

/**
 * The lab's upper storey, with its dish: the hood. It is its own piece so that it can lift, hinged
 * along its back edge like a car's. Measured from the hinge.
 */
export function labHood(): Box[] {
  return [
    b(-3.5, 0, 0, 5, 3, 4, K.teal),
    b(-3.6, 3, -0.1, 5.2, 0.35, 4.2, K.white),
    b(-2.6, 0.8, 4, 3.2, 1.4, 0.12, K.screen),
    b(-2.6, 0.8, -0.12, 3.2, 1.4, 0.12, K.glass),
    // dish
    b(0.3, 3.35, 2.2, 1.6, 0.3, 1.6, K.stoneL),
    b(0.5, 3.65, 2.4, 1.2, 0.3, 1.2, K.white),
  ];
}

/** The middles of the three cores under the hood, one per code project, in the lab's own units. */
export const LAB_CORES: [number, number, number][] = [-2.4, -1, 0.4].map((x) => [x, 5.35, 0]);

/** The rows of the project board on the lab's front wall, top first: the left end of each, in the lab's own units. */
export const LAB_ROWS: [number, number, number][] = [2.75, 2.05, 1.35].map((y) => [-3.3, y, 3.12]);

/**
 * The `</>` sculpture that stands on its plinth beside the lab, drawn apart so it can bob. Solid
 * light-blue blocks on a darker blue backing a little bigger all round, so it reads crisply
 * against grass and sky instead of as a glow. In the lab's own units, on top of its plinth.
 */
export function codeSign(): Box[] {
  const px = 0.5;
  const edge = 0.07;
  const cells = BRACKETS.flatMap((row, r) => [...row].flatMap((ch, c) => (ch === "#" ? [[-9.3 + c * px, 0.5 + (4 - r) * px] as const] : [])));
  return [
    ...cells.map(([x, y]) => b(x - edge, y - edge, 3.75, px + edge * 2, px + edge * 2, 0.3, "#2b5d8c")),
    ...cells.map(([x, y]) => b(x, y, 3.85, px, px, 0.55, "#8fd3ff")),
  ];
}

/** The colours of the stage lights, left to right. */
export const STAGE_LIGHTS = [K.red, K.gold, K.glass, K.pink, K.crop];

/** The middle of stage light `i`, in the Grounds' own units. */
export const stageLightAt = (i: number): [number, number, number] => [7.2 + i * 1.45, 5.62, -3.5];

/** Where club banner `i` stands, in front of the stage, in the Grounds' own units. */
export const bannerAt = (i: number): [number, number] => [6.2 + i * 1.6, 2.7];

/** A banner pole. The banner itself is drawn apart, as it runs up and down. */
export function bannerPole(): Box[] {
  return [b(-0.2, 0, -0.2, 0.4, 0.25, 0.4, K.stoneD), b(-0.08, 0.25, -0.08, 0.16, 4.2, 0.16, K.woodD), b(-0.14, 4.45, -0.14, 0.28, 0.2, 0.28, K.gold)];
}

/** The Grounds: a marquee gate, a striped event tent, and a stage. Its lights are drawn apart (see STAGE_LIGHTS). */
export function grounds(): { solid: Box[]; glow: Box[] } {
  const bunting = [K.coral, K.yellow, K.teal, K.orange, K.pink];
  return {
    solid: [
      // the marquee: two striped towers with pennants, a sign board between them and a way through under it
      ...[-3.3, 2.1].flatMap((x) => [
        ...Array.from({ length: 6 }, (_, i) => b(x, i, -3.6, 1.2, 1, 1.2, i % 2 ? K.cream : K.red)),
        b(x - 0.15, 6, -3.75, 1.5, 0.3, 1.5, K.gold),
        b(x + 0.45, 6.3, -3.15, 0.3, 1.5, 0.3, K.woodD),
        b(x + 0.75, 7.15, -3.1, 0.9, 0.55, 0.12, x < 0 ? K.teal : K.yellow),
      ]),
      b(-2.1, 3.9, -3.3, 4.2, 1.9, 0.6, K.navyD),
      b(-2.25, 5.8, -3.45, 4.5, 0.25, 0.9, K.gold),
      b(-2.25, 3.7, -3.45, 4.5, 0.2, 0.9, K.gold),
      // striped tent
      ...Array.from({ length: 7 }, (_, i) => b(-13 + i, 0, -3.5, 1, 3, 7, i % 2 ? K.coral : K.cream)),
      ...[0, 1, 2, 3].map((k) => b(-13.5 + k, 3 + k, -4 + k, 8 - 2 * k, 1, 8 - 2 * k, k % 2 ? K.cream : K.orange)),
      b(-9.65, 7, -0.15, 0.3, 2, 0.3, K.woodD),
      b(-9.35, 8.2, -0.1, 1.2, 0.7, 0.15, K.teal),
      b(-10.2, 0, 3.5, 1.4, 1.85, 0.15, K.navyD),
      b(-10.95, 1.95, 3.5, 2.9, 0.8, 0.12, K.navyD),
      // stage
      b(6, 0, -4, 8, 1, 5, K.wood),
      b(6, 1, -4, 8, 0.15, 5, K.woodD),
      b(6.2, 1, -3.8, 0.4, 5, 0.4, K.stoneD),
      b(13.4, 1, -3.8, 0.4, 5, 0.4, K.stoneD),
      b(6.2, 5.8, -3.8, 7.6, 0.4, 0.4, K.stoneD),
      b(6.8, 1.15, -3.2, 1.3, 2.4, 1.2, K.black),
      b(11.9, 1.15, -3.2, 1.3, 2.4, 1.2, K.black),
      b(9.6, 1.15, -1.2, 0.2, 1.8, 0.2, K.stoneL),
      // bunting on poles
      b(-5, 0, 3.5, 0.3, 4.5, 0.3, K.wood),
      b(5, 0, 3.5, 0.3, 4.5, 0.3, K.wood),
      ...Array.from({ length: 11 }, (_, i) => {
        const t = (i + 0.5) / 11;
        return b(-4.7 + t * 9.4, 4 - Math.sin(t * Math.PI) * 0.9, 3.55, 0.45, 0.5, 0.12, bunting[i % bunting.length]);
      }),
      // a crate to sit on
      b(3.4, 0, 1.4, 1.2, 1.1, 1.2, K.wood),
      b(3.35, 1.1, 1.35, 1.3, 0.12, 1.3, K.woodD),
    ],
    glow: [
      ...place(pixelText("LEAD", 0.16, K.yellow), [0, 4.45, -2.68]),
      // bulbs along the top of the sign
      ...Array.from({ length: 8 }, (_, i) => b(-2.07 + i * 0.56, 6.07, -2.62, 0.22, 0.22, 0.12, i % 2 ? K.fire : K.white)),
      ...place(pixelText("OPEN", 0.12, K.yellow), [-9.5, 2.05, 3.62]),
      b(7.1, 2.2, -2, 0.7, 0.7, 0.06, K.stoneD),
      b(12.2, 2.2, -2, 0.7, 0.7, 0.06, K.stoneD),
    ],
  };
}

/** Where the mailbox flag is hinged, measured from the camp's own origin. */
export const MAIL_FLAG_AT: [number, number, number] = [-3.75, 1.7, 3.4];

/** The mailbox's flag, standing upright on its hinge. It is its own piece so that it can swing. */
export function mailFlag(): Box[] {
  return [b(0, 0, 0, 0.12, 0.7, 0.3, K.gold)];
}

/** The middle of the signpost's pole, in the camp's own units. */
export const SIGNPOST_AT: [number, number] = [4.55, -0.35];

/** One arm of the signpost, pointing along +x from the pole. It is its own piece so that it can swing out. */
export function signArm(colour: string): Box[] {
  return [b(0.1, -0.25, -0.1, 1.6, 0.5, 0.2, colour), b(1.7, -0.12, -0.1, 0.22, 0.24, 0.2, colour)];
}

/** Where the tent's door flap is hinged: its left edge, in the camp's own units. */
export const TENT_FLAP_AT: [number, number, number] = [-4, 0, -0.2];

/** The tent's door flap, hanging from its hinge edge. It is its own piece so that it can open. */
export function tentFlap(): Box[] {
  return [b(0, 0, 0, 1, 1.6, 0.1, K.navyD)];
}

/** One certificate's object for the trophy shelves, centred on the origin, in its shelf's colour. */
export function trophy(shape: "scroll" | "medal" | "badge" | "frame", tint: string): Box[] {
  if (shape === "scroll") {
    return [
      b(-0.3, -0.1, -0.1, 0.6, 0.2, 0.2, "#f3ead2"),
      b(-0.34, -0.12, -0.12, 0.06, 0.24, 0.24, K.creamD),
      b(0.28, -0.12, -0.12, 0.06, 0.24, 0.24, K.creamD),
      b(-0.05, -0.13, -0.13, 0.1, 0.26, 0.26, tint),
      b(-0.04, -0.3, 0.06, 0.08, 0.18, 0.04, tint),
    ];
  }
  if (shape === "medal") {
    return [
      b(-0.16, 0.05, -0.02, 0.12, 0.34, 0.04, tint),
      b(0.04, 0.05, -0.02, 0.12, 0.34, 0.04, tint),
      b(-0.18, -0.3, -0.04, 0.36, 0.36, 0.08, K.gold),
      b(-0.11, -0.23, 0.02, 0.22, 0.22, 0.04, K.yellow),
    ];
  }
  if (shape === "badge") {
    return [
      b(-0.18, 0.08, -0.02, 0.06, 0.3, 0.04, tint),
      b(0.12, 0.08, -0.02, 0.06, 0.3, 0.04, tint),
      b(-0.2, -0.32, -0.03, 0.4, 0.42, 0.06, K.white),
      b(-0.2, -0.02, 0.01, 0.4, 0.1, 0.04, tint),
      b(-0.12, -0.2, 0.01, 0.24, 0.05, 0.04, K.stone),
    ];
  }
  return [
    b(-0.27, -0.22, -0.04, 0.54, 0.44, 0.06, K.woodD),
    b(-0.22, -0.17, 0, 0.44, 0.34, 0.04, "#fbf7ee"),
    b(-0.14, 0.04, 0.03, 0.28, 0.04, 0.02, K.stone),
    b(0.08, -0.13, 0.03, 0.09, 0.09, 0.02, tint),
  ];
}

/** A medal's metal, by its colour: the face, a darker rim, and a bright glint. */
const METALS = {
  gold: ["#f2c14e", "#b8862b", "#fff0b0"],
  silver: ["#d9dde3", "#8f97a3", "#ffffff"],
  bronze: ["#d08a4f", "#8c5a2e", "#f5c79a"],
} as const;

/**
 * A medal hanging from its ribbon: the ribbon's top at the origin, the medal below it. A striped
 * ribbon narrowing to a clasp, and a stepped round medal with a rim and a star in the middle.
 */
export function medal(colour: keyof typeof METALS): Box[] {
  const [face, rim, glint] = METALS[colour];
  const out: Box[] = [];
  // the ribbon: two stripes of colour, stepping in towards the clasp
  for (let i = 0; i < 5; i++) {
    const y = -0.08 * (i + 1);
    const half = 0.17 - i * 0.022;
    out.push(b(-half, y, -0.02, half - 0.02, 0.08, 0.03, i % 2 ? K.blue : K.coral));
    out.push(b(0.02, y, -0.02, half - 0.02, 0.08, 0.03, i % 2 ? K.coral : K.blue));
    out.push(b(-0.02, y, -0.015, 0.04, 0.08, 0.03, K.cream));
  }
  // the clasp
  out.push(b(-0.07, -0.47, -0.03, 0.14, 0.06, 0.05, rim));
  // the medal: a stepped disc, its rim, then its face, and a star
  const cy = -0.72;
  const rows = [0.1, 0.17, 0.2, 0.2, 0.2, 0.17, 0.1];
  rows.forEach((half, r) => out.push(b(-half, cy + (r - 3.5) * 0.06, -0.03, half * 2, 0.06, 0.05, rim)));
  rows.slice(1, -1).forEach((half, r) => out.push(b(-(half - 0.04), cy + (r - 2.5) * 0.06, 0.0, (half - 0.04) * 2, 0.06, 0.04, face)));
  out.push(b(-0.03, cy - 0.1, 0.03, 0.06, 0.2, 0.02, glint), b(-0.1, cy - 0.01, 0.03, 0.2, 0.06, 0.02, glint));
  return out;
}

/** A paper plane, nose along +z, centred on the origin. */
export function paperPlane(): Box[] {
  return [
    b(-0.09, -0.12, -0.6, 0.18, 0.22, 1.5, K.navy),
    b(-0.75, 0.1, -0.6, 1.5, 0.08, 0.8, K.white),
    b(-0.45, 0.1, 0.2, 0.9, 0.08, 0.4, K.white),
    b(-0.18, 0.1, 0.6, 0.36, 0.08, 0.3, K.white),
  ];
}

/** The lookout camp: a small tent, a log bench, a signpost and a mailbox. Its flag is `mailFlag`. */
export function camp(): Box[] {
  // No flagpole: it used to cut across the view of the valley.
  return [
    // tent
    ...[0, 1, 2].map((k) => b(-5.2 + k * 0.5, k, -3.2, 3.4 - k, 1, 3, k % 2 ? K.creamD : K.orange)),
    // the dark of the doorway (its flap is `tentFlap`)
    b(-4, 0, -0.26, 1, 1.6, 0.06, K.black),
    // log bench
    b(-4.2, 0, 1.6, 0.5, 0.5, 0.6, K.woodD),
    b(-2.3, 0, 1.6, 0.5, 0.5, 0.6, K.woodD),
    b(-4.4, 0.5, 1.5, 2.8, 0.4, 0.8, K.wood),
    // signpost
    // signpost; its arms are `signArm`
    b(4.4, 0, -0.5, 0.3, 3.4, 0.3, K.woodD),
    // mailbox
    b(-4.4, 0, 3.4, 0.3, 1.4, 0.3, K.wood),
    b(-4.75, 1.4, 3.1, 1, 0.8, 0.9, K.red),
    // a pale stone slab for the character to stand on
    b(-0.2, 0, 2.8, 2.8, 0.2, 2.8, "#d9d2c0"),
    // fire ring
    b(-0.9, 0, 0.6, 1.8, 0.3, 0.4, K.stoneD),
    b(-0.9, 0, 2, 1.8, 0.3, 0.4, K.stoneD),
    b(-0.9, 0, 1, 0.4, 0.3, 1, K.stoneD),
    b(0.5, 0, 1, 0.4, 0.3, 1, K.stoneD),
  ];
}

export function well(): Box[] {
  return [
    b(-1.5, 0, -1.5, 3, 1, 0.7, K.stone),
    b(-1.5, 0, 0.8, 3, 1, 0.7, K.stone),
    b(-1.5, 0, -0.8, 0.7, 1, 1.6, K.stoneD),
    b(0.8, 0, -0.8, 0.7, 1, 1.6, K.stoneD),
    b(-0.8, 0.3, -0.8, 1.6, 0.3, 1.6, K.blue),
    b(-1.4, 1, -0.15, 0.3, 2.2, 0.3, K.woodD),
    b(1.1, 1, -0.15, 0.3, 2.2, 0.3, K.woodD),
    b(-1.9, 3.2, -1.2, 3.8, 0.4, 2.4, K.coral),
    b(-1.5, 3.6, -0.7, 3, 0.4, 1.4, K.coralD),
  ];
}

export function farm(): Box[] {
  const out: Box[] = [b(-4, 0, -3.5, 8, 0.25, 7, K.soil)];
  for (let row = 0; row < 5; row++) {
    for (let i = 0; i < 9; i++) {
      const ripe = (row + i) % 3 === 0;
      out.push(b(-3.6 + i * 0.82, 0.25, -3 + row * 1.35, 0.4, ripe ? 0.9 : 0.6, 0.4, ripe ? K.gold : K.crop));
    }
  }
  // fence
  for (let i = 0; i <= 8; i += 2) out.push(b(-4.3 + i * 1.03, 0, 3.7, 0.25, 1.1, 0.25, K.wood));
  out.push(b(-4.3, 0.65, 3.75, 8.5, 0.18, 0.15, K.wood));
  // scarecrow
  out.push(b(3.1, 0.25, -0.1, 0.2, 2, 0.2, K.woodD), b(2.4, 1.5, -0.1, 1.6, 0.2, 0.2, K.woodD), b(2.85, 2.2, -0.3, 0.7, 0.7, 0.6, K.gold), b(2.7, 2.9, -0.4, 1, 0.2, 0.8, K.woodD));
  return out;
}

export function windmillTower(): Box[] {
  return [
    b(-2, 0, -2, 4, 3, 4, K.cream),
    b(-1.5, 3, -1.5, 3, 3, 3, K.creamD),
    b(-1, 6, -1, 2, 2, 2, K.cream),
    b(-1.5, 8, -1.5, 3, 1, 3, K.coral),
    b(-1, 9, -1, 2, 0.7, 2, K.coralD),
    b(-0.5, 0, 2, 1, 2, 0.15, K.timber),
    b(-0.4, 4, 1.5, 0.8, 0.8, 0.12, K.glass),
    b(-0.3, 6.7, 1, 0.6, 0.6, 0.9, K.woodD),
  ];
}

/** Four sails, centred on the hub at the origin, facing +z. */
export function windmillSails(): Box[] {
  const out: Box[] = [b(-0.4, -0.4, 0, 0.8, 0.8, 0.5, K.woodD)];
  out.push(b(-0.15, 0.4, 0.15, 0.3, 5, 0.2, K.wood), b(0.15, 1.2, 0.15, 1.1, 4, 0.1, K.white));
  out.push(b(-0.15, -5.4, 0.15, 0.3, 5, 0.2, K.wood), b(-1.25, -5.2, 0.15, 1.1, 4, 0.1, K.white));
  out.push(b(0.4, -0.15, 0.15, 5, 0.3, 0.2, K.wood), b(1.2, -1.25, 0.15, 4, 1.1, 0.1, K.white));
  out.push(b(-5.4, -0.15, 0.15, 5, 0.3, 0.2, K.wood), b(-5.2, 0.15, 0.15, 4, 1.1, 0.1, K.white));
  return out;
}

/** A plank bridge running along z, centred on the origin. */
export function bridge(length: number): Box[] {
  const out: Box[] = [b(-1.6, 0, -length / 2, 3.2, 0.35, length, K.wood)];
  for (let z = -length / 2; z < length / 2; z += 1) out.push(b(-1.6, 0.35, z + 0.05, 3.2, 0.06, 0.1, K.woodD));
  for (const x of [-1.75, 1.45]) {
    for (let z = -length / 2; z <= length / 2 - 0.3; z += (length - 0.3) / 4) out.push(b(x, -1.4, z, 0.3, 2.9, 0.3, K.woodD));
    out.push(b(x + 0.05, 1.15, -length / 2, 0.2, 0.2, length, K.wood));
  }
  return out;
}

export function boat(): Box[] {
  return [
    b(-1.6, 0, -0.7, 3.2, 0.5, 1.4, K.wood),
    b(-2.1, 0.2, -0.45, 0.5, 0.4, 0.9, K.woodD),
    b(1.6, 0.2, -0.45, 0.5, 0.4, 0.9, K.woodD),
    b(-1.6, 0.5, -0.8, 3.2, 0.25, 0.2, K.woodD),
    b(-1.6, 0.5, 0.6, 3.2, 0.25, 0.2, K.woodD),
    b(-0.1, 0.5, -0.1, 0.2, 2.6, 0.2, K.woodD),
    b(0.1, 1.2, -0.05, 1.3, 1.8, 0.1, K.white),
    b(0.1, 1.2, -0.05, 1.3, 0.45, 0.12, K.coral),
  ];
}

/** A hot-air balloon, basket at the origin. */
export function balloon(): Box[] {
  const stripes = [K.coral, K.cream, K.coral, K.cream, K.coral];
  const widths = [2, 4, 5, 4, 2.4];
  const out: Box[] = [b(-0.7, 0, -0.7, 1.4, 1, 1.4, K.wood), b(-0.75, 0.9, -0.75, 1.5, 0.15, 1.5, K.woodD)];
  for (const x of [-0.65, 0.55]) for (const z of [-0.65, 0.55]) out.push(b(x, 1, z, 0.1, 1.6, 0.1, K.woodD));
  widths.forEach((w, i) => out.push(b(-w / 2, 2.6 + i * 1.3, -w / 2, w, 1.3, w, stripes[i])));
  return out;
}

export function cloud(variant: number): Box[] {
  const long = 6 + (variant % 3) * 2;
  return [
    b(-long / 2, 0, -1.5, long, 1, 3, K.white),
    b(-long / 2 + 1, 1, -1, long - 3, 1, 2, K.white),
    b(-long / 2 + 1.5, -0.6, -1, long - 2, 0.6, 2, "#e4eef2"),
    b(long / 2 - 1, 0.2, -0.8, 2, 0.8, 1.8, K.white),
  ];
}

/** A torch on a post. `flame` is the part that is lit at night. */
export function torch(): { solid: Box[]; flame: Box[] } {
  return {
    solid: [
      b(-0.12, 0, -0.12, 0.24, 1.7, 0.24, K.woodD),
      b(-0.22, 1.7, -0.22, 0.44, 0.18, 0.44, K.black),
      b(-0.18, 1.88, -0.18, 0.36, 0.12, 0.36, K.timber),
    ],
    flame: [b(-0.16, 2.0, -0.16, 0.32, 0.38, 0.32, K.fire), b(-0.08, 2.38, -0.08, 0.16, 0.18, 0.16, K.yellow)],
  };
}

/** A small lantern to stand on a rail. `flame` is the part that is lit at night. */
export function lantern(): { solid: Box[]; flame: Box[] } {
  return {
    solid: [b(-0.2, 0, -0.2, 0.4, 0.08, 0.4, K.navyD), b(-0.22, 0.46, -0.22, 0.44, 0.08, 0.44, K.navyD), b(-0.06, 0.54, -0.06, 0.12, 0.12, 0.12, K.navyD)],
    flame: [b(-0.15, 0.08, -0.15, 0.3, 0.38, 0.3, K.fire)],
  };
}

/** A free-standing easel with a small pixel painting. One per design project, later. */
export function easel(colours: [string, string, string]): Box[] {
  return [
    b(-0.85, 0, 0.1, 0.14, 2.3, 0.14, K.wood),
    b(0.7, 0, 0.1, 0.14, 2.3, 0.14, K.wood),
    b(-0.07, 0, -0.5, 0.14, 2.1, 0.14, K.wood),
    b(-0.95, 0.85, 0.24, 1.9, 1.45, 0.12, K.white),
    b(-0.75, 1.05, 0.36, 0.7, 0.55, 0.05, colours[0]),
    b(-0.05, 1.05, 0.36, 0.85, 0.35, 0.05, colours[1]),
    b(0.1, 1.55, 0.36, 0.55, 0.55, 0.05, colours[2]),
    b(-0.7, 1.7, 0.36, 0.5, 0.4, 0.05, colours[1]),
  ];
}

/** A terminal on a stone plinth. One per code project, later. */
export function terminal(accent: string): { solid: Box[]; glow: Box[] } {
  return {
    solid: [
      b(-0.7, 0, -0.5, 1.4, 0.7, 1, K.stoneD),
      b(-0.8, 0.7, -0.55, 1.6, 0.12, 1.1, K.stoneL),
      b(-0.15, 0.82, -0.2, 0.3, 0.35, 0.3, K.navyD),
      b(-0.75, 1.15, -0.15, 1.5, 1.05, 0.2, K.black),
    ],
    glow: [
      b(-0.6, 1.9, 0.05, 0.8, 0.1, 0.04, accent),
      b(-0.45, 1.7, 0.05, 0.95, 0.1, 0.04, K.glass),
      b(-0.45, 1.5, 0.05, 0.6, 0.1, 0.04, K.crop),
      b(-0.6, 1.3, 0.05, 0.4, 0.1, 0.04, accent),
    ],
  };
}

/** An event cart, packed up: wheels, a counter with crates on it, and a striped awning. One per event. */
export function cart(colour: string, awning: string): { solid: Box[]; glow: Box[] } {
  return {
    solid: [
      b(-0.85, 0, -0.3, 0.2, 0.6, 0.6, K.black),
      b(0.65, 0, -0.3, 0.2, 0.6, 0.6, K.black),
      b(-0.7, 0.3, -0.45, 1.4, 0.8, 0.9, colour),
      b(-0.8, 1.1, -0.55, 1.6, 0.12, 1.1, K.wood),
      b(0.8, 0.9, -0.1, 0.5, 0.1, 0.1, K.woodD),
      b(-0.72, 1.22, -0.47, 0.1, 1.1, 0.1, K.woodD),
      b(0.62, 1.22, -0.47, 0.1, 1.1, 0.1, K.woodD),
      ...Array.from({ length: 5 }, (_, i) => b(-0.85 + i * 0.34, 2.3, -0.6, 0.34, 0.16, 1.2, i % 2 ? K.white : awning)),
      // crates on the counter: the event, not yet unpacked
      b(-0.5, 1.22, -0.3, 0.5, 0.4, 0.5, K.woodD),
      b(0.05, 1.22, -0.2, 0.4, 0.3, 0.4, K.wood),
    ],
    glow: [b(-0.35, 0.5, 0.45, 0.7, 0.4, 0.04, awning)],
  };
}

/** A stall that pops up beside an event's cart: a table of things under a small awning. */
export function stall(colours: [string, string, string]): Box[] {
  const [a, c, d] = colours;
  return [
    b(-0.65, 0, -0.35, 0.12, 0.75, 0.12, K.woodD),
    b(0.53, 0, -0.35, 0.12, 0.75, 0.12, K.woodD),
    b(-0.75, 0.75, -0.45, 1.5, 0.12, 0.9, K.wood),
    b(-0.5, 0.87, -0.2, 0.3, 0.3, 0.3, a),
    b(-0.05, 0.87, -0.25, 0.25, 0.45, 0.25, c),
    b(0.3, 0.87, -0.15, 0.3, 0.2, 0.3, d),
    b(-0.7, 0.87, -0.42, 0.08, 1.05, 0.08, K.woodD),
    b(0.62, 0.87, -0.42, 0.08, 1.05, 0.08, K.woodD),
    ...Array.from({ length: 4 }, (_, i) => b(-0.8 + i * 0.4, 1.92, -0.5, 0.4, 0.14, 0.95, i % 2 ? K.white : c)),
  ];
}
