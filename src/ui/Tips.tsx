"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useSound } from "@/audio/soundStore";
import { useIntro } from "@/world/introStore";
import { useTheme } from "./themeStore";
import { TIPS_KEY, TIP_MS } from "./tipRule";
import { useTour } from "./tourStore";
import styles from "./BottomBar.module.css";

function seen(): boolean {
  try {
    return localStorage.getItem(TIPS_KEY) === "1";
  } catch {
    return true;
  }
}

/**
 * Once, after the opening, a small note above the bar invites the visitor to see the town at
 * night and says the sound is on, pointing at those buttons (on a phone they are only icons).
 * The buttons pulse while it shows; it leaves by itself.
 */
export function Tips() {
  const state = useIntro();
  const sound = useSound();
  const current = useTheme();
  const [open, setOpen] = useState(false);
  const touring = useTour() !== null;
  const pathname = usePathname();
  const [shownAt, setShownAt] = useState<string | null>(null);

  useEffect(() => {
    if (state !== "done" || seen()) return;
    try {
      localStorage.setItem(TIPS_KEY, "1");
    } catch {
      // Storage can be blocked; then the tip may show again next time, which does no harm.
    }
    // Wait for the bar to rise into place first.
    const show = window.setTimeout(() => {
      setOpen(true);
      setShownAt(window.location.pathname);
    }, 900);
    const hide = window.setTimeout(() => setOpen(false), 900 + TIP_MS);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [state]);

  // It gives way as soon as the visitor goes somewhere or starts the tour: one dark box at a time.
  const visible = open && !touring && (shownAt === null || shownAt === pathname);

  useEffect(() => {
    if (visible) document.documentElement.dataset.tips = "";
    else delete document.documentElement.dataset.tips;
  }, [visible]);

  if (!visible) return null;
  const other = current === "night" ? "day" : "night";
  return (
    <div className={styles.tip} role="status">
      <p>
        {other === "night" ? (
          <>
            See how the town looks at night: tap the <b>moon</b>.
          </>
        ) : (
          <>
            See the town by day: tap the <b>sun</b>.
          </>
        )}{" "}
        {sound ? (
          <>
            Music starts with your first tap; the <b>speaker</b> mutes it.
          </>
        ) : (
          <>
            <b>Sound</b> turns the music on.
          </>
        )}
      </p>
      <button type="button" className={styles.tipClose} onClick={() => setOpen(false)} aria-label="Close tip">
        ✕
      </button>
    </div>
  );
}
