"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface ScrollExpandMediaProps {
  mediaType?: "video" | "image";
  mediaSrc: string;
  posterSrc?: string;
  bgImageSrc: string;
  title?: string;
  date?: string;
  scrollToExpand?: string;
  textBlend?: boolean;
  overlay?: ReactNode;
  overlayClassName?: string;
  children?: ReactNode;
}

const ScrollExpandMedia = ({
  mediaType = "video",
  mediaSrc,
  posterSrc,
  bgImageSrc,
  title,
  date,
  scrollToExpand,
  textBlend,
  overlay,
  overlayClassName,
  children,
}: ScrollExpandMediaProps) => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showContent, setShowContent] = useState<boolean>(false);
  const [mediaFullyExpanded, setMediaFullyExpanded] =
    useState<boolean>(false);
  const [overlayVisible, setOverlayVisible] = useState<boolean>(false);
  const [isMobileState, setIsMobileState] = useState<boolean>(false);
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });
  const hasTriggeredRef = useRef<boolean>(false);
  const animationFrameRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number>(0);

  useEffect(() => {
    setScrollProgress(0);
    setShowContent(false);
    setMediaFullyExpanded(false);
    setOverlayVisible(false);
    hasTriggeredRef.current = false;
    if (animationFrameRef.current !== null) {
      window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  }, [mediaType, isMobileState]);

  useEffect(() => {
    document.body.classList.toggle("has-scrolled", showContent);
    return () => {
      document.body.classList.remove("has-scrolled");
    };
  }, [showContent]);

  useEffect(() => {
    if (!overlayVisible) {
      return;
    }
    document.body.classList.add("hero-overlay-transition");
    const timer = window.setTimeout(() => {
      document.body.classList.remove("hero-overlay-transition");
    }, 650);

    return () => {
      window.clearTimeout(timer);
      document.body.classList.remove("hero-overlay-transition");
    };
  }, [overlayVisible]);

  useEffect(() => {
    const pending = Boolean(overlay) && showContent && !overlayVisible;
    document.body.classList.toggle("hero-overlay-pending", pending);
    return () => {
      document.body.classList.remove("hero-overlay-pending");
    };
  }, [overlay, showContent, overlayVisible]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const startAnimation = () => {
      if (hasTriggeredRef.current) {
        return;
      }
      hasTriggeredRef.current = true;
      const durationMs = 1800;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setScrollProgress(eased);

        if (progress < 1) {
          animationFrameRef.current = window.requestAnimationFrame(tick);
        } else {
          animationFrameRef.current = null;
          setMediaFullyExpanded(true);
          setShowContent(true);
        }
      };

      animationFrameRef.current = window.requestAnimationFrame(tick);
    };

    const handleWheel = (event: WheelEvent) => {
      if (showContent && overlay && !overlayVisible) {
        if (event.deltaY > 0) {
          setOverlayVisible(true);
          event.preventDefault();
          event.stopPropagation();
          window.scrollTo(0, 0);
        }
        return;
      }
      if (mediaFullyExpanded) {
        return;
      }
      if (event.deltaY <= 0) {
        return;
      }
      startAnimation();
      event.preventDefault();
      event.stopPropagation();
      window.scrollTo(0, 0);
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length === 0) {
        return;
      }
      touchStartYRef.current = event.touches[0].clientY;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (showContent && overlay && !overlayVisible) {
        if (event.touches.length === 0) {
          return;
        }
        const touchY = event.touches[0].clientY;
        const deltaY = touchStartYRef.current - touchY;
        if (deltaY > 4) {
          setOverlayVisible(true);
          event.preventDefault();
          event.stopPropagation();
          window.scrollTo(0, 0);
        }
        return;
      }
      if (mediaFullyExpanded) {
        return;
      }
      if (event.touches.length === 0) {
        return;
      }
      const touchY = event.touches[0].clientY;
      const deltaY = touchStartYRef.current - touchY;
      if (deltaY <= 4) {
        return;
      }
      startAnimation();
      event.preventDefault();
      event.stopPropagation();
      window.scrollTo(0, 0);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (showContent && overlay && !overlayVisible) {
        const keys = ["ArrowDown", "PageDown", "Space", " "];
        if (keys.includes(event.key)) {
          setOverlayVisible(true);
          event.preventDefault();
          event.stopPropagation();
          window.scrollTo(0, 0);
        }
        return;
      }
      if (mediaFullyExpanded) {
        return;
      }
      const keys = ["ArrowDown", "PageDown", "Space", " "];
      if (keys.includes(event.key)) {
        startAnimation();
        event.preventDefault();
        event.stopPropagation();
        window.scrollTo(0, 0);
      }
    };

    const handleScroll = (): void => {
      if (!mediaFullyExpanded) {
        window.scrollTo(0, 0);
      }
    };

    const wheelListenerOptions: AddEventListenerOptions = {
      passive: false,
      capture: true,
    };
    const touchMoveListenerOptions: AddEventListenerOptions = {
      passive: false,
      capture: true,
    };
    const touchStartListenerOptions: AddEventListenerOptions = {
      passive: true,
      capture: true,
    };

    window.addEventListener("wheel", handleWheel, wheelListenerOptions);
    window.addEventListener(
      "touchstart",
      handleTouchStart,
      touchStartListenerOptions
    );
    window.addEventListener(
      "touchmove",
      handleTouchMove,
      touchMoveListenerOptions
    );
    window.addEventListener("keydown", handleKeyDown, true);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("wheel", handleWheel, wheelListenerOptions);
      window.removeEventListener(
        "touchstart",
        handleTouchStart,
        touchStartListenerOptions
      );
      window.removeEventListener(
        "touchmove",
        handleTouchMove,
        touchMoveListenerOptions
      );
      window.removeEventListener("keydown", handleKeyDown, true);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mediaFullyExpanded, overlay, overlayVisible, showContent]);

  useEffect(() => {
    const handleResize = (): void => {
      setIsMobileState(window.innerWidth < 768);
      setViewportSize({ width: window.innerWidth, height: window.innerHeight });
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const clampedProgress = Math.min(Math.max(scrollProgress, 0), 1);
  const startWidth = isMobileState ? 260 : 320;
  const startHeight = isMobileState ? 360 : 420;
  const targetWidth = viewportSize.width || (isMobileState ? 768 : 1280);
  const targetHeight = viewportSize.height || (isMobileState ? 720 : 820);
  const mediaWidth = startWidth + clampedProgress * (targetWidth - startWidth);
  const mediaHeight = startHeight + clampedProgress * (targetHeight - startHeight);
  const keepIntroTextCentered = Boolean(overlay) && !overlayVisible;
  const textTranslateX = keepIntroTextCentered
    ? 0
    : scrollProgress * (isMobileState ? 180 : 150);
  const maxRadius = isMobileState ? 14 : 18;
  const mediaRadius = `${Math.max(0, Math.round(maxRadius * (1 - clampedProgress)))}px`;
  const shadowOpacity = Math.max(0, 0.45 * (1 - clampedProgress));
  const mediaShadow =
    shadowOpacity > 0.02
      ? `0px 24px 55px rgba(8, 16, 13, ${shadowOpacity})`
      : "none";

  const firstWord = title ? title.split(" ")[0] : "";
  const restOfTitle = title ? title.split(" ").slice(1).join(" ") : "";

  return (
    <div
      className="scroll-expansion-hero transition-colors duration-700 ease-in-out overflow-x-hidden"
    >
      <section className="relative flex flex-col items-center justify-start min-h-dvh">
        <div className="relative w-full flex flex-col items-center min-h-dvh">
          <motion.div
            className="absolute inset-0 z-0 h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 - scrollProgress }}
            transition={{ duration: 0.1 }}
          >
            <Image
              src={bgImageSrc}
              alt="Background"
              width={1920}
              height={1080}
              className="w-screen h-screen"
              style={{
                objectFit: "cover",
                objectPosition: "center",
              }}
              priority
            />
            <div className="absolute inset-0 bg-[#0f221b]/35" />
          </motion.div>

          <div className="container mx-auto flex flex-col items-center justify-start relative z-10">
            <div className="flex flex-col items-center justify-center w-full h-dvh relative">
              <div
                className="absolute z-0 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-none overflow-hidden"
                style={{
                  width: `${mediaWidth}px`,
                  height: `${mediaHeight}px`,
                  maxWidth: "100vw",
                  maxHeight: "100dvh",
                  borderRadius: mediaRadius,
                  boxShadow: mediaShadow,
                }}
              >
                {mediaType === "video" ? (
                  mediaSrc.includes("youtube.com") ? (
                    <div className="relative w-full h-full pointer-events-none">
                      <iframe
                        width="100%"
                        height="100%"
                        src={
                          mediaSrc.includes("embed")
                            ? mediaSrc +
                              (mediaSrc.includes("?") ? "&" : "?") +
                              "autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1"
                            : mediaSrc.replace("watch?v=", "embed/") +
                              "?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1&playlist=" +
                              mediaSrc.split("v=")[1]
                        }
                        className="w-full h-full"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ borderRadius: mediaRadius }}
                      />
                      <div
                        className="absolute inset-0 z-10"
                        style={{ pointerEvents: "none" }}
                      ></div>

                      <motion.div
                        className="absolute inset-0 bg-[#0b1511]/40"
                        initial={{ opacity: 0.7 }}
                        animate={{ opacity: 0.6 - scrollProgress * 0.25 }}
                        transition={{ duration: 0.2 }}
                        style={{ borderRadius: mediaRadius }}
                      />
                    </div>
                  ) : (
                    <div className="relative w-full h-full pointer-events-none">
                      <video
                        src={mediaSrc}
                        poster={posterSrc}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        className="w-full h-full object-cover"
                        style={{ borderRadius: mediaRadius }}
                        controls={false}
                        disablePictureInPicture
                        disableRemotePlayback
                      />
                      <div
                        className="absolute inset-0 z-10"
                        style={{ pointerEvents: "none" }}
                      ></div>

                      <motion.div
                        className="absolute inset-0 bg-[#0b1511]/40"
                        initial={{ opacity: 0.7 }}
                        animate={{ opacity: 0.6 - scrollProgress * 0.25 }}
                        transition={{ duration: 0.2 }}
                        style={{ borderRadius: mediaRadius }}
                      />
                    </div>
                  )
                ) : (
                  <div className="relative w-full h-full">
                    <Image
                      src={mediaSrc}
                      alt={title || "Media content"}
                      width={1280}
                      height={720}
                      className="w-full h-full object-cover"
                      style={{ borderRadius: mediaRadius }}
                    />

                    <motion.div
                      className="absolute inset-0 bg-[#0b1511]/55"
                      initial={{ opacity: 0.7 }}
                      animate={{ opacity: 0.7 - scrollProgress * 0.3 }}
                      transition={{ duration: 0.2 }}
                      style={{ borderRadius: mediaRadius }}
                    />
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-5 z-10 flex flex-col items-center text-center gap-1 px-4 transition-none pointer-events-none">
                  {date && (
                    <p
                      className="text-lg md:text-xl text-[#f2c46c] font-medium tracking-[0.3em] uppercase"
                      style={{ transform: `translateX(-${textTranslateX}vw)` }}
                    >
                      {date}
                    </p>
                  )}
                  {scrollToExpand && (
                    <p
                      className="text-sm md:text-base text-[#f7f2e9] font-medium tracking-[0.24em] uppercase"
                      style={{ transform: `translateX(${textTranslateX}vw)` }}
                    >
                      {scrollToExpand}
                    </p>
                  )}
                </div>
              </div>

              <div
                className={`flex items-center justify-center text-center gap-4 w-full relative z-10 transition-none flex-col ${
                  textBlend ? "mix-blend-difference" : "mix-blend-normal"
                }`}
                style={{
                  opacity: overlayVisible ? 0 : 1,
                  transition: "opacity 0.35s ease",
                }}
              >
                <motion.h2
                  className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#f7f2e9] drop-shadow-[0_16px_32px_rgba(8,16,13,0.55)]"
                  style={{
                    transform: `translateX(-${textTranslateX}vw)`,
                    fontFamily: "var(--font-display)",
                  }}
                >
                  {firstWord}
                </motion.h2>
                <motion.h2
                  className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#f7f2e9] drop-shadow-[0_16px_32px_rgba(8,16,13,0.55)]"
                  style={{
                    transform: `translateX(${textTranslateX}vw)`,
                    fontFamily: "var(--font-display)",
                  }}
                >
                  {restOfTitle}
                </motion.h2>
              </div>

              {overlay ? (
                <div
                  className={`absolute inset-x-0 bottom-8 md:bottom-14 z-20 flex justify-center px-6 ${overlayClassName ?? ""}`}
                  style={{ pointerEvents: overlayVisible ? "auto" : "none" }}
                >
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: overlayVisible ? 1 : 0,
                      y: overlayVisible ? 0 : 16,
                    }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="w-full max-w-360"
                  >
                    {overlay}
                  </motion.div>
                </div>
              ) : null}
            </div>

            {children ? (
              <motion.section
                className="flex flex-col w-full px-8 py-10 md:px-16 lg:py-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: showContent ? 1 : 0 }}
                transition={{ duration: 0.7 }}
              >
                {children}
              </motion.section>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ScrollExpandMedia;
