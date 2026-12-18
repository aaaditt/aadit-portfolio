"use client";

import { sfx } from "@/audio/engine";
import { tour, useTour } from "./tourStore";

/** Starts the guided tour from wherever it is placed. */
export function TourButton({ className, children }: { className?: string; children: React.ReactNode }) {
  const running = useTour() !== null;
  return (
    <button
      type="button"
      className={className}
      disabled={running}
      aria-label={running ? "The tour is running" : undefined}
      onClick={() => {
        sfx.click();
        tour.start();
      }}
    >
      {children}
    </button>
  );
}
