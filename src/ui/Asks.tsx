"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { sfx } from "@/audio/engine";
import { asks, type Credential } from "@/content/about";
import { say } from "@/world/bubbleStore";
import { asked, banners, trophies, type Pick } from "@/world/pickStore";
import { sheetTo } from "@/world/uiSpace";
import styles from "./Asks.module.css";

/**
 * Questions to put to him at the camp. Picking one sends him to whatever answers it (the log by
 * the fire, the signpost, the trophy tent, the mailbox), where he speaks the answer (see Dialogue).
 */
export function Asks() {
  const list = asks();
  const ask = useSyncExternalStore(asked.subscribe, asked.get, () => "");
  const section = useRef<HTMLElement>(null);

  // Leaving the page takes the question with it, so the camp settles down again.
  useEffect(
    () => () => {
      asked.clear();
      trophies.clear();
      say("");
    },
    [],
  );

  return (
    <section ref={section} className={styles.asks} aria-label="Ask me" data-keep>
      <h2 className={styles.heading}>Ask me</h2>
      <div className={styles.chips} role="group" aria-label="Questions">
        {list.map((a) => (
          <button
            key={a.id}
            type="button"
            className={styles.chip}
            aria-pressed={a.id === ask}
            onClick={() => {
              sfx.click();
              const asking = asked.get() !== a.id;
              asked.pick(a.id);
              // On a phone, the sheet drops to a strip with the questions in it, leaving the screen
              // to him acting out the answer and the box he speaks it in.
              if (asking && window.innerWidth <= 560) {
                sheetTo("peek");
                // Scroll the questions to the top of the strip, just under its handle, once it has settled.
                const line = () => {
                  const card = section.current?.closest("main");
                  const handle = card?.firstElementChild as HTMLElement | null;
                  if (card && section.current) card.scrollTop = section.current.offsetTop - (handle?.offsetHeight ?? 28) - 6;
                };
                line();
                setTimeout(line, 400);
              }
            }}
          >
            {a.chip}
          </button>
        ))}
      </div>
    </section>
  );
}

export type Row = { id: string; title: string; detail: string; tag?: string; href?: string; image?: string };

/**
 * A short list of things that each stand somewhere in the world: certificates on the shelves,
 * banners on their poles. Picking a row picks its thing in the world, and the other way round.
 */
function PickList({ id, heading, rows, store, note, sub = false }: { id?: string; heading: string; rows: Row[]; store: Pick; note?: string; sub?: boolean }) {
  const picked = useSyncExternalStore(store.subscribe, store.get, () => "");
  const Heading = sub ? "h3" : "h2";
  return (
    <section id={id} className={sub ? styles.subList : styles.list} aria-label={heading}>
      <Heading className={sub ? styles.subHeading : styles.heading}>{heading}</Heading>
      <ul className={styles.rows}>
        {rows.map((row) => (
          <li key={row.id}>
            <button
              type="button"
              className={styles.row}
              aria-pressed={row.id === picked}
              onClick={() => {
                sfx.click();
                store.pick(row.id);
              }}
            >
              <span className={styles.rowTitle}>
                {row.title}
                {row.tag && <span className={styles.tag}>{row.tag}</span>}
              </span>
              <span className={styles.rowDetail}>{row.detail}</span>
            </button>
            {(row.href || row.image) && (
              <span className={styles.rowLinks}>
                {row.image && (
                  <a href={row.image} className={styles.verify} target="_blank" rel="noreferrer">
                    View <span aria-hidden="true">▶</span>
                  </a>
                )}
                {row.href && (
                  <a href={row.href} className={styles.verify} target="_blank" rel="noreferrer">
                    Verify <span aria-hidden="true">▶</span>
                  </a>
                )}
              </span>
            )}
          </li>
        ))}
      </ul>
      {note && <p className={styles.listNote}>{note}</p>}
    </section>
  );
}

/**
 * His certificates as a grid of their pictures, which open full size in the viewer; then his
 * medals, each of which brings its medal forward on the wall inside the tent.
 */
export function Credentials({ list }: { list: Credential[] }) {
  const picked = useSyncExternalStore(trophies.subscribe, trophies.get, () => "");
  const framed = list.filter((c) => c.image);
  const medals = list.filter((c) => !c.image);
  return (
    <section id="certificates" aria-label="Certificates">
      <ul className={styles.thumbs}>
        {framed.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              className={styles.thumb}
              aria-pressed={c.id === picked}
              onClick={() => {
                sfx.click();
                trophies.pick(c.id);
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- small static pictures, sized by the grid */}
              <img src={c.image!.replace("/certs/", "/certs/thumb/")} alt="" loading="lazy" width={480} height={371} />
              <span className={styles.thumbTitle}>{c.title}</span>
              <span className={styles.thumbFrom}>{c.from} · {c.when}</span>
            </button>
          </li>
        ))}
      </ul>
      {medals.length > 0 && (
        <PickList
          sub
          heading="Medals"
          store={trophies}
          rows={medals.map((c) => ({ id: c.id, title: c.title, detail: `${c.from} · ${c.when}`, tag: c.sample ? "Sample" : undefined, href: c.link }))}
          note="Each hangs on the medal wall inside the tent. Pick one to bring it forward."
        />
      )}
    </section>
  );
}

/** The clubs he is part of: one row, and one banner by the stage, for each. */
export function Clubs({ list }: { list: { id: string; name: string; role: string; when: string; sample?: boolean }[] }) {
  // Leaving the page lowers whichever banner was up.
  useEffect(() => () => banners.clear(), []);
  return (
    <PickList
      heading="Clubs and roles"
      store={banners}
      rows={list.map((c) => ({ id: c.id, title: c.name, detail: `${c.role} · ${c.when}`, tag: c.sample ? "Sample" : undefined }))}
      note="Each has a banner by the stage. Pick one to run it up."
    />
  );
}
