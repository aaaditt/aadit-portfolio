import Link from "next/link";
import { liveLinks, myPartFor, neighbours, type Project } from "@/content/projects";
import type { Section } from "@/content/sections";
import { Card } from "./Card";
import { LoopVideo } from "./LoopVideo";
import { ProjectThumb } from "./ProjectThumb";
import { WorkingAt } from "./WorkingAt";
import page from "@/app/[section]/page.module.css";
import styles from "./ProjectWall.module.css";

/** A link out of the card. Links to other sites open in a new tab, so the world keeps running. */
export function ProjectLink({ link }: { link: { label: string; href: string } }) {
  const arrow = <span aria-hidden="true">▶</span>;
  return link.href.startsWith("http") ? (
    <a href={link.href} className={page.button} target="_blank" rel="noreferrer">
      {link.label} {arrow}
    </a>
  ) : (
    <Link href={link.href} className={page.button}>
      {link.label} {arrow}
    </Link>
  );
}

/**
 * One project in a wall section, as a case file across the wide panel: the facts, a large
 * screenshot, its results as big numbers, then what it is, who built it and with what.
 */
export function CaseFile({ section, project }: { section: Section; project: Project }) {
  const { previous, next, position, count } = neighbours(project);
  const links = liveLinks(project);
  const myPart = myPartFor(project, process.env.NODE_ENV === "development");

  return (
    <Card wide>
      <Link href={section.href} className={page.back}>
        <span aria-hidden="true">◀</span> {section.title}
      </Link>
      <div className={styles.caseHead}>
        <div>
          <h1 className={styles.caseTitle}>{project.title}</h1>
          <p className={styles.caseMeta}>
            {project.role} · {project.team} · {project.year}
            {project.event ? ` · ${project.event}` : ""}
          </p>
          {myPart && <MyPart text={myPart.text} draft={myPart.draft} />}
        </div>
        {links.length > 0 && (
          <p className={styles.caseLinks}>
            {links.map((link) => (
              <ProjectLink key={link.label} link={link} />
            ))}
          </p>
        )}
      </div>
      {project.highlights && project.highlights.length > 0 && (
        <ul className={styles.tiles} aria-label="Results">
          {project.highlights.map((h) => (
            <li key={h.label} className={styles.statTile}>
              <span className={styles.statValue}>{h.value}</span>
              <span className={styles.statLabel}>{h.label}</span>
            </li>
          ))}
        </ul>
      )}
      <p className={`${styles.outcomeLine} ${styles.caseOutcome}`}>{project.outcome}</p>
      {project.video ? (
        <div className={styles.caseShot}>
          <LoopVideo src={project.video} poster={project.cover} label={`${project.title}: the promo video`} controls />
        </div>
      ) : (
        <a className={styles.caseShot} href={links[0]?.href ?? undefined} target="_blank" rel="noreferrer" aria-label={links[0] ? `${links[0].label}: ${project.title}` : undefined}>
          {project.cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.cover} alt={`${project.title}, as it looks live`} />
          ) : (
            <ProjectThumb project={project} />
          )}
        </a>
      )}
      <div className={styles.caseBody}>
        <div className={styles.caseText}>
          <p>{project.blurb}</p>
          {project.details?.map((line) => <p key={line}>{line}</p>)}
          {project.notice && <p className={styles.notice}>{project.notice}</p>}
        </div>
        <div>
          <dl className={page.stats} style={{ marginTop: 0, paddingTop: 0, borderTop: 0 }}>
            <dt>Stack</dt>
            <dd>{project.tools.join(", ")}</dd>
            <dt>Status</dt>
            <dd>{project.status}</dd>
            <dt>Team</dt>
            <dd>{project.team}</dd>
          </dl>
          <WorkingAt project={project} />
        </div>
      </div>
      {project.story && <Story story={project.story} />}
      {project.gallery && project.gallery.length > 0 && (
        <ul
          className={`${styles.gallery} ${project.galleryShape === "poster" ? styles.posterGallery : ""}`}
          aria-label="More pictures"
        >
          {project.gallery.map((shot) => (
            <li key={shot.src}>
              <figure>
                <a href={shot.src} target="_blank" rel="noreferrer" title="Open full size">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={shot.src} alt={shot.caption} loading="lazy" />
                </a>
                <figcaption>{shot.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}
      <nav className={page.pager} aria-label="More projects">
        <Link href={`${section.href}/${previous.id}`} className={page.pageLink}>
          <span aria-hidden="true">◀</span> {previous.title}
        </Link>
        <span className={page.position}>
          {position} / {count}
        </span>
        <Link href={`${section.href}/${next.id}`} className={page.pageLink}>
          {next.title} <span aria-hidden="true">▶</span>
        </Link>
      </nav>
    </Card>
  );
}

/** What Aadit himself did on a team project. A draft carries a tag, and only ever shows in local development. */
export function MyPart({ text, draft }: { text: string; draft: boolean }) {
  return (
    <p className={styles.myPart}>
      <strong>My part:</strong> {text}
      {draft && <span className={styles.draft}>Draft: confirm before it goes live</span>}
    </p>
  );
}

/** How a project went, in four short headed parts: what a reviewer reads to see how he thinks. */
function Story({ story }: { story: NonNullable<Project["story"]> }) {
  const parts = [
    { title: "The problem", text: story.problem },
    { title: "Key decisions", text: story.decisions },
    { title: "What didn't work", text: story.failed },
    ...(story.next ? [{ title: "Next", text: story.next }] : []),
  ];
  return (
    <section className={styles.story} aria-labelledby="how-it-went">
      <h2 id="how-it-went" className={styles.storyTitle}>
        How it went
      </h2>
      <dl className={styles.storyParts}>
        {parts.map((part) => (
          <div key={part.title}>
            <dt>{part.title}</dt>
            <dd>{part.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
