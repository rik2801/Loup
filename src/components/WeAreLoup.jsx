import { motion } from "framer-motion";

export default function WeAreLoup() {
  return (
    <section id="about" className="bg-loup-blush section-padding">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto flex max-w-2xl flex-col items-center text-center"
        >
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-loup-blue/50" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-loup-blue">
              About
            </span>
            <span className="h-px w-10 bg-loup-blue/50" />
          </div>

          <h2 className="mt-8 font-editorial text-[clamp(2.5rem,6vw,4.5rem)] font-normal leading-tight tracking-[-0.03em] text-loup-navy">
            We are <span className="text-loup-blue">Loup.</span>
          </h2>

          <p className="mt-8 text-lg leading-[1.75] text-loup-navy/80 sm:text-xl">
            We are a specialist staffing agency that is proud to partner with
            some of the world&apos;s leading brands.
          </p>

          <p className="mt-6 text-lg leading-[1.75] text-loup-muted sm:text-xl">
            We are just as proud to provide career, and sometimes life changing
            opportunities to our extraordinary talent base.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
