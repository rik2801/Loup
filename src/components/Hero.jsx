import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";
import { protectMediaHandlers } from "../utils/protectMedia";

const contentEase = [0.22, 1, 0.36, 1];
const blockMediaMenu = (e) => e.preventDefault();

export default function Hero({
  showContent = true,
  showScrollHint = false,
  isUnlocked = true,
  onVideoReady,
  onContentRevealed,
}) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const contentRevealedRef = useRef(false);
  const videoReadyFired = useRef(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {});

    const markReady = () => {
      if (videoReadyFired.current) return;
      videoReadyFired.current = true;
      onVideoReady?.();
    };

    if (video.readyState >= 3) {
      markReady();
      return;
    }

    video.addEventListener("canplay", markReady, { once: true });
    return () => video.removeEventListener("canplay", markReady);
  }, [onVideoReady]);

  useEffect(() => {
    if (!showContent) contentRevealedRef.current = false;
  }, [showContent]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-black text-white"
      onContextMenu={blockMediaMenu}
    >
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="hero-protected-media absolute inset-0 h-full w-full object-cover"
          src="/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          controls={false}
          controlsList="nodownload noplaybackrate noremoteplayback"
          disablePictureInPicture
          disableRemotePlayback
          {...protectMediaHandlers}
        />
        <div
          className="absolute inset-0 z-[1]"
          aria-hidden="true"
          onContextMenu={blockMediaMenu}
          onDragStart={blockMediaMenu}
        />
      </div>

      <div
        className={`pointer-events-none absolute inset-y-0 left-0 z-[5] w-full max-w-3xl bg-gradient-to-r from-black/65 via-black/25 to-transparent transition-opacity duration-700 ${
          showContent ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      />

      <motion.div
        style={{ y: isUnlocked ? contentY : 0 }}
        className="container-wide relative z-10 flex min-h-screen flex-col justify-end px-5 pb-24 pt-32 sm:justify-center sm:px-8 sm:pb-20 lg:px-12 lg:pb-24 lg:pt-36"
      >
        <motion.div
          className="hero-copy max-w-3xl sm:-ml-1 lg:-ml-2"
          initial={false}
          animate={
            showContent
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 28 }
          }
          transition={{ duration: 0.6, ease: contentEase }}
          onAnimationComplete={() => {
            if (showContent && !isUnlocked && !contentRevealedRef.current) {
              contentRevealedRef.current = true;
              onContentRevealed?.();
            }
          }}
          aria-hidden={!showContent}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/75 sm:text-xs">
            Design &bull; Product &bull; Engineering
          </p>

          <h1 className="mt-8 font-editorial text-[clamp(3.5rem,9vw,7rem)] font-normal leading-[0.9] tracking-[-0.03em] text-white">
            Product talent.
            <br />
            Matched with intent.
          </h1>

          <p className="mt-8 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
            Design, product, and engineering recruitment for teams that care
            about craft.
          </p>

          <div className={`mt-12 ${showContent ? "" : "pointer-events-none"}`}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 bg-white px-8 py-3.5 text-sm font-semibold tracking-wide text-loup-navy transition-all hover:bg-white/90"
              tabIndex={showContent ? 0 : -1}
            >
              Start a search
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>
      </motion.div>

      {showScrollHint && (
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex justify-center"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.5, delay: 1.6, ease: contentEase }}
          aria-hidden="true"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={28} strokeWidth={1.5} className="text-white/70" />
          </motion.div>
        </motion.div>
      )}

    </section>
  );
}
