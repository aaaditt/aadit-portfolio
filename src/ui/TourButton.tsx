"use client";

import { sfx } from "@/audio/engine";
import { tour } from "./tourStore";

/** Starts the guided tour from wherever it is placed. */
export function TourButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        sfx.click();
        tour.start();
      }}
    >
      {children}
    </button>
  );
}
