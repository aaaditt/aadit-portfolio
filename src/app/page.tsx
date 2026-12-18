import type { CSSProperties } from "react";
import Link from "next/link";
import { contactHref, contactsReady } from "@/content/about";
import { topWork } from "@/content/projects";
import { PixelLetter } from "@/ui/pixelArt";
import { ReplayIntro } from "@/ui/ReplayIntro";
import styles from "./page.module.css";

const NAME = "AADIT";

export default function Home() {
  return (
    <main className={styles.hero}>
      <p className={`${styles.eyebrow} reveal`}>Portfolio</p>
      <h1 className={styles.name} aria-label="Aadit">
        {[...NAME].map((letter, i) => (
          <span key={i} className="reveal" style={{ "--reveal-delay": `${0.15 + i * 0.09}s` } as CSSProperties} aria-hidden="true">
            <PixelLetter letter={letter} />
          </span>
        ))}
      </h1>
      <div className={`${styles.plate} reveal`} style={{ "--reveal-delay": "0.75s" } as CSSProperties}>
        <p className={styles.line}>Computer Science student at BITS Pilani Dubai. I design and build AI agents, data systems and web apps.</p>
        {/* The quick way in, for someone with a minute: the three to read first, and how to get in touch. */}
        <nav className={styles.quick} aria-label="Quick links">
          <p>
            <span className={styles.quickLabel}>Start with</span>
            {topWork().map((p, i) => (
              <span key={p.id}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                <Link href={`/${p.section}/${p.id}`}>{p.title}</Link>
              </span>
            ))}
          </p>
          <p>
            <span className={styles.quickLabel}>Reach me</span>
            {contactsReady().map((c, i) => (
              <span key={c.id}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                <a href={contactHref(c)} target={c.id === "email" ? undefined : "_blank"} rel="noreferrer">
                  {c.label}
                </a>
              </span>
            ))}
            <span aria-hidden="true"> · </span>
            <Link href="/work">One-page view</Link>
          </p>
        </nav>
        <p className={styles.hint}>Or pick a place from the bar below, or click one in the world.</p>
        <ReplayIntro />
      </div>
    </main>
  );
}
