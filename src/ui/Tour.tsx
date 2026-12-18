"use client";

import { useEffect, useMemo, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { sfx } from "@/audio/engine";
import { sectionForPath } from "@/content/sections";
import { tourStops } from "@/content/tour";
import { tour, useTour } from "./tourStore";
import styles from "./Tour.module.css";

/**
 * The guided tour's panel: which stop this is, a line about it, and Back / Next. Each step moves
 * the page, so the camera flies there as if the visitor had picked it. Escape ends the tour.
 * On a wide screen it sits on the side the page's card leaves free; on a phone, at the top.
 */
export function Tour() {
  const index = useTour();
  const router = useRouter();
  const pathname = usePathname();
  const stops = useMemo(() => tourStops(), []);
  const heading = useRef<HTMLHeadingElement>(null);

  // Go where the current stop is, whenever the stop changes.
  useEffect(() => {
    if (index === null) return;
    const href = stops[index].href;
    if (pathname !== href) router.push(href);
    heading.current?.focus({ preventScroll: true });
    // Only a new stop should move the page, not the visitor wandering off on their own.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") tour.end();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);

  if (index === null) return null;
  const stop = stops[index];
  const last = index === stops.length - 1;
  // Wall pages fill the right with their card, so the panel goes left; home and About leave the right free.
  const side = sectionForPath(pathname).layout === "wall" ? "left" : "right";
  const step = (to: number) => {
    sfx.click();
    tour.go(to);
  };

  return (
    <section className={styles.panel} data-side={side} aria-label="Guided tour">
      <p className={styles.count}>
        Tour · {index + 1} of {stops.length}
      </p>
      <h2 ref={heading} tabIndex={-1} className={styles.title}>
        {stop.title}
      </h2>
      <p className={styles.text}>{stop.text}</p>
      <div className={styles.actions}>
        {index > 0 && (
          <button type="button" className={styles.back} onClick={() => step(index - 1)}>
            <span aria-hidden="true">◀</span> Back
          </button>
        )}
        {last ? (
          <button type="button" className={styles.next} onClick={() => tour.end()}>
            Finish
          </button>
        ) : (
          <button type="button" className={styles.next} onClick={() => step(index + 1)}>
            Next <span aria-hidden="true">▶</span>
          </button>
        )}
        {!last && (
          <button type="button" className={styles.end} onClick={() => tour.end()}>
            End tour
          </button>
        )}
      </div>
      <div className={styles.progress} aria-hidden="true">
        <span style={{ width: `${((index + 1) / stops.length) * 100}%` }} />
      </div>
    </section>
  );
}
