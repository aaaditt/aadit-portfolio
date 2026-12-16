"use client";

import { useSyncExternalStore } from "react";
import { soundSetting } from "@/audio/soundStore";

/** Whether the welcome card is waiting for the visitor, and what to do once they go in. */
let asking = false;
let onEnter: (() => void) | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

export const welcome = {
  asking: () => asking,
  /** Hold the opening until the visitor goes in; `enter` then plays it. */
  ask(enter: () => void) {
    asking = true;
    onEnter = enter;
    notify();
  },
  /** Called from the visitor's click, which is what lets the browser play sound. */
  enter(withSound: boolean) {
    if (!asking) return;
    asking = false;
    soundSetting.set(withSound);
    const go = onEnter;
    onEnter = null;
    notify();
    go?.();
  },
};

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useWelcome(): boolean {
  return useSyncExternalStore(subscribe, welcome.asking, () => false);
}
