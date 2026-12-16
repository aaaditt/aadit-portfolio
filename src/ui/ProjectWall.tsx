"use client";

import Link from "next/link";
import type { Project } from "@/content/projects";
import { highlight } from "@/world/overlayState";
import { LoopVideo } from "./LoopVideo";
import { ProjectThumb } from "./ProjectThumb";
import styles from "./ProjectWall.module.css";

/**
 * A section's projects as a wall of tiles, each with a real screenshot, what came of it, and
 * where it was built. The lead project takes a double-width tile. Pointing at a tile whose
 * project stands in the world lights up its exhibit there.
 */
export function ProjectWall({ projects, base }: { projects: Project[]; base: string }) {
  const point = (id: string) => () => void (highlight.project = id);
  const leave = () => void (highlight.project = "");

  return (
    <ul className={styles.wall} aria-label="Projects">
      {projects.map((p) => (
        <li key={p.id} className={p.lead ? styles.leadItem : undefined}>
          <Link
            href={`${base}/${p.id}`}
            className={styles.tile}
            onPointerEnter={point(p.id)}
            onPointerLeave={leave}
            onFocus={point(p.id)}
            onBlur={leave}
            onClick={leave}
          >
            <span className={styles.shot}>
              {p.video ? (
                <LoopVideo src={p.video} poster={p.cover} label={`${p.title}, in motion`} />
              ) : p.cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.cover} alt="" loading={p.lead ? "eager" : "lazy"} />
              ) : (
                <ProjectThumb project={p} className={styles.thumb} />
              )}
              <span className={styles.year}>{p.year}</span>
            </span>
            <span className={styles.body}>
              {p.event && <span className={styles.event}>{p.event}</span>}
              <span className={styles.name}>{p.title}</span>
              {!p.lead && p.highlights?.[0] && (
                <span className={styles.kicker}>
                  <strong>{p.highlights[0].value}</strong> {p.highlights[0].label}
                </span>
              )}
              <span className={styles.outcome}>{p.lead ? p.outcome : p.blurb}</span>
              {p.lead && p.highlights && (
                <span className={styles.numbers}>
                  {p.highlights.slice(0, 3).map((h) => (
                    <span key={h.label} className={styles.number}>
                      <strong>{h.value}</strong> {h.label}
                    </span>
                  ))}
                </span>
              )}
              <span className={styles.tools}>{p.tools.slice(0, 3).join(" · ")}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
