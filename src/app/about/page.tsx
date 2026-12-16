import type { Metadata } from "next";
import Link from "next/link";
import { ABOUT, CREDENTIALS } from "@/content/about";
import { getSection } from "@/content/sections";
import { Asks, Credentials } from "@/ui/Asks";
import { Card } from "@/ui/Card";
import { CertViewer } from "@/ui/CertViewer";
import { Contact } from "@/ui/Contact";
import { Dialogue } from "@/ui/Dialogue";
import { Tabs } from "@/ui/Tabs";
import styles from "../[section]/page.module.css";

const section = getSection("about")!;

export const metadata: Metadata = { title: section.title, description: ABOUT.intro };

/**
 * Who he is and how to reach him. It has its own page because it is not a list of projects.
 * Questions put to him are acted out at the camp and spoken in the dialogue box; the card keeps
 * the facts, his certificates and how to reach him behind tabs.
 */
export default function AboutPage() {
  return (
    <>
      <Card foldable>
        <Link href="/" className={styles.back} data-keep>
          <span aria-hidden="true">◀</span> Home
        </Link>
        <h1 className={styles.title} data-keep>
          {section.title}
        </h1>
        <p className={styles.blurb}>{ABOUT.intro}</p>
        <Asks />
        <Tabs
          tabs={[
            {
              id: "facts",
              label: "Facts",
              content: (
                <>
                  <dl className={styles.stats}>
                    {ABOUT.facts.map((fact) => (
                      <div key={fact.label} className={styles.statRow}>
                        <dt>{fact.label}</dt>
                        <dd>{fact.text}</dd>
                      </div>
                    ))}
                  </dl>
                  {ABOUT.sample && <p className={styles.note}>Sample text for now; the real one is on the way.</p>}
                </>
              ),
            },
            { id: "certificates", label: "Certificates", content: <Credentials list={CREDENTIALS} /> },
            { id: "contact", label: "Contact", content: <Contact /> },
          ]}
        />
      </Card>
      <Dialogue />
      <CertViewer list={CREDENTIALS} />
    </>
  );
}
