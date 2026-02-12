"use client";

import { useMemo, useState } from "react";

type Slide = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  pairs?: Array<{ label: string; value: string }>;
  points?: string[];
};

const slides: Slide[] = [
  {
    id: "bio",
    eyebrow: "Meet Your Guide",
    title: "Local Tapulao lead from Palauig",
    body:
      "You are guided by a local mountain lead who works the Tapulao corridor across changing seasons, from day hikes to overnight summit pushes.",
    pairs: [
      { label: "Home base", value: "Palauig, Zambales" },
      { label: "Core terrain", value: "Tapulao ridge + summit line" },
      { label: "Approach", value: "Clear briefings and steady pace" },
    ],
  },
  {
    id: "method",
    eyebrow: "Guiding Method",
    title: "Simple structure, safer movement",
    body:
      "Every climb follows a practical rhythm so the group stays aligned, avoids panic pacing, and makes better decisions on the ridge.",
    points: [
      "Route and weather orientation before ascent",
      "Checkpoint rhythm for breaks and headcounts",
      "Go/no-go calls for summit windows",
      "Low-impact reminders across the trail",
    ],
  },
  {
    id: "support",
    eyebrow: "Trek-Day Support",
    title: "What is covered from start to finish",
    body:
      "Operational details are handled so hikers can focus on movement, awareness, and enjoying the climb.",
    pairs: [
      { label: "Pre-climb", value: "Permits, gear check, route pacing" },
      { label: "Summit", value: "Timing and weather-based decisions" },
      { label: "Descent", value: "Safe pacing to final sign-out" },
    ],
  },
];

export default function AboutMobileCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const maxIndex = slides.length - 1;
  const progressLabel = useMemo(
    () => `${activeIndex + 1} / ${slides.length}`,
    [activeIndex]
  );

  const goPrev = () => setActiveIndex((value) => Math.max(0, value - 1));
  const goNext = () => setActiveIndex((value) => Math.min(maxIndex, value + 1));

  return (
    <div className="about-mobile-carousel" aria-label="About section pages">
      <div className="about-mobile-viewport">
        <div
          className="about-mobile-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {slides.map((slide) => (
            <article key={slide.id} className="about-mobile-slide card">
              <p className="eyebrow">{slide.eyebrow}</p>
              <h3>{slide.title}</h3>
              <p>{slide.body}</p>

              {slide.pairs ? (
                <ul className="quick-list">
                  {slide.pairs.map((pair) => (
                    <li key={pair.label}>
                      <strong>{pair.label}</strong>
                      <span>{pair.value}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {slide.points ? (
                <ul className="about-mobile-points">
                  {slide.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </div>

      <div className="about-mobile-controls">
        <button
          type="button"
          className="about-mobile-btn"
          onClick={goPrev}
          disabled={activeIndex === 0}
          aria-label="Previous about page"
        >
          Prev
        </button>
        <span className="about-mobile-progress">{progressLabel}</span>
        <button
          type="button"
          className="about-mobile-btn"
          onClick={goNext}
          disabled={activeIndex === maxIndex}
          aria-label="Next about page"
        >
          Next
        </button>
      </div>
    </div>
  );
}
