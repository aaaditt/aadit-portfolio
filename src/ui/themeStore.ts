"use client";

import { useSyncExternalStore } from "react";
import type { Theme } from "./themeRule";

export type { Theme };

const listeners = new Set<() => void>();

/** The theme on the page now. Every visit starts in day; switching lasts until the page is closed. */
function read(): Theme {
  return document.documentElement.dataset.theme === "night" ? "night" : "day";
}

export const theme = {
  get: read,
  set(next: Theme) {
    document.documentElement.dataset.theme = next;
    listeners.forEach((listener) => listener());
  },
  toggle() {
    theme.set(read() === "night" ? "day" : "night");
  },
};

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => "day" as const);
}
