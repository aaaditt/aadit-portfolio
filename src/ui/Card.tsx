"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import styles from "@/app/[section]/page.module.css";
import { asked } from "@/world/pickStore";
import { onSheetTo, settle, uiSpace, type SheetHeight } from "@/world/uiSpace";

/** A drag shorter than this, in pixels, is a tap. */
const TAP = 8;
/** At or below this width the card is a sheet along the bottom (matches page.module.css). */
const PHONE = 560;

/** The sheet's three heights in pixels, as the CSS sets them (see page.module.css). */
function heightsNow(card: HTMLElement): Record<SheetHeight, number> {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const bottom = window.innerHeight - card.getBoundingClientRect().bottom;
  const room = window.innerHeight - bottom;
  return { peek: 7.5 * rem, half: window.innerHeight * 0.46, full: room - 1.6 * rem };
}

/**
 * The page's card over the world. On a wide screen it sits down the left side, or, when `wide`,
 * as a wide panel down the right (see Section.layout). On a phone it is a sheet along the bottom
 * that rests at one of three heights: a strip (the title and questions), half the screen, or
 * nearly all of it. Its handle is dragged (a flick goes a step) or tapped to move between them,
 * and it reports how much of the screen it covers so the camera can keep the action above it.
 */
export function Card({ children, wide = false, foldable = false }: { children: ReactNode; wide?: boolean; foldable?: boolean }) {
  const [height, setHeight] = useState<SheetHeight>("half");
  const card = useRef<HTMLElement>(null);
  // Inside the tent, a foldable card folds down to its title and questions, leaving the wall the screen.
  const ask = useSyncExternalStore(asked.subscribe, asked.get, () => "");
  const folded = foldable && ask === "earned";
  useEffect(() => {
    uiSpace.folded = folded;
    return () => void (uiSpace.folded = false);
  }, [folded]);
  const drag = useRef<{ startY: number; startH: number; lastY: number; lastT: number; v: number } | null>(null);

  // Others (picking a question) can ask the sheet to settle at a height.
  useEffect(() => onSheetTo(setHeight), []);

  // Keep the camera told how much of the screen the sheet covers, as it moves.
  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const report = () => {
      uiSpace.sheet = window.innerWidth <= PHONE ? Math.max(0, window.innerHeight - el.getBoundingClientRect().top) : 0;
      // The dialogue box sits just above it.
      document.documentElement.style.setProperty("--sheet-px", `${uiSpace.sheet}px`);
    };
    report();
    const observer = new ResizeObserver(report);
    observer.observe(el);
    window.addEventListener("resize", report);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", report);
      uiSpace.sheet = 0;
    };
  }, []);

  return (
    <main ref={card} className={`${styles.card} ${wide ? styles.wall : ""} reveal`} data-height={height} data-folded={folded}>
      <button
        type="button"
        className={styles.handle}
        aria-label={height === "peek" ? "Show more" : "Show less"}
        onPointerDown={(event) => {
          const el = card.current;
          if (!el) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { startY: event.clientY, startH: el.getBoundingClientRect().height, lastY: event.clientY, lastT: performance.now(), v: 0 };
        }}
        onPointerMove={(event) => {
          const d = drag.current;
          const el = card.current;
          if (!d || !el) return;
          const now = performance.now();
          d.v = (event.clientY - d.lastY) / Math.max(1, now - d.lastT);
          d.lastY = event.clientY;
          d.lastT = now;
          // Follow the finger, with a rubber band past either end.
          const h = heightsNow(el);
          let want = d.startH - (event.clientY - d.startY);
          if (want < h.peek) want = h.peek - Math.sqrt(h.peek - want) * 3;
          if (want > h.full) want = h.full + Math.sqrt(want - h.full) * 3;
          el.style.transition = "none";
          el.style.maxHeight = `${want}px`;
          el.style.height = `${want}px`;
        }}
        onPointerUp={(event) => {
          const d = drag.current;
          const el = card.current;
          drag.current = null;
          if (!d || !el) return;
          el.style.transition = "";
          el.style.maxHeight = "";
          el.style.height = "";
          if (Math.abs(event.clientY - d.startY) < TAP) {
            // A tap: up to half from the strip, otherwise back down to the strip.
            setHeight((was) => (was === "peek" ? "half" : "peek"));
            return;
          }
          const moved = d.startH - (event.clientY - d.startY);
          setHeight((was) => settle(was, moved, d.v, heightsNow(el)));
        }}
        onClick={(event) => {
          // From the keyboard (no pointer), Enter or Space steps between the strip and half.
          if (event.detail === 0) setHeight((was) => (was === "peek" ? "half" : "peek"));
        }}
        onPointerCancel={() => {
          drag.current = null;
          const el = card.current;
          if (el) {
            el.style.transition = "";
            el.style.maxHeight = "";
            el.style.height = "";
          }
        }}
      />
      {children}
    </main>
  );
}
