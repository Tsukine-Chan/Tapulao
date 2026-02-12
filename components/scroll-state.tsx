"use client";

import { useEffect } from "react";

export default function ScrollState() {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 681px)");
    const revealThreshold = 160;
    const revealDuration = 700;
    let accumulated = 0;
    let unlocked = false;
    let hasLeftTop = false;
    let revealInProgress = false;
    let revealTimeout: number | null = null;
    let touchStartY = 0;

    const setUnlocked = (value: boolean) => {
      unlocked = value;
      document.body.classList.toggle("has-scrolled", value);
    };

    const shouldLock = () =>
      mediaQuery.matches && window.scrollY <= 2 && (!unlocked || revealInProgress);

    const finishReveal = () => {
      revealInProgress = false;
      if (revealTimeout) {
        window.clearTimeout(revealTimeout);
        revealTimeout = null;
      }
    };

    const startReveal = () => {
      if (unlocked) {
        return;
      }
      setUnlocked(true);
      revealInProgress = true;
      if (revealTimeout) {
        window.clearTimeout(revealTimeout);
      }
      revealTimeout = window.setTimeout(() => {
        revealInProgress = false;
      }, revealDuration);
    };

    const tryUnlock = () => {
      if (accumulated >= revealThreshold) {
        startReveal();
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (!shouldLock()) {
        return;
      }
      event.preventDefault();
      if (event.deltaY <= 0) {
        return;
      }
      accumulated += event.deltaY;
      tryUnlock();
    };

    const onTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!shouldLock()) {
        return;
      }
      const currentY = event.touches[0]?.clientY ?? 0;
      const delta = touchStartY - currentY;
      touchStartY = currentY;
      event.preventDefault();
      if (Math.abs(delta) < 2) {
        return;
      }
      if (delta <= 0) {
        return;
      }
      accumulated += delta;
      tryUnlock();
    };

    const onScroll = () => {
      if (!mediaQuery.matches) {
        return;
      }
      if (revealInProgress && window.scrollY > 0) {
        window.scrollTo({ top: 0 });
        return;
      }
      if (window.scrollY > 40) {
        hasLeftTop = true;
        if (!unlocked) {
          setUnlocked(true);
        }
        return;
      }
      if (window.scrollY <= 2 && hasLeftTop) {
        accumulated = 0;
        hasLeftTop = false;
        finishReveal();
        setUnlocked(false);
      }
    };

    const syncState = () => {
      accumulated = 0;
      hasLeftTop = false;
      finishReveal();
      if (!mediaQuery.matches) {
        setUnlocked(true);
        return;
      }
      if (window.scrollY > 40) {
        hasLeftTop = true;
        setUnlocked(true);
      } else {
        setUnlocked(false);
      }
    };

    syncState();
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    mediaQuery.addEventListener("change", syncState);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("scroll", onScroll);
      mediaQuery.removeEventListener("change", syncState);
      finishReveal();
      document.body.classList.remove("has-scrolled");
    };
  }, []);

  return null;
}
