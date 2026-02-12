"use client";

import { useMemo, useState } from "react";

type TourSlide = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  pairs?: Array<{ label: string; value: string }>;
};

const slides: TourSlide[] = [
  {
    id: "overview",
    eyebrow: "Tours and Packages",
    title: "Pick the Tapulao format that fits your group",
    body:
      "Choose between dayhike and overnight formats with guide-led pacing, terrain-aware decisions, and low-impact trail practices.",
    pairs: [
      { label: "Environmental fee", value: "50 PHP per hiker" },
      { label: "Dayhike guide fee", value: "1,000 PHP" },
      { label: "Overnight guide fee", value: "1,500 PHP" },
    ],
  },
  {
    id: "dayhike",
    eyebrow: "Dayhike Package",
    title: "Tapulao express ascent",
    body:
      "A single-day summit push for conditioned hikers who want a focused itinerary and controlled turnaround plan.",
    pairs: [
      { label: "Guide fee", value: "1,000 PHP" },
      { label: "Overtime", value: "100 PHP/hour after 6:00 PM" },
      { label: "Includes", value: "Briefing, pace checks, descent support" },
    ],
  },
  {
    id: "overnight",
    eyebrow: "Overnight Package",
    title: "Summit camp experience",
    body:
      "Split the climb into two days with campsite recovery and a weather-timed summit push before descent.",
    pairs: [
      { label: "Guide fee", value: "1,500 PHP" },
      { label: "Duration", value: "2 days / 1 night" },
      { label: "Includes", value: "Camp pacing, summit timing, safe exit plan" },
    ],
  },
];

export default function ToursMobileCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const maxIndex = slides.length - 1;
  const progressLabel = useMemo(
    () => `${activeIndex + 1} / ${slides.length}`,
    [activeIndex]
  );

  const goPrev = () => setActiveIndex((value) => Math.max(0, value - 1));
  const goNext = () => setActiveIndex((value) => Math.min(maxIndex, value + 1));

  return (
    <div className="tours-mobile-carousel" aria-label="Tours and packages pages">
      <div className="tours-mobile-viewport">
        <div
          className="tours-mobile-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {slides.map((slide) => (
            <article key={slide.id} className="tours-mobile-slide card">
              <p className="eyebrow">{slide.eyebrow}</p>
              <h3>{slide.title}</h3>
              <p>{slide.body}</p>

              {slide.pairs ? (
                <ul className="quick-list tours-mobile-list">
                  {slide.pairs.map((pair) => (
                    <li key={pair.label}>
                      <strong>{pair.label}</strong>
                      <span>{pair.value}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </div>

      <div className="tours-mobile-controls">
        <button
          type="button"
          className="tours-mobile-btn"
          onClick={goPrev}
          disabled={activeIndex === 0}
          aria-label="Previous tours page"
        >
          Prev
        </button>
        <span className="tours-mobile-progress">{progressLabel}</span>
        <button
          type="button"
          className="tours-mobile-btn"
          onClick={goNext}
          disabled={activeIndex === maxIndex}
          aria-label="Next tours page"
        >
          Next
        </button>
      </div>
    </div>
  );
}
