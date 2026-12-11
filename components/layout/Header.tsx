"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { applyHref, isInStream, streamColorVar, streamLinks, type StreamLink } from "@/lib/navigation";

function SearchField({ id }: { id: string }) {
  return (
    <form className="site-search" role="search" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor={id} className="visually-hidden">
        Search
      </label>
      <input id={id} type="search" placeholder="Search" />
      <button type="submit" aria-label="Submit search">
        <Image src="/icons/search.svg" alt="" width={18} height={18} />
      </button>
    </form>
  );
}

const Chevron = () => (
  <svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden="true">
    <path d="m1.5 1.5 5 5.5-5 5.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Stream pill: the label links to the stream page; the ▾ arrow toggles the course dropdown
    (closes on outside click, Esc or choosing a course). */
function StreamNavItem({
  link,
  active,
  open,
  onToggle,
  onClose,
}: {
  link: StreamLink;
  active: boolean;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  if (!link.courses?.length) {
    return (
      <Link
        href={link.href}
        className={`nav-pill nav-pill--${link.color}${active ? " is-active" : ""}`}
        aria-current={active ? "page" : undefined}
      >
        {link.label}
      </Link>
    );
  }

  const menuId = `nav-menu-${link.color}`;
  return (
    <div
      className={`nav-item nav-pill--${link.color}${open ? " is-open" : ""}`}
      data-nav-item
      onMouseEnter={onToggle}
      onMouseLeave={onClose}
    >
      <div className={`nav-pill nav-pill--split nav-pill--${link.color}${active ? " is-active" : ""}`}>
        <Link href={link.href} className="nav-pill__link" aria-current={active ? "page" : undefined} onClick={onClose}>
          {link.label}
        </Link>
        <button
          type="button"
          className="nav-pill__toggle"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={`${open ? "Hide" : "Show"} ${link.footerLabel} courses`}
          onClick={onToggle}
        >
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
            <path d="m1 1 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <div id={menuId} className="nav-menu" role="region" aria-label={`${link.footerLabel} courses`}>
        <ul>
          {link.courses.map((course) => (
            <li key={course.label}>
              <Link href={course.href} className="nav-menu__link" onClick={onClose}>
                <span>
                  <span className="nav-menu__title">{course.label}</span>
                  <span className="nav-menu__tag">{course.tagline}</span>
                </span>
                <Chevron />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const apply = applyHref(pathname);

  /** Which stream's course dropdown is open (by stream href), if any. */
  const [openStream, setOpenStream] = useState<string | null>(null);
  const closeStream = () => setOpenStream(null);

  useEffect(() => {
    if (!openStream) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target as Element | null)?.closest("[data-nav-item]")) setOpenStream(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      document.querySelector<HTMLElement>(".nav-item.is-open .nav-pill__toggle")?.focus();
      setOpenStream(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [openStream]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <nav className="topbar__links" aria-label="Utility">
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/blog">Blog</Link>
          </nav>
          <div className="topbar__actions">
            <a
              href="https://adft.lmsstudy.com/"
              className="topbar__pill topbar__pill--login"
              target="_blank"
              rel="noopener noreferrer"
            >
              Student Login
            </a>
            <Link href="/verify" className="topbar__pill topbar__pill--verify">
              Verify Credential
            </Link>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <Link className="site-header__logo" href="/" aria-label="Naturals ADFT home">
            <Image src="/images/adft-logo.jpg" alt="Naturals ADFT" width={623} height={359} preload />
          </Link>

          <SearchField id="header-search" />

          <nav className="site-nav" aria-label="Primary">
            {streamLinks.map((link) => (
              <StreamNavItem
                key={link.href}
                link={link}
                active={isInStream(pathname, link.href)}
                open={openStream === link.href}
                onToggle={() => setOpenStream(link.href)}
                onClose={closeStream}
              />
            ))}
            <Link href="/franchise" className={`nav-link${pathname === "/franchise" ? " is-active" : ""}`}>
              Franchise
            </Link>
            <a href={apply} className="btn btn--gradient">
              Apply Now
            </a>
          </nav>

          <button
            className="menu-toggle"
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen(true)}
          >
            <svg width="28" height="22" viewBox="0 0 28 22" fill="none" aria-hidden="true">
              <path d="M2 2h24M2 11h24M2 20h24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <div className={`menu-backdrop${menuOpen ? " is-visible" : ""}`} onClick={closeMenu} aria-hidden="true" />
      <aside
        id="site-menu"
        className={`menu-panel${menuOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!menuOpen}
      >
        <div className="menu-panel__head">
          <Image src="/images/adft-logo.jpg" alt="Naturals ADFT" width={623} height={359} />
          <button className="menu-toggle" type="button" aria-label="Close menu" onClick={closeMenu}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path d="M3 3l16 16M19 3L3 19" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <SearchField id="menu-search" />

        <nav className="menu-panel__nav" aria-label="Mobile">
          <Link href="/" className={`menu-panel__link${pathname === "/" ? " is-active" : ""}`} onClick={closeMenu}>
            Home
          </Link>
          {streamLinks.map((link) => (
            <div key={link.href}>
              <Link
                href={link.href}
                className={`menu-panel__link${pathname === link.href ? " is-active" : ""}`}
                style={{ "--dot": streamColorVar[link.color] } as React.CSSProperties}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
              {link.courses?.length ? (
                <ul className="menu-panel__sub">
                  {link.courses.map((course) => (
                    <li key={course.label}>
                      <Link
                        href={course.href}
                        className={`menu-panel__sublink${pathname === course.href ? " is-active" : ""}`}
                        aria-current={pathname === course.href ? "page" : undefined}
                        onClick={closeMenu}
                      >
                        {course.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
          <Link
            href="/franchise"
            className={`menu-panel__link${pathname === "/franchise" ? " is-active" : ""}`}
            onClick={closeMenu}
          >
            Franchise
          </Link>
          <Link
            href="/about"
            className={`menu-panel__link${pathname === "/about" ? " is-active" : ""}`}
            onClick={closeMenu}
          >
            About
          </Link>
          <Link
            href="/blog"
            className={`menu-panel__link${pathname === "/blog" ? " is-active" : ""}`}
            onClick={closeMenu}
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className={`menu-panel__link${pathname === "/contact" ? " is-active" : ""}`}
            onClick={closeMenu}
          >
            Contact
          </Link>
        </nav>

        <div className="menu-panel__cta">
          <a href={apply} className="btn btn--gradient" onClick={closeMenu}>
            Apply Now
          </a>
        </div>
      </aside>
    </>
  );
}
