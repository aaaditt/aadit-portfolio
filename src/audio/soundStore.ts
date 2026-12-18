"use client";

import { useSyncExternalStore } from "react";
import { engine, sfx } from "./engine";

let on = false;
let ready = false;
/** True for a moment after the first tap started the music, so that same tap on Sound does not stop it again. */
let justWoke = false;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

/**
 * Every visit arrives with sound on. Browsers will not play audio before the visitor's first
 * click, tap or key press, so the music starts then. Muting lasts until the page is closed.
 */
function prepare() {
  if (ready || typeof window === "undefined") return;
  ready = true;
  on = true;
  {
    const wake = () => {
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", wake);
      if (!on) return;
      engine.start();
      justWoke = true;
      window.setTimeout(() => (justWoke = false), 500);
    };
    window.addEventListener("pointerdown", wake);
    window.addEventListener("keydown", wake);
  }
  document.addEventListener("visibilitychange", () => engine.pause(document.hidden));
}

export const soundSetting = {
  get() {
    prepare();
    return on;
  },
  set(next: boolean) {
    prepare();
    on = next;
    if (next) {
      engine.start();
      // A little chime to say it worked.
      window.setTimeout(() => sfx.chime(), 120);
    } else engine.stop();
    notify();
  },
  toggle() {
    // The visitor's very first tap was on Sound: it has just started the music, which is what they wanted.
    if (justWoke && on) {
      justWoke = false;
      return;
    }
    soundSetting.set(!soundSetting.get());
  },
};

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useSound(): boolean {
  return useSyncExternalStore(subscribe, soundSetting.get, () => false);
}
