import { motion } from "framer-motion";
import { testimonials } from "../data/content";

export default function Testimonials() {
  return (
    <section
      id="stories"
      className="relative overflow-hidden bg-loup-electric section-padding text-white"
    >
      <div className="container-wide relative">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-5xl text-center sm:mb-20"
        >
          <h2 className="font-editorial text-[clamp(2.75rem,8vw,6rem)] font-normal leading-[0.95] tracking-[-0.03em]">
            Don&apos;t just take our word,
            <br />
            take theirs.
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3 lg:gap-7">
          {testimonials.map((item, i) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col rounded-[24px] bg-[#F8F5F2] p-8 text-loup-navy shadow-[0_8px_30px_rgba(11,18,32,0.12)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(11,18,32,0.18)] sm:p-9"
            >
              <span
                className="pointer-events-none font-editorial text-[5.5rem] leading-none text-loup-blue/25 sm:text-[6.5rem]"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <p className="-mt-6 flex-1 text-[1.05rem] leading-[1.72] text-loup-navy/90 sm:text-lg sm:leading-[1.75]">
                {item.quote}
              </p>

              <footer className="mt-8 border-t border-loup-navy/10 pt-6">
                <cite className="not-italic">
                  <p className="font-display text-xl font-bold tracking-tight text-loup-navy">
                    {item.name}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-loup-navy/75">
                    {item.role}
                  </p>
                  <p className="mt-1 text-sm font-medium text-loup-muted">
                    {item.company}
                  </p>
                </cite>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
