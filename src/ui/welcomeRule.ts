/**
 * Browsers will not play sound until the visitor clicks or presses a key. So before the opening
 * plays, a small card asks them in; that click turns the sound on, and the blocks land with sound.
 * It is skipped for anyone who chose to go without sound before, and when the opening does not play.
 */
export const shouldGreet = (introWillPlay: boolean, soundStored: string | null) => introWillPlay && soundStored !== "off";

/** The tip pointing out Night and Sound shows once, for this long, after the opening. */
export const TIPS_KEY = "tips-seen";
export const TIP_MS = 7000;

/** The line under the theme switch, so the visitor knows why it is day or night. */
export function themeLine(current: "day" | "night", deviceDark: boolean): string {
  const device = deviceDark ? "night" : "day";
  if (current === device) return `It's ${current} here, to match your device's ${deviceDark ? "dark" : "light"} mode.`;
  return `It's ${current} here.`;
}
