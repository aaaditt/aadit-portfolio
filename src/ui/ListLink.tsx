"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isListPage } from "./listPage";
import styles from "./ListLink.module.css";

/**
 * The way to the portfolio summary, a plain page of everything, in the corner of every page, and back.
 * A visitor in a hurry is never more than one press from the facts.
 */
export function ListLink() {
  const pathname = usePathname();
  const plain = isListPage(pathname);
  // Home has its own Portfolio summary button in the panel, so the corner stays clear there.
  if (pathname === "/") return null;
  return plain ? (
    <Link href="/" className={styles.link}>
      <span aria-hidden="true">◀</span> Back to the world
    </Link>
  ) : (
    <Link href="/work" className={`${styles.link} reveal`}>
      Portfolio summary
    </Link>
  );
}
