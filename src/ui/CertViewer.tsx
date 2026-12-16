"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { sfx } from "@/audio/engine";
import type { Credential } from "@/content/about";
import { trophies } from "@/world/pickStore";
import { certStep } from "./certRule";
import styles from "./CertViewer.module.css";

/** How long the framed certificate has to fly forward in the tent before the viewer opens over it. */
const AFTER = 600;

/**
 * The certificates themselves, full size and sharp, over the whole screen: the 3D wall is drawn at
 * half resolution, so this is where one is actually read. Opens when one is picked (in the tent or
 * the card); arrows, the keyboard, or a swipe move between them, and the wall follows along.
 */
export function CertViewer({ list }: { list: Credential[] }) {
  const framed = list.filter((c) => c.image);
  const picked = useSyncExternalStore(trophies.subscribe, trophies.get, () => "");
  const index = framed.findIndex((c) => c.id === picked);
  const [open, setOpen] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const down = useRef<{ x: number; y: number } | null>(null);
  /** Zoomed in on the picture, to read its small print; a swipe then pans instead of moving on. */
  const [zoomed, setZoomed] = useState(false);
  const lastTap = useRef(0);
  const [zoomedOn, setZoomedOn] = useState(picked);
  if (zoomedOn !== picked) {
    setZoomedOn(picked);
    setZoomed(false);
  }

  // Open a moment after a certificate is picked; close as soon as none is.
  useEffect(() => {
    if (index < 0) {
      const id = requestAnimationFrame(() => setOpen(false));
      return () => cancelAnimationFrame(id);
    }
    if (open) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(() => setOpen(true), reduced ? 0 : AFTER);
    return () => clearTimeout(id);
  }, [index, open]);

  // Keep the strip on the picked one, and focus the close button on opening.
  useEffect(() => {
    const el = strip.current;
    if (!open || !el || index < 0) return;
    const slide = el.children[index] as HTMLElement | undefined;
    if (slide && Math.abs(el.scrollLeft - slide.offsetLeft) > 2) el.scrollTo({ left: slide.offsetLeft, behavior: "instant" as ScrollBehavior });
  }, [open, index]);

  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  const go = (dir: 1 | -1) => {
    const next = certStep(framed, picked, dir);
    if (!next) return;
    sfx.click();
    trophies.pick(next.id);
  };

  // The keyboard: arrows to move, Escape to close.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopImmediatePropagation();
        trophies.clear();
      } else if (event.key === "ArrowRight") go(1);
      else if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  });

  if (!open || index < 0) return null;
  const current = framed[index];

  // Straight into the body, above the bar and everything else the page is layered under.
  return createPortal(
    <div className={styles.viewer} role="dialog" aria-modal="true" aria-label={current.title}>
      <button type="button" className={styles.backdrop} aria-label="Close" tabIndex={-1} onClick={() => trophies.clear()} />
      <div
        ref={strip}
        className={styles.strip}
        style={zoomed ? { scrollSnapType: "none", overflowX: "hidden" } : undefined}
        onScroll={(event) => {
          // A swipe that settles on another certificate picks it, so the wall follows.
          const el = event.currentTarget;
          const at = Math.round(el.scrollLeft / el.clientWidth);
          const there = framed[at];
          if (there && there.id !== picked && Math.abs(el.scrollLeft - at * el.clientWidth) < 2) trophies.pick(there.id);
        }}
        onPointerDown={(event) => (down.current = { x: event.clientX, y: event.clientY })}
        onPointerUp={(event) => {
          const d = down.current;
          down.current = null;
          // Swiped down: close.
          if (!zoomed && d && event.clientY - d.y > 90 && Math.abs(event.clientX - d.x) < 60) trophies.clear();
        }}
      >
        {framed.map((c) => (
          <figure key={c.id} className={`${styles.slide} ${zoomed && c.id === current.id ? styles.zoomed : ""}`} onClick={(event) => event.target === event.currentTarget && trophies.clear()}>
            {/* eslint-disable-next-line @next/next/no-img-element -- the certificate at its full size, to be read */}
            <img className={styles.image} src={c.image!.replace("/certs/", "/certs/full/")} alt={`${c.title}, from ${c.from}`} width={2400} height={1855} loading={c.id === current.id ? "eager" : "lazy"}
              onClick={() => {
                // A double tap on a phone, or a click with a mouse, zooms in and back out.
                const now = performance.now();
                const mouse = window.matchMedia("(pointer: fine)").matches;
                if (mouse || now - lastTap.current < 320) setZoomed((z) => !z);
                lastTap.current = now;
              }}
            />
          </figure>
        ))}
      </div>
      <div className={styles.bar}>
        <button type="button" className={styles.step} aria-label="Previous certificate" onClick={() => go(-1)}>
          ◀
        </button>
        <div className={styles.caption}>
          <p className={styles.title}>{current.title}</p>
          <p className={styles.from}>
            {current.from} · {current.when}
            <span className={styles.count}>
              {index + 1} / {framed.length}
            </span>
          </p>
          <p className={styles.links}>
            {current.link && (
              <a href={current.link} target="_blank" rel="noreferrer">
                Verify <span aria-hidden="true">▶</span>
              </a>
            )}
            <a href={current.image!.replace("/certs/", "/certs/full/")} target="_blank" rel="noreferrer">
              Open full size <span aria-hidden="true">▶</span>
            </a>
          </p>
        </div>
        <button type="button" className={styles.step} aria-label="Next certificate" onClick={() => go(1)}>
          ▶
        </button>
      </div>
      <button ref={closeButton} type="button" className={styles.close} aria-label="Close" onClick={() => trophies.clear()}>
        ✕
      </button>
    </div>,
    document.body,
  );
}
