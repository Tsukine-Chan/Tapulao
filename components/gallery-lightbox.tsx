"use client";

import { useEffect, useRef, useState } from "react";

type GalleryItem = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  span: string;
  variant?: "wide" | "tall";
  delay: string;
};

const galleryItems: GalleryItem[] = [
  {
    id: "ridge-light",
    title: "Ridge light",
    subtitle: "Dawn approach",
    image: "/images/tapulao-01.jpg",
    span: "span 7",
    variant: "wide",
    delay: "0.15s",
  },
  {
    id: "pine-corridor",
    title: "Pine corridor",
    subtitle: "Cooling shade",
    image: "/images/tapulao-02.jpg",
    span: "span 5",
    variant: "tall",
    delay: "0.2s",
  },
  {
    id: "mossy-floor",
    title: "Mossy floor",
    subtitle: "Soft underfoot",
    image: "/images/tapulao-03.jpg",
    span: "span 4",
    delay: "0.25s",
  },
  {
    id: "cloud-sea",
    title: "Cloud sea",
    subtitle: "Summit reward",
    image: "/images/tapulao-04.jpg",
    span: "span 8",
    variant: "wide",
    delay: "0.3s",
  },
  {
    id: "ridge-camp",
    title: "Ridge camp",
    subtitle: "Golden hour",
    image: "/images/tapulao-05.jpg",
    span: "span 5",
    delay: "0.35s",
  },
  {
    id: "fog-line",
    title: "Fog line",
    subtitle: "Quiet ascent",
    image: "/images/tapulao-06.jpg",
    span: "span 7",
    delay: "0.4s",
  },
];

export default function GalleryLightbox() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeItem = activeIndex !== null ? galleryItems[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }
    };
    const closeOnScrollIntent = () => {
      setActiveIndex(null);
    };

    document.addEventListener("keydown", handleKey);
    window.addEventListener("wheel", closeOnScrollIntent, { passive: true });
    window.addEventListener("touchmove", closeOnScrollIntent, { passive: true });
    window.addEventListener("scroll", closeOnScrollIntent, { passive: true });

    return () => {
      document.removeEventListener("keydown", handleKey);
      window.removeEventListener("wheel", closeOnScrollIntent);
      window.removeEventListener("touchmove", closeOnScrollIntent);
      window.removeEventListener("scroll", closeOnScrollIntent);
    };
  }, [activeIndex]);

  useEffect(() => {
    const centerFirst = () => {
      const container = scrollRef.current;
      if (!container || container.scrollWidth <= container.clientWidth) {
        return;
      }
      scrollToIndex(0);
    };

    let frameId = 0;
    let secondFrameId = 0;
    frameId = window.requestAnimationFrame(() => {
      secondFrameId = window.requestAnimationFrame(centerFirst);
    });

    window.addEventListener("resize", centerFirst);
    return () => {
      window.removeEventListener("resize", centerFirst);
      window.cancelAnimationFrame(frameId);
      window.cancelAnimationFrame(secondFrameId);
    };
  }, []);

  const scrollToIndex = (index: number) => {
    const container = scrollRef.current;
    const item = itemRefs.current[index];
    if (!container || !item) {
      return;
    }

    const targetLeft =
      item.offsetLeft - (container.clientWidth - item.clientWidth) / 2;
    container.scrollTo({ left: targetLeft, behavior: "smooth" });
  };

  const getCenteredIndex = () => {
    const container = scrollRef.current;
    if (!container) {
      return 0;
    }
    const center = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    itemRefs.current.forEach((item, index) => {
      if (!item) {
        return;
      }
      const itemCenter = item.offsetLeft + item.clientWidth / 2;
      const distance = Math.abs(itemCenter - center);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    return closestIndex;
  };

  const handleScroll = (direction: "prev" | "next") => {
    const currentIndex = getCenteredIndex();
    const nextIndex =
      direction === "next"
        ? Math.min(currentIndex + 1, galleryItems.length - 1)
        : Math.max(currentIndex - 1, 0);
    scrollToIndex(nextIndex);
  };

  return (
    <>
      <div className="gallery-carousel">
        <button
          type="button"
          className="carousel-arrow left"
          aria-label="Scroll gallery left"
          onClick={() => handleScroll("prev")}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            focusable="false"
          >
            <path d="M14.5 5.5L8.5 12L14.5 18.5" />
          </svg>
        </button>
        <div className="gallery-grid" ref={scrollRef} id="gallery-carousel">
          {galleryItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-item ${item.variant ?? ""} reveal`}
              style={{
                gridColumn: item.span,
                backgroundImage: `url("${item.image}")`,
                animationDelay: item.delay,
              }}
              ref={(node) => {
                itemRefs.current[index] = node;
              }}
              onClick={() => setActiveIndex(index)}
              aria-label={`Open image: ${item.title}`}
            />
          ))}
        </div>
        <button
          type="button"
          className="carousel-arrow right"
          aria-label="Scroll gallery right"
          onClick={() => handleScroll("next")}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            focusable="false"
          >
            <path d="M9.5 5.5L15.5 12L9.5 18.5" />
          </svg>
        </button>
      </div>

      <div
        className={`lightbox${activeItem ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={activeItem ? "false" : "true"}
        onClick={() => setActiveIndex(null)}
        onWheel={() => setActiveIndex(null)}
        onTouchMove={() => setActiveIndex(null)}
      >
        <div className="lightbox-panel" onClick={(event) => event.stopPropagation()}>
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setActiveIndex(null)}
            aria-label="Close image dialog"
          >
            Close
          </button>
          {activeItem ? (
            <figure className="lightbox-figure">
              <img
                className="lightbox-image"
                src={activeItem.image}
                alt={`${activeItem.title} - ${activeItem.subtitle}`}
                loading="eager"
                decoding="async"
              />
              <figcaption className="lightbox-caption">
                <span>{activeItem.subtitle}</span>
                <strong>{activeItem.title}</strong>
              </figcaption>
            </figure>
          ) : null}
        </div>
      </div>
    </>
  );
}
