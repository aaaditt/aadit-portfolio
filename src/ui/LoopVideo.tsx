"use client";

import { useSyncExternalStore } from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";
function subscribe(listener: () => void) {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

/**
 * A project's video in place of its picture: silent and looping, like a moving screenshot. For
 * anyone who asks for less motion it waits on its poster until they press play.
 * `controls` adds the player's own buttons, so sound can be turned on; leave it off inside a link.
 */
export function LoopVideo({ src, poster, label, controls = false }: { src: string; poster?: string; label: string; controls?: boolean }) {
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(REDUCED).matches, () => true);
  return (
    <video
      key={reduced ? "still" : "moving"}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      autoPlay={!reduced}
      controls={controls || reduced}
      preload="metadata"
    />
  );
}
