"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { sfx } from "@/audio/engine";
import { CREDENTIALS, CV, asks, contactHref, contactsReady } from "@/content/about";
import { SECTIONS } from "@/content/sections";
import { asked, trophies } from "@/world/pickStore";
import { uiSpace } from "@/world/uiSpace";
import { pagesOf } from "./dialogueRule";
import styles from "./Dialogue.module.css";

const subscribeWidth = (listener: () => void) => {
  window.addEventListener("resize", listener);
  return () => window.removeEventListener("resize", listener);
};

/** How fast he talks, in characters a second. */
const PACE = 40;
const PLACES = SECTIONS.filter((s) => s.id === "design" || s.id === "code" || s.id === "events");

/** What can be done once he has finished answering. */
function Actions({ ask }: { ask: string }) {
  if (ask === "done")
    return (
      <>
        {PLACES.map((place) => (
          <Link key={place.id} href={place.href} className={styles.action}>
            {place.short ?? place.label} <span aria-hidden="true">▶</span>
          </Link>
        ))}
      </>
    );
  if (ask === "earned") {
    const first = CREDENTIALS.find((c) => c.image);
    return first ? (
      <button type="button" className={styles.action} onClick={() => trophies.pick(first.id)}>
        See certificates <span aria-hidden="true">▶</span>
      </button>
    ) : null;
  }
  if (ask === "reach")
    return (
      <>
        {contactsReady().map((c) => (
          <a key={c.id} href={contactHref(c)} className={styles.action} target={c.id === "email" ? undefined : "_blank"} rel="noreferrer">
            {c.label} <span aria-hidden="true">▶</span>
          </a>
        ))}
      </>
    );
  if (ask === "cv" && CV)
    return (
      <a href={CV} className={styles.action} download>
        Download CV <span aria-hidden="true">▶</span>
      </a>
    );
  return null;
}

/**
 * His answer to the question just put to him at the camp, spoken in a box at the bottom of the
 * screen like a game's dialogue: typed out, a page at a time, while he acts it out above. Tapping
 * finishes the line, then turns the page; the last page offers what to do next.
 */
export function Dialogue() {
  const ask = useSyncExternalStore(asked.subscribe, asked.get, () => "");
  const picked = useSyncExternalStore(trophies.subscribe, trophies.get, () => "");
  const answer = asks().find((a) => a.id === ask)?.answer ?? "";
  const narrow = useSyncExternalStore(subscribeWidth, () => window.innerWidth <= 560, () => false);
  // About three lines a page on a phone, so the box stays low and the acting stays in view.
  const pages = useMemo(() => pagesOf(answer, narrow ? 120 : 190), [answer, narrow]);
  const [page, setPage] = useState(0);
  const [typed, setTyped] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const swipe = useRef<number | null>(null);
  const reduced = useRef(false);

  // A new question starts from its first page.
  const [shownAsk, setShownAsk] = useState(ask);
  if (shownAsk !== ask) {
    setShownAsk(ask);
    setPage(0);
    setTyped(0);
  }

  const text = pages[page] ?? "";
  const done = typed >= text.length;
  const last = page >= pages.length - 1;
  // Hidden while a certificate is open in the viewer, which has the screen to itself.
  const open = pages.length > 0 && !picked;

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // Type the page out.
  useEffect(() => {
    if (!open || done) return;
    if (reduced.current) {
      const id = requestAnimationFrame(() => setTyped(text.length));
      return () => cancelAnimationFrame(id);
    }
    const id = setInterval(() => setTyped((n) => Math.min(text.length, n + 1)), 1000 / PACE);
    return () => clearInterval(id);
  }, [open, done, text]);

  // Escape closes it.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") asked.clear();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Tell the camera how much of the screen it takes, so the acting stays clear of it.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el || !open) {
      uiSpace.dialogue = 0;
      return;
    }
    const report = () => (uiSpace.dialogue = el.getBoundingClientRect().height + 12);
    report();
    const observer = new ResizeObserver(report);
    observer.observe(el);
    return () => {
      observer.disconnect();
      uiSpace.dialogue = 0;
    };
  }, [open]);

  if (!open) return null;

  const advance = () => {
    if (!done) setTyped(text.length);
    else if (!last) {
      sfx.click();
      setPage((p) => p + 1);
      setTyped(0);
    }
  };

  return (
    <div
      ref={box}
      className={styles.box}
      role="dialog"
      aria-label="His answer"
      onPointerDown={(event) => (swipe.current = event.clientY)}
      onPointerUp={(event) => {
        // Swiped down: put it away.
        if (swipe.current !== null && event.clientY - swipe.current > 50) asked.clear();
        swipe.current = null;
      }}
    >
      <span className={styles.name}>Aadit</span>
      <button type="button" className={styles.close} aria-label="Close" onClick={() => asked.clear()}>
        ✕
      </button>
      <button type="button" className={styles.text} onClick={advance} aria-label={done && !last ? "Next" : undefined}>
        {/* The whole page is there for screen readers at once; only its look is typed out. */}
        <span className={styles.sr} aria-live="polite">
          {text}
        </span>
        <span aria-hidden="true">
          {text.slice(0, typed)}
          <span className={styles.ghost}>{text.slice(typed)}</span>
        </span>
        {done && !last && (
          <span className={styles.more} aria-hidden="true">
            ▼
          </span>
        )}
      </button>
      {done && last && (
        <div className={styles.actions}>
          <Actions ask={ask} />
        </div>
      )}
      {pages.length > 1 && (
        <span className={styles.count} aria-hidden="true">
          {page + 1} / {pages.length}
        </span>
      )}
    </div>
  );
}
