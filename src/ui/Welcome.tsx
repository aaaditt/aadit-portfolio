"use client";

import { useEffect, useRef, useState } from "react";
import { ICON_ROWS, pixels } from "./pixelArt";
import { PREFERS_DARK } from "./themeRule";
import { theme, useTheme } from "./themeStore";
import { themeLine } from "./welcomeRule";
import { welcome } from "./welcomeStore";
import styles from "./IntroOverlay.module.css";

/**
 * The card on the title screen before the opening plays: go in with sound (the click is what lets
 * the browser play it) or without, and pick day or night. It starts in whichever matches the device.
 */
export function Welcome() {
  const current = useTheme();
  const [deviceDark] = useState(() => window.matchMedia(PREFERS_DARK).matches);
  const enter = useRef<HTMLButtonElement>(null);
  const other = current === "night" ? "day" : "night";

  useEffect(() => {
    enter.current?.focus();
  }, []);

  return (
    <div className={styles.welcome} role="group" aria-label="Before you go in">
      <p className={styles.welcomeLine}>Best with sound on: the valley builds itself, block by block.</p>
      <button ref={enter} type="button" className={styles.enter} onClick={() => welcome.enter(true)}>
        <span aria-hidden="true">▶</span> Enter with sound
      </button>
      <button type="button" className={styles.quiet} onClick={() => welcome.enter(false)}>
        Enter without sound
      </button>
      <p className={styles.themeLine}>
        <span>{themeLine(current, deviceDark)}</span>
        <button type="button" className={styles.switch} onClick={() => theme.set(other)}>
          <svg viewBox="0 0 9 9" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
            {pixels(other === "night" ? ICON_ROWS.moon : ICON_ROWS.sun)}
          </svg>
          Switch to {other}
        </button>
      </p>
    </div>
  );
}
