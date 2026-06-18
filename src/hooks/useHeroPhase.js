import { useState, useEffect, useCallback, useRef } from "react";

export const HERO_PHASE = {
  APPEAR: "appear",
  FLOAT: "float",
  ANCHORING: "anchoring",
  CONTENT: "content",
  UNLOCKED: "unlocked",
};

const isReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useHeroPhase() {
  const [phase, setPhase] = useState(() =>
    isReducedMotion() ? HERO_PHASE.UNLOCKED : HERO_PHASE.APPEAR,
  );
  const [videoReady, setVideoReady] = useState(false);
  const scrollTriggered = useRef(false);

  const onVideoReady = useCallback(() => {
    setVideoReady(true);
  }, []);

  // Logo appears 1s after video is ready
  useEffect(() => {
    if (!videoReady || phase !== HERO_PHASE.APPEAR) return;
    const timer = setTimeout(() => setPhase(HERO_PHASE.FLOAT), 1000);
    return () => clearTimeout(timer);
  }, [videoReady, phase]);

  const onLogoAnchored = useCallback(() => {
    setPhase(HERO_PHASE.CONTENT);
  }, []);

  const onContentRevealed = useCallback(() => {
    setPhase(HERO_PHASE.UNLOCKED);
    scrollTriggered.current = false;
  }, []);

  // Lock scroll during intro sequence only
  useEffect(() => {
    if (phase === HERO_PHASE.UNLOCKED) {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const advanceOnScroll = () => {
      if (phase !== HERO_PHASE.FLOAT || scrollTriggered.current) return;
      scrollTriggered.current = true;
      setPhase(HERO_PHASE.ANCHORING);
    };

    const onWheel = (e) => {
      e.preventDefault();
      if (phase === HERO_PHASE.FLOAT && e.deltaY > 0) {
        advanceOnScroll();
      }
    };

    let touchStartY = 0;

    const onTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      e.preventDefault();
    };

    const onTouchEnd = (e) => {
      const delta = touchStartY - e.changedTouches[0].clientY;
      if (phase === HERO_PHASE.FLOAT && delta > 48) {
        advanceOnScroll();
      }
    };

    const onKeyDown = (e) => {
      if (
        phase === HERO_PHASE.FLOAT &&
        (e.key === "ArrowDown" || e.key === " " || e.key === "PageDown")
      ) {
        e.preventDefault();
        advanceOnScroll();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [phase]);

  const showContent =
    phase === HERO_PHASE.CONTENT || phase === HERO_PHASE.UNLOCKED;
  const showChrome =
    phase === HERO_PHASE.ANCHORING ||
    phase === HERO_PHASE.CONTENT ||
    phase === HERO_PHASE.UNLOCKED;

  const showScrollHint = phase === HERO_PHASE.FLOAT;

  return {
    phase,
    showContent,
    showChrome,
    showScrollHint,
    isUnlocked: phase === HERO_PHASE.UNLOCKED,
    onVideoReady,
    onLogoAnchored,
    onContentRevealed,
  };
}
