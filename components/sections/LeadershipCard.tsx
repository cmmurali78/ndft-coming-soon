"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./LeadershipCard.module.css";

export type Leader = {
  name: string;
  role: string;
  bio: string[];
  /** Extra paragraphs revealed by "Read More…" (the link only shows when present). */
  more?: string[];
  image?: string;
  linkedin?: string;
};

const LinkedInIcon = () => (
  <Image src="/images/about/linkedin.webp" alt="" width={20} height={20} unoptimized />
);

const ExternalIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
  </svg>
);

export default function LeadershipCard({ leader }: { leader: Leader }) {
  const [open, setOpen] = useState(false);
  const initials = leader.name
    .replace(/[^A-Za-z ]/g, "")
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  return (
    <article className={styles.card}>
      <div className={styles.photo}>
        {leader.image ? (
          <Image src={leader.image} alt={leader.name} width={364} height={274} unoptimized />
        ) : (
          <span className={styles.placeholder} aria-hidden="true">
            {initials}
          </span>
        )}
      </div>

      <span className={styles.role}>{leader.role}</span>
      <h3 className={styles.name}>{leader.name}</h3>

      <div className={styles.bio}>
        {leader.bio.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {open && leader.more?.map((p, i) => <p key={`more-${i}`}>{p}</p>)}
      </div>

      {leader.more?.length ? (
        <button type="button" className={styles.readMore} onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? "Read Less" : "Read More..."}
        </button>
      ) : null}

      <a
        className={styles.linkedin}
        href={leader.linkedin || "#"}
        target={leader.linkedin ? "_blank" : undefined}
        rel={leader.linkedin ? "noopener noreferrer" : undefined}
      >
        <LinkedInIcon />
        Connect on LinkedIn
        <ExternalIcon />
      </a>
    </article>
  );
}
