export const SOUND_KEY = "sound";

/** Sound is on unless the visitor turned it off. It still waits for their first click or key press. */
export const initialSound = (stored: string | null) => stored !== "off";
