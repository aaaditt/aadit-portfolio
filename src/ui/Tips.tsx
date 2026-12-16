"use client";

import { useEffect, useState } from "react";
import { useSound } from "@/audio/soundStore";
import { useIntro } from "@/world/introStore";
import { useTheme } from "./themeStore";
import { TIPS_KEY, TIP_MS } from "./welcomeRule";
import styles from "./BottomBar.module.css";

function seen(): boolean {
  try {
    return localStorage.getItem(TIPS_KEY) === "1";
  } catch {
    return true;
  }
}

/**
 * Once, after the opening, a small note above the bar points out the Night and Sound buttons,
 * which on a phone show only as icons. The buttons pulse while it shows; it leaves by itself.
 */
export function Tips() {
  const state = useIntro();
  const sound = useSound();
  const current = useTheme();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (state !== "done" || seen()) return;
    try {
      localStorage.setItem(TIPS_KEY, "1");
    } catch {
      // Storage can be blocked; then the tip may show again next time, which does no harm.
    }
    // Wait for the bar to rise into place first.
    const show = window.setTimeout(() => setOpen(true), 900);
    const hide = window.setTimeout(() => setOpen(false), 900 + TIP_MS);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [state]);

  useEffect(() => {
    if (open) document.documentElement.dataset.tips = "";
    else delete document.documentElement.dataset.tips;
  }, [open]);

  if (!open) return null;
  const other = current === "night" ? "day" : "night";
  return (
    <div className={styles.tip} role="status">
      <p>
        <b>{other === "night" ? "Night" : "Day"}</b> switches the valley to {other}.{" "}
        <b>Sound</b> {sound ? "turns the music off." : "turns the music on."}
      </p>
      <button type="button" className={styles.tipClose} onClick={() => setOpen(false)} aria-label="Close tip">
        ✕
      </button>
    </div>
  );
}
