import type { Metadata } from "next";
import { ABOUT, CV, contactHref, contactsReady } from "@/content/about";
import { liveLinks, myPartFor, projectsIn, topWork } from "@/content/projects";
import { SECTIONS } from "@/content/sections";

const FULL_NAME = "Aadit Chandra";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Portfolio summary",
  description: "Aadit's profile on one plain page: education, roles, his best work, his part in it and what came of it.",
};

/**
 * The portfolio summary: everything on one plain page, without the world, for someone hiring, in a
 * hurry, on a slow connection, using a screen reader, or a search engine. Who he is first, then
 * the three to read, then everything. It reads the same content files as the world does.
 */
export default function WorkPage() {
  const contacts = contactsReady();
  const dev = process.env.NODE_ENV === "development";
  // Experience first, as a CV would have it, then what he built and designed.
  const ORDER = ["events", "code", "design"];
  const places = ORDER.map((id) => SECTIONS.find((s) => s.id === id)!)
    .map((section) => ({ section, projects: projectsIn(section.id) }))
    .filter((p) => p.projects.length > 0);

  return (
    <main className={styles.page}>
      <div className={styles.column}>
        <header className={styles.header}>
          <h1 className={styles.name}>{FULL_NAME}</h1>
          <p className={styles.kicker}>Portfolio summary</p>
          <p className={styles.lead}>{ABOUT.intro}</p>
          <dl className={styles.facts}>
            {ABOUT.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
          {contacts.length > 0 && (
            <ul className={styles.contacts}>
              {contacts.map((c) => (
                <li key={c.id}>
                  <a href={contactHref(c)}>{c.id === "email" ? c.value : c.label}</a>
                </li>
              ))}
              {CV && (
                <li>
                  <a href={CV}>Résumé (PDF)</a>
                </li>
              )}
            </ul>
          )}
        </header>

        <section className={styles.start} aria-labelledby="work-start">
          <h2 id="work-start" className={styles.placeName}>
            Start here
          </h2>
          <p className={styles.placeBlurb}>Three projects, if you only have a minute.</p>
          <ol className={styles.startList}>
            {topWork().map((p) => (
              <li key={p.id}>
                <a href={`/${p.section}/${p.id}`} className={styles.startName}>
                  {p.title}
                </a>
                <p className={styles.outcome}>{p.outcome}</p>
              </li>
            ))}
          </ol>
        </section>

        {places.map(({ section, projects }) => (
          <section key={section.id} className={styles.place} aria-labelledby={`work-${section.id}`}>
            <h2 id={`work-${section.id}`} className={styles.placeName}>
              {section.title}
            </h2>
            <p className={styles.placeBlurb}>{section.blurb}</p>
            <ul className={styles.items}>
              {projects.map((p) => (
                <li key={p.id} className={styles.item}>
                  <h3 className={styles.itemName}>
                    {p.title}
                    {p.sample && <span className={styles.sample}>Sample</span>}
                  </h3>
                  <p className={styles.meta}>
                    {/* "Held" is how a role is filed in the world; on a CV-like page the year says enough. */}
                    {p.role} · {p.year}
                    {p.section === "events" ? "" : ` · ${p.status}`}
                  </p>
                  <p className={styles.outcome}>{p.outcome}</p>
                  <MyPartLine part={myPartFor(p, dev)} />
                  <p className={styles.itemLinks}>
                    {liveLinks(p).map((link) => (
                      <a key={link.label} href={link.href}>
                        {link.label}
                      </a>
                    ))}
                    <a href={`${section.href}/${p.id}`}>See it in the world</a>
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {contacts.length > 0 && (
          <footer className={styles.footer}>
            <h2 className={styles.placeName}>Get in touch</h2>
            <ul className={styles.contacts}>
              {contacts.map((c) => (
                <li key={c.id}>
                  <a href={contactHref(c)}>{c.id === "email" ? c.value : c.label}</a>
                </li>
              ))}
            </ul>
          </footer>
        )}
      </div>
    </main>
  );
}

/** What he did on a team project; a draft is tagged, and only shows in local development. */
function MyPartLine({ part }: { part: ReturnType<typeof myPartFor> }) {
  if (!part) return null;
  return (
    <p className={styles.myPart}>
      <strong>My part:</strong> {part.text}
      {part.draft && <span className={styles.sample}>Draft: confirm</span>}
    </p>
  );
}
