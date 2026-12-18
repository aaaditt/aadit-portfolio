"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { sfx } from "@/audio/engine";
import { CONTACTS, contactHref } from "@/content/about";
import { sectionForPath } from "@/content/sections";
import { tourStops } from "@/content/tour";
import { tour, useTour } from "./tourStore";
import styles from "./Tour.module.css";

/**
 * The guided tour's panel: which stop this is, what to look at, and Back / Next. Each step moves
 * the page, so the camera flies there as if the visitor had picked it. Escape ends the tour.
 * On a wide screen it sits high on the side the page's card leaves free, clear of the character;
 * on a phone it is a compact strip at the top. Keyboard focus stays on the buttons; the new stop
 * is announced instead.
 */
export function Tour() {
  const index = useTour();
  const router = useRouter();
  const pathname = usePathname();
  const stops = useMemo(() => tourStops(), []);

  // Go where the current stop is, whenever the stop changes.
  useEffect(() => {
    if (index === null) return;
    const href = stops[index].href;
    if (pathname !== href) router.push(href);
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
  // Wall pages fill the right with their card, so the panel goes left; About's card is on the left, so it goes right.
  const side = sectionForPath(pathname).layout === "wall" ? "left" : "right";
  const email = CONTACTS.find((c) => c.id === "email" && c.value);
  const step = (to: number) => {
    sfx.click();
    tour.go(to);
  };

  return (
    <section className={styles.panel} data-side={side} aria-label="Guided tour">
      <p className={styles.tab} aria-hidden="true">
        Aadit · tour
      </p>
      <div aria-live="polite">
        <h2 className={styles.title}>{stop.title}</h2>
        <p className={styles.text}>{stop.text}</p>
      </div>
      <div className={styles.actions}>
        {index > 0 && (
          <button type="button" className={styles.back} onClick={() => step(index - 1)}>
            <span aria-hidden="true">◀</span> Back
          </button>
        )}
        {last ? (
          <>
            {email && (
              <a className={styles.next} href={contactHref(email)} onClick={() => tour.end()}>
                Email me
              </a>
            )}
            <Link className={styles.back} href="/work" onClick={() => tour.end()}>
              Portfolio summary
            </Link>
          </>
        ) : (
          <button type="button" className={styles.next} onClick={() => step(index + 1)}>
            Next <span aria-hidden="true">▶</span>
          </button>
        )}
      </div>
      <button type="button" className={styles.close} onClick={() => tour.end()} aria-label="End the tour">
        ✕
      </button>
      {/* How far along: one pixel square per stop, filled up to this one. */}
      <p className={styles.pips}>
        <span className={styles.sr}>
          Stop {index + 1} of {stops.length}
        </span>
        {stops.map((s, i) => (
          <span key={s.href} className={styles.pip} data-on={i <= index} aria-hidden="true" />
        ))}
      </p>
    </section>
  );
}
