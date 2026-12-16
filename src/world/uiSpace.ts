/**
 * How much of the screen the page's own pieces cover, in CSS pixels, so the camera can keep the
 * action in what is left. Written by the card and the dialogue box as they change size; read by
 * the camera every frame, so it is a plain object, not React state.
 */
export const uiSpace = {
  /** The phone sheet's height, from its top to the screen's bottom edge (bar included). 0 on a wide screen. */
  sheet: 0,
  /** The dialogue box's height plus its gap, while it is up. */
  dialogue: 0,
  /** Whether the desktop card is folded down to a strip (inside the tent). */
  folded: false,
};

/** The phone sheet's resting heights: a strip with the questions, half the screen, or nearly all of it. */
export type SheetHeight = "peek" | "half" | "full";

const listeners = new Set<(to: SheetHeight) => void>();

/** Asks the phone sheet to settle at a height: picking a question drops it to a strip, to show the answer acted out. */
export const sheetTo = (to: SheetHeight) => listeners.forEach((listener) => listener(to));

export function onSheetTo(listener: (to: SheetHeight) => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/**
 * Where a drag on the sheet's handle should leave it: a quick flick goes one step in its direction,
 * a slow drag goes to whichever height is nearest where it was let go. `velocity` is in pixels per
 * millisecond, positive downwards; `heights` are the three heights in pixels.
 */
export function settle(from: SheetHeight, height: number, velocity: number, heights: Record<SheetHeight, number>): SheetHeight {
  const order: SheetHeight[] = ["peek", "half", "full"];
  const at = order.indexOf(from);
  if (velocity < -0.5) return order[Math.min(2, at + 1)];
  if (velocity > 0.5) return order[Math.max(0, at - 1)];
  return order.reduce((best, h) => (Math.abs(heights[h] - height) < Math.abs(heights[best] - height) ? h : best), order[0]);
}
