"use client";

import { useSyncExternalStore } from "react";

/** Where the guided tour is: the stop shown, or null when no tour is running. */
let stop: number | null = null;
const listeners = new Set<() => void>();

function set(next: number | null) {
  stop = next;
  listeners.forEach((listener) => listener());
}

export const tour = {
  get: () => stop,
  start: () => set(0),
  go: (index: number) => set(index),
  end: () => set(null),
};

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useTour(): number | null {
  return useSyncExternalStore(subscribe, tour.get, () => null);
}
