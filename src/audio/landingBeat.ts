/**
 * The rhythm of the land landing in the opening. Blocks come down in rings spreading out from the
 * village, one ring every 0.035s of the rise clock (see landedAt in Voxels.tsx). A knock for every
 * ring was a rattle of nearly thirty a second, so the knocks keep their own steadier beat: about
 * thirteen a second, with a heavier one every fourth, like a march. Plain arithmetic, so it can be tested.
 */

/** When the first ring lands, and how far apart the knocks are, in seconds on the rise clock. */
export const FIRST = 0.9;
export const BEAT = 0.075;
/** After this the land is down and the knocking stops. */
export const LAST = 3.4;
/** Every this many knocks, a heavier one, so the clatter has a pulse. */
export const ACCENT_EVERY = 4;

/**
 * The knock to play, moving the rise clock from `before` to `now`, or null for none: at most
 * one a frame, so a slow frame does not pile up a burst of sounds, always the latest knock reached.
 */
export function landingBeat(before: number, now: number): { step: number; accent: boolean } | null {
  if (now < FIRST || now > LAST || now <= before) return null;
  const step = Math.floor((now - FIRST) / BEAT);
  const was = before < FIRST ? -1 : Math.floor((before - FIRST) / BEAT);
  if (step === was) return null;
  return { step, accent: step % ACCENT_EVERY === 0 };
}
