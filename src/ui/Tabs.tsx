"use client";

import { useId, useState, type ReactNode } from "react";
import styles from "./Tabs.module.css";

/** A few panels behind tabs, so a card shows one at a time instead of one long column. */
export function Tabs({ tabs }: { tabs: { id: string; label: string; content: ReactNode }[] }) {
  const [shown, setShown] = useState(tabs[0]?.id ?? "");
  const base = useId();
  return (
    <div className={styles.tabs}>
      <div className={styles.list} role="tablist">
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            id={`${base}-${tab.id}-tab`}
            type="button"
            role="tab"
            aria-selected={tab.id === shown}
            aria-controls={`${base}-${tab.id}`}
            tabIndex={tab.id === shown ? 0 : -1}
            className={styles.tab}
            onClick={() => setShown(tab.id)}
            onKeyDown={(event) => {
              const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
              if (!step) return;
              const next = tabs[(i + step + tabs.length) % tabs.length];
              setShown(next.id);
              document.getElementById(`${base}-${next.id}-tab`)?.focus();
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div key={tab.id} id={`${base}-${tab.id}`} role="tabpanel" aria-labelledby={`${base}-${tab.id}-tab`} hidden={tab.id !== shown} className={styles.panel}>
          {tab.content}
        </div>
      ))}
    </div>
  );
}
