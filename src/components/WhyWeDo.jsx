import { motion } from "framer-motion";
import { people, peopleGridSlots } from "../data/content";

function PersonTile({ person, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.03 }}
      className="group relative aspect-square w-full overflow-hidden rounded-2xl"
    >
      <img
        src={person.image}
        alt={person.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-loup-navy/90 via-loup-navy/25 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <p className="font-display text-sm font-bold text-white drop-shadow-sm">
          {person.name}
        </p>
        <p className="mt-1 text-xs font-semibold tracking-wide text-white/90 drop-shadow-sm">
          {person.category}
        </p>
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-3 transition-opacity duration-300 group-hover:opacity-0 sm:p-4">
        <p className="text-xs font-semibold text-white drop-shadow-md">
          {person.name}
        </p>
      </div>
    </motion.div>
  );
}

function YouTile({ index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.03 }}
      className="group relative aspect-square w-full overflow-hidden rounded-2xl"
    >
      <div className="absolute inset-0 bg-loup-blue/30 blur-2xl" />
      <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-loup-blue to-loup-blue-deep shadow-lg shadow-loup-blue/20 transition-transform duration-500 group-hover:scale-[1.02]">
        <p className="font-editorial text-4xl font-normal text-white sm:text-5xl">
          You!
        </p>
        <p className="mt-2 text-sm font-medium text-white/75">Could be next</p>
      </div>
    </motion.div>
  );
}

export default function WhyWeDo() {
  return (
    <section id="why-we-do" className="bg-loup-blush section-padding">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-2xl text-center sm:mb-16"
        >
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-loup-blue/50" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-loup-blue">
              Our people
            </span>
            <span className="h-px w-10 bg-loup-blue/50" />
          </div>
          <h2 className="mt-5 font-editorial text-[clamp(2.5rem,5vw,3.75rem)] font-normal leading-tight tracking-[-0.02em] text-loup-navy">
            Why we do it.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-loup-muted sm:text-xl">
            Our why is our people. Spanning across almost all states, our talent
            is our differentiator and our motivation. Below is just a tiny
            sample of some of the incredible humans we have been lucky to work
            with.
          </p>
        </motion.div>

        <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
          {peopleGridSlots.map((slot, index) =>
            slot === "you" ? (
              <YouTile key="you" index={index} />
            ) : (
              <PersonTile
                key={people[slot].name}
                person={people[slot]}
                index={index}
              />
            ),
          )}
        </div>
      </div>
    </section>
  );
}
