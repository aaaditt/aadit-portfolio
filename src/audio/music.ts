import { hash } from "../world/voxel/box";

/**
 * One note: when it starts and how long it lasts (in beats from the start of its bar), its pitch
 * and its voice. Drums ("kick", "snare", "hat") ignore the pitch.
 */
export type Note = { at: number; length: number; midi: number; voice: "lead" | "bell" | "bass" | "pluck" | "kick" | "snare" | "hat" };
export type Mood = "day" | "night";

export const BEATS_PER_BAR = 4;
/** The tune repeats after this many bars. */
export const LOOP_BARS = 8;
/** Beats per minute: bright and bouncy by day, a relaxed groove at night. */
export const TEMPO: Record<Mood, number> = { day: 116, night: 96 };

/** A note's frequency in hertz. */
export const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

// Chords as their three notes, all in C major.
const C = [60, 64, 67];
const Am = [57, 60, 64];
const F = [53, 57, 60];
const G = [55, 59, 62];
const Em = [52, 55, 59];

/** Day is the sunniest progression there is (I, V, vi, IV); night leans on the minor chords, still moving. */
const PROGRESSION: Record<Mood, number[][]> = {
  day: [C, G, Am, F, C, G, F, G],
  night: [Am, F, C, G, Am, Em, F, G],
};

/** The notes a tune may use: the friendly five-note scale, C D E G A. */
const PENTATONIC = [0, 2, 4, 7, 9];

/** A pentatonic note near `around` that, on a strong beat, also belongs to the chord. */
function pick(seed: number, chord: number[], around: number, strong: boolean) {
  const choices: number[] = [];
  for (let midi = around - 5; midi <= around + 5; midi++) {
    const pc = ((midi % 12) + 12) % 12;
    if (!PENTATONIC.includes(pc)) continue;
    if (strong && !chord.some((c) => c % 12 === pc)) continue;
    choices.push(midi);
  }
  return choices[Math.floor(hash(seed, 3, 81) * choices.length)] ?? around;
}

/** Day's tune rhythm, in beats: a hook with a skip in it, two shapes taking turns. */
const HOOKS = [
  [0, 0.5, 1.5, 2, 3],
  [0, 1, 1.5, 2.5, 3, 3.5],
];

/** The notes of one bar of the tune. The same bar number always gives the same notes. */
export function bar(index: number, mood: Mood): Note[] {
  const n = ((index % LOOP_BARS) + LOOP_BARS) % LOOP_BARS;
  const chord = PROGRESSION[mood][n];
  const root = chord[0];
  const notes: Note[] = [];
  const drum = (voice: "kick" | "snare" | "hat", at: number) => notes.push({ at, length: 0.25, midi: 60, voice });

  if (mood === "day") {
    // The beat: kick on one and three (and a push before three every other bar), a light clap on
    // two and four, hats on every off-beat.
    [0, 2].forEach((at) => drum("kick", at));
    if (n % 2 === 1) drum("kick", 1.5);
    [1, 3].forEach((at) => drum("snare", at));
    [0.5, 1.5, 2.5, 3.5].forEach((at) => drum("hat", at));
    // A bouncing bass: the root, jumping up the octave on the off-beats.
    for (let beat = 0; beat < 4; beat += 0.5) notes.push({ at: beat, length: 0.5, midi: beat % 1 === 0 ? root - 12 : root, voice: "bass" });
    // The chord as a quick rolling arpeggio, up and back down, in eighth notes.
    const roll = [chord[0], chord[1], chord[2], chord[0] + 12, chord[2], chord[1], chord[2], chord[0] + 12];
    roll.forEach((midi, i) => notes.push({ at: i * 0.5, length: 0.5, midi: midi + 12, voice: "pluck" }));
    // The hook, up high where it sings.
    let last = 79;
    const rhythm = HOOKS[n % 2];
    rhythm.forEach((at, i) => {
      const next = rhythm[i + 1] ?? 4;
      const midi = pick(n * 31 + i, chord, last, at % 1 === 0);
      notes.push({ at, length: next - at, midi, voice: "lead" });
      last = midi;
    });
  } else {
    // A softer groove: kick on one and three, hats on the off-beats, no clap.
    [0, 2].forEach((at) => drum("kick", at));
    [0.5, 1.5, 2.5, 3.5].forEach((at) => drum("hat", at));
    notes.push({ at: 0, length: 1.5, midi: root - 12, voice: "bass" }, { at: 1.5, length: 0.5, midi: root - 12, voice: "bass" }, { at: 2, length: 2, midi: chord[2] - 12, voice: "bass" });
    // The chord rolled once a beat, up.
    [chord[0], chord[1], chord[2], chord[1]].forEach((midi, beat) => notes.push({ at: beat, length: 1, midi, voice: "pluck" }));
    // A few bell notes over it.
    let last = 69;
    for (let beat = 0; beat < 4; beat++) {
      if (hash(n, beat, 84) > 0.45) continue;
      const midi = pick(n * 17 + beat + 500, chord, last, beat === 0);
      notes.push({ at: beat, length: 1, midi, voice: "bell" });
      last = midi;
    }
  }
  return notes;
}
