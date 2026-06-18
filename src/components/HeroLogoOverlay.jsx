import { motion } from "framer-motion";
import { useRef, useEffect, useLayoutEffect, useState } from "react";
import Logo from "./Logo";
import { HERO_PHASE } from "../hooks/useHeroPhase";
import { protectMediaHandlers } from "../utils/protectMedia";

const blockMediaMenu = (e) => e.preventDefault();

const ease = [0.22, 1, 0.36, 1];
const HERO_WIDTH_RATIO = 0.6;

function measureLogoWidths() {
  const hero = window.innerWidth * HERO_WIDTH_RATIO;
  const slot = document.getElementById("header-logo-slot");
  const header = slot?.getBoundingClientRect().width ?? 100;
  return { hero, header };
}

function measureAnchor() {
  const slot = document.getElementById("header-logo-slot");
  if (!slot) return { x: 72, y: 36 };
  const rect = slot.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

function useHeaderMetrics(phase) {
  const [metrics, setMetrics] = useState({
    hero: 300,
    header: 100,
    anchor: { x: 72, y: 36 },
  });

  useLayoutEffect(() => {
    const update = () => {
      const { hero, header } = measureLogoWidths();
      setMetrics({ hero, header, anchor: measureAnchor() });
    };

    update();

    window.addEventListener("resize", update);
    const slot = document.getElementById("header-logo-slot");
    const observer = slot ? new ResizeObserver(update) : null;
    observer?.observe(slot);

    return () => {
      window.removeEventListener("resize", update);
      observer?.disconnect();
    };
  }, [phase]);

  return metrics;
}

export default function HeroLogoOverlay({
  phase,
  logoAtHeader,
  onLogoAnchored,
}) {
  const anchoredRef = useRef(false);
  const metrics = useHeaderMetrics(phase);
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setOverHero(window.scrollY < window.innerHeight * 0.75);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const centerPose = {
    left: "50%",
    top: "50%",
    x: "-50%",
    y: "-50%",
    width: metrics.hero,
    opacity: phase === HERO_PHASE.APPEAR ? 0 : 1,
  };

  const headerPose = {
    left: metrics.anchor.x,
    top: metrics.anchor.y,
    x: "-50%",
    y: "-50%",
    width: metrics.header,
    opacity: 1,
  };

  useEffect(() => {
    if (phase === HERO_PHASE.ANCHORING) anchoredRef.current = false;
    if (phase === HERO_PHASE.FLOAT) anchoredRef.current = false;
  }, [phase]);

  const isTransitioning = phase === HERO_PHASE.ANCHORING;
  const isInteractive =
    phase === HERO_PHASE.CONTENT || phase === HERO_PHASE.UNLOCKED;

  return (
    <motion.a
      href="#"
      aria-label="Loup home"
      className={`hero-protected-media fixed z-[70] block select-none ${
        isInteractive ? "pointer-events-auto" : "pointer-events-none"
      }`}
      onContextMenu={blockMediaMenu}
      {...protectMediaHandlers}
      initial={false}
      animate={logoAtHeader ? headerPose : centerPose}
      transition={{
        duration: isTransitioning ? 1.1 : phase === HERO_PHASE.FLOAT ? 0.7 : 0.35,
        ease,
      }}
      onAnimationComplete={() => {
        if (phase === HERO_PHASE.ANCHORING && !anchoredRef.current) {
          anchoredRef.current = true;
          onLogoAnchored();
        }
      }}
    >
      <motion.div
        className="w-full"
        animate={
          phase === HERO_PHASE.FLOAT ? { y: [0, -12, 0] } : { y: 0 }
        }
        transition={
          phase === HERO_PHASE.FLOAT
            ? { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.3 }
        }
      >
        <Logo
          protect
          variant={overHero ? "light" : "navy"}
          size="custom"
          className="h-auto w-full max-w-none transition-[filter] duration-500"
        />
      </motion.div>
    </motion.a>
  );
}
