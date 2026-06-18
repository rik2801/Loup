import { motion } from "framer-motion";
import { whatWeDo } from "../data/content";

const cardStyles = {
  design: {
    base: "border-loup-lavender/25 bg-gradient-to-b from-loup-lavender-soft/70 via-white to-loup-blush",
    hover: "hover:border-loup-lavender/45 hover:from-loup-lavender-soft hover:shadow-[0_24px_48px_-12px_rgba(139,124,246,0.18)]",
    title: "text-loup-lavender",
    number: "text-loup-lavender/10",
    dot: "bg-loup-lavender",
  },
  product: {
    base: "border-loup-blue/20 bg-gradient-to-b from-loup-blue/[0.07] via-white to-loup-blush",
    hover: "hover:border-loup-blue/35 hover:from-loup-blue/[0.12] hover:shadow-[0_24px_48px_-12px_rgba(13,77,255,0.15)]",
    title: "text-loup-blue",
    number: "text-loup-blue/10",
    dot: "bg-loup-blue",
  },
  tech: {
    base: "border-stone-300/60 bg-gradient-to-b from-stone-100/80 via-white to-loup-blush",
    hover: "hover:border-stone-400/50 hover:from-stone-100 hover:shadow-[0_24px_48px_-12px_rgba(68,64,60,0.12)]",
    title: "text-stone-700",
    number: "text-stone-400/30",
    dot: "bg-stone-500",
  },
};

export default function WhatWeDo() {
  return (
    <section
      id="what-we-do"
      className="relative overflow-hidden bg-loup-blush-dark/40 section-padding"
    >
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-2xl text-center sm:mb-16"
        >
          <h2 className="font-editorial text-[clamp(2.5rem,5vw,4rem)] font-normal tracking-[-0.02em] text-loup-navy">
            What we do.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-loup-muted sm:text-base">
            Three disciplines. One standard of craft.
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
          {whatWeDo.map((item, i) => {
            const style = cardStyles[item.id];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className={`group relative flex min-h-[28rem] flex-col overflow-hidden rounded-2xl border p-8 transition-all duration-500 sm:min-h-[32rem] sm:p-9 ${style.base} ${style.hover}`}
              >
                <span
                  className={`pointer-events-none absolute -right-2 -top-6 font-display text-[7rem] font-bold leading-none ${style.number}`}
                  aria-hidden="true"
                >
                  {item.number}
                </span>

                <div className="relative mt-auto">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-loup-muted">
                    Discipline {item.number}
                  </span>
                  <h3
                    className={`mt-3 font-editorial text-4xl font-normal tracking-[-0.02em] sm:text-5xl ${style.title}`}
                  >
                    {item.title}
                  </h3>

                  <ul className="mt-8 space-y-3.5 border-t border-black/[0.06] pt-8">
                    {item.roles.map((role) => (
                      <li
                        key={role}
                        className="flex items-center gap-3 text-base font-medium text-loup-navy/85"
                      >
                        <span
                          className={`h-1 w-1 shrink-0 rounded-full ${style.dot}`}
                        />
                        {role}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
