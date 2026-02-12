"use client";

import { useEffect, useState } from "react";

const navItems = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "tours", label: "Tours" },
  { id: "gallery", label: "Gallery" },
  { id: "routes", label: "Routes" },
  { id: "planning", label: "Planning" },
  { id: "stories", label: "Stories" }
];

export default function SiteHeader() {
  const [activeId, setActiveId] = useState("top");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) {
      return;
    }

    const updateActive = () => {
      const marker = window.innerHeight * 0.4;
      let currentSection = sections[0];

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= marker) {
          currentSection = section;
        }
      });

      setActiveId(currentSection.id);
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) {
        return;
      }
      ticking = true;
      window.requestAnimationFrame(() => {
        updateActive();
        ticking = false;
      });
    };

    const bodyScrollTarget = document.body;
    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    bodyScrollTarget.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      bodyScrollTarget.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 980) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navLinks = navItems.map((item) => (
    <a
      key={item.id}
      href={`#${item.id}`}
      data-active={activeId === item.id ? "true" : "false"}
      aria-current={activeId === item.id ? "page" : undefined}
      onClick={() => {
        setActiveId(item.id);
        setMenuOpen(false);
      }}
    >
      {item.label}
    </a>
  ));

  return (
    <header className="site-header" data-open={menuOpen ? "true" : "false"}>
      <div className="container nav">
        <a
          className="brand"
          href="#top"
          aria-label="Mount Tapulao home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="19" height="19" focusable="false">
              <path
                d="M3 17L9.5 8L12.8 12.2L15.8 8.8L21 17H3Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-title">Tapulao</span>
            <span className="brand-sub">Eco Trail Guide</span>
          </span>
        </a>
        <div className="nav-shell">
          <nav className="nav-links" aria-label="Primary">
            {navLinks}
          </nav>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">Toggle navigation</span>
          <span className="menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>
      <div className="mobile-panel" id="mobile-menu">
        <nav className="mobile-links" aria-label="Mobile">
          {navLinks}
        </nav>
      </div>
    </header>
  );
}
