import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "../data/content";
import Logo from "./Logo";

export default function Header({ showChrome = true }) {
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      setOverHero(y < window.innerHeight * 0.75);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onHero = overHero && !mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        onHero
          ? "border-b border-transparent bg-transparent"
          : scrolled || mobileOpen
            ? "border-b border-loup-border bg-white/90 shadow-sm backdrop-blur-xl"
            : "border-b border-transparent bg-loup-blush/60 backdrop-blur-sm"
      }`}
    >
      <div className="container-wide flex items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-12">
        <div className="inline-flex min-h-9 min-w-[100px] items-center sm:min-h-10">
          <div
            id="header-logo-slot"
            className="pointer-events-none opacity-0"
            aria-hidden="true"
          >
            <Logo protect variant={onHero ? "light" : "navy"} size="lg" />
          </div>
        </div>

        <div
          className={`ml-auto flex items-center gap-6 transition-opacity duration-500 ${
            showChrome ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-hidden={!showChrome}
        >
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  onHero
                    ? "text-white/90 hover:bg-white/10 hover:text-white"
                    : "text-loup-navy/80 hover:bg-loup-blue/5 hover:text-loup-blue"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
          type="button"
          className={`flex h-10 w-10 items-center justify-center rounded-lg transition-all lg:hidden ${
            showChrome ? "opacity-100" : "pointer-events-none opacity-0"
          } ${
            onHero
              ? "border border-white/30 text-white hover:bg-white/10"
              : "border border-loup-border bg-white text-loup-navy hover:border-loup-blue/30"
          }`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-hidden={!showChrome}
          tabIndex={showChrome ? 0 : -1}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && showChrome && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-loup-border bg-white lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-lg px-3 py-3 text-base font-semibold text-loup-navy/85 transition-colors hover:bg-loup-blue/5 hover:text-loup-blue"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
