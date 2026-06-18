import { motion } from "framer-motion";
import { formLinks } from "../data/content";

export default function FinalCTA() {
  return (
    <section id="contact" className="relative overflow-hidden bg-loup-blush section-padding">
      <div className="pointer-events-none absolute inset-0 grid-canvas-fine opacity-60" />
      <motion.div
        className="pointer-events-none absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-loup-blue/10 blur-3xl"
        animate={{ x: [0, 24, 0], y: [0, -16, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -right-16 top-1/4 h-56 w-56 rounded-full bg-loup-lavender/15 blur-3xl"
        animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-wide relative">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-loup-blue/40" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-loup-blue">
              Get started
            </span>
            <span className="h-px w-10 bg-loup-blue/40" />
          </div>

          <h2 className="font-editorial text-[clamp(2.5rem,6vw,4.5rem)] font-normal leading-[1.05] tracking-[-0.03em] text-loup-navy">
            Let&apos;s Find Your
            <br className="sm:hidden" /> Focus Together.
          </h2>

          <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row sm:gap-5">
            <a
              href={formLinks.talent}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-loup-blue px-9 py-4 text-base font-semibold text-white transition-all hover:bg-loup-blue-deep hover:shadow-[0_8px_24px_-4px_rgba(13,77,255,0.4)]"
            >
              Help Me Find Talent
            </a>
            <a
              href={formLinks.work}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-loup-navy/12 bg-white/80 px-9 py-4 text-base font-semibold text-loup-navy backdrop-blur-sm transition-all hover:border-loup-blue/30 hover:text-loup-blue"
            >
              Help Me Find Work
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
