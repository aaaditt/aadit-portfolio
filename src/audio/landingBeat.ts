/**
 * The rhythm of the land landing in the opening: blocks come down in rings spreading out from the
 * village, one ring every RING seconds of the rise clock (see landedAt in Voxels.tsx), and each
 * ring gets its own knock. Plain arithmetic, so it can be tested.
 */

/** When the first ring lands, and how far apart the rings land, in seconds on the rise clock. */
export const FIRST = 0.9;
export const RING = 0.035;
/** After this the land is down and the knocking stops. */
export const LAST = 3.4;
/** Every this many rings, a heavier knock, so the clatter has a pulse. */
export const ACCENT_EVERY = 6;

/**
 * The ring to knock for, moving the rise clock from `before` to `now`, or null for none: at most
 * one a frame, so a slow frame does not pile up a burst of sounds, always the latest ring reached.
 */
export function landingBeat(before: number, now: number): { ring: number; accent: boolean } | null {
  if (now < FIRST || now > LAST || now <= before) return null;
  const ring = Math.floor((now - FIRST) / RING);
  const was = before < FIRST ? -1 : Math.floor((before - FIRST) / RING);
  if (ring === was) return null;
  return { ring, accent: ring % ACCENT_EVERY === 0 };
}
