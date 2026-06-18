import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, MessageCircle } from "lucide-react";
import {
  instagramPosts,
  instagramHandle,
  instagramUrl,
} from "../data/content";

function InstagramIcon({ size = 18, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function formatCount(n) {
  return n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k` : `${n}`;
}

function InstagramPostCard({ post }) {
  return (
    <a
      href={instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-card
      className="group flex w-[min(82vw,300px)] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_4px_24px_rgba(11,18,32,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(11,18,32,0.12)] sm:w-[calc(50%-0.625rem)] md:w-[calc(33.333%-0.833rem)] lg:w-[calc(25%-0.9375rem)]"
    >
      <div className="flex items-center justify-between border-b border-black/[0.05] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-loup-blue via-loup-lavender to-orange-400 p-[2px]">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-white text-[10px] font-bold text-loup-navy">
              L
            </div>
          </div>
          <span className="text-sm font-semibold text-loup-navy">
            {instagramHandle}
          </span>
        </div>
        <InstagramIcon size={18} className="text-loup-navy/70" />
      </div>

      <div className="relative aspect-square overflow-hidden bg-loup-blush">
        <img
          src={post.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col px-4 py-3.5">
        <div className="flex items-center gap-4 text-loup-navy">
          <span className="flex items-center gap-1.5 text-sm font-semibold">
            <Heart size={18} strokeWidth={2} aria-hidden="true" />
            {formatCount(post.likes)}
          </span>
          <span className="flex items-center gap-1.5 text-sm font-semibold">
            <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
            {post.comments}
          </span>
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-loup-navy/85">
          <span className="font-semibold text-loup-navy">{instagramHandle}</span>{" "}
          {post.caption}
        </p>

        <p className="mt-auto pt-3 text-[11px] font-medium uppercase tracking-wide text-loup-muted">
          {post.date}
        </p>
      </div>
    </a>
  );
}

export default function FollowUs() {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanPrev(scrollLeft > 8);
    setCanNext(scrollLeft < scrollWidth - clientWidth - 8);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateArrows();
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows]);

  const scroll = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("[data-card]");
    const gap = 20;
    const amount = card ? card.getBoundingClientRect().width + gap : 320;
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden bg-loup-blush section-padding">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-3 text-center"
        >
          <h2 className="font-editorial text-[clamp(2rem,4vw,3rem)] font-normal tracking-[-0.02em] text-loup-navy">
            Follow Us.
          </h2>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-loup-blue transition-colors hover:text-loup-blue-deep"
          >
            <InstagramIcon size={16} />
            {instagramHandle}
          </a>
        </motion.div>

        <div className="relative mt-10">
          <button
            type="button"
            onClick={() => scroll(-1)}
            disabled={!canPrev}
            aria-label="Previous posts"
            className="absolute -left-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-loup-border bg-white text-loup-navy shadow-md transition-all hover:border-loup-blue/30 hover:text-loup-blue disabled:pointer-events-none disabled:opacity-30 sm:flex lg:-left-5"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            onClick={() => scroll(1)}
            disabled={!canNext}
            aria-label="Next posts"
            className="absolute -right-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-loup-border bg-white text-loup-navy shadow-md transition-all hover:border-loup-blue/30 hover:text-loup-blue disabled:pointer-events-none disabled:opacity-30 sm:flex lg:-right-5"
          >
            <ChevronRight size={22} />
          </button>

          <div
            ref={trackRef}
            className="flex gap-5 overflow-x-auto scroll-smooth pb-2 pl-1 pr-1 snap-x snap-mandatory scrollbar-hide sm:gap-5"
          >
            {instagramPosts.map((post) => (
              <InstagramPostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
