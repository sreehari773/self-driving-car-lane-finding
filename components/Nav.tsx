"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { label: "Experience", id: "promise" },
  { label: "The Synque Seven", id: "synque-seven" },
  { label: "Membership", id: "membership" },
  { label: "Reserve", id: "reserve" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "py-3 bg-obsidian/90 backdrop-blur-md border-b border-gold/10"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-serif text-ivory tracking-[0.45em] text-sm font-light hover:text-gold transition-colors duration-500"
          aria-label="Scroll to top"
        >
          SYNQUE
        </button>

        <nav className="hidden md:flex items-center gap-10" aria-label="Main navigation">
          {links.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-ivory/50 hover:text-ivory/90 text-[10px] tracking-[0.18em] uppercase transition-colors duration-500 font-sans"
            >
              {label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => scrollTo("reserve")}
          className="text-[10px] tracking-[0.18em] uppercase text-gold border border-gold/40 px-5 py-2 hover:bg-gold/8 hover:border-gold/80 transition-all duration-500 font-sans"
        >
          Reserve
        </button>
      </div>
    </motion.header>
  );
}
