"use client";

import { useEffect } from "react";

export default function SectionObserver() {
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    document.body.classList.remove("is-transitioning");
    document.body.classList.add("at-top-section");
  }, []);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(".snap-section")
    );

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target as HTMLElement;

          if (!entry.isIntersecting) {
            target.removeAttribute("data-active");
            return;
          }

          target.setAttribute("data-active", "true");
          const index = sections.indexOf(target);
          if (index === 0) {
            document.body.classList.add("at-top-section");
          } else {
            document.body.classList.remove("at-top-section");
          }
        });
      },
      {
        threshold: 0.55,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      document.body.classList.remove("at-top-section");
    };
  }, []);

  return null;
}
