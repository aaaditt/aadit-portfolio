/** Day is the light theme, night the dark one. The world and the page change together. */
export type Theme = "day" | "night";

/**
 * Every visit arrives in day; the tip after the opening invites the visitor to see the town at
 * night. The page's own <html data-theme="day"> sets it, so nothing has to run before first paint.
 */
export const ARRIVAL_THEME: Theme = "day";
