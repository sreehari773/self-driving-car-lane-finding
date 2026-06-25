"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    if (!prefersReduced && !isMobile) {
      setShowVideo(true);
    }
  }, []);

  const scrollToReserve = () => {
    document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background — video on desktop, poster fallback on mobile / reduced-motion */}
      {showVideo ? (
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          loop
          preload="metadata"
          poster="/hero-poster.jpg"
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
        >
          <source src="/hero.webm" type="video/webm" />
          <source src="/hero.mp4" type="video/mp4" />
        </video>
      ) : (
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: "url('/hero-poster.jpg')" }}
          role="img"
          aria-label="SYNQUE hero image"
        />
      )}

      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-obsidian/75 via-obsidian/45 to-obsidian pointer-events-none"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Wordmark */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-14"
        >
          <span className="font-serif text-ivory tracking-[0.55em] text-base font-light">
            SYNQUE
          </span>
        </motion.div>

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.35 }}
          className="text-gold text-[10px] tracking-[0.35em] uppercase mb-8 font-sans"
        >
          Launching soon · Mumbai
        </motion.p>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-serif text-[clamp(2.8rem,8vw,6rem)] text-ivory font-light leading-[1.05] mb-8 tracking-tight"
        >
          Be your own
          <br />
          celebrity.
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.85 }}
          className="text-ivory/65 text-lg md:text-xl font-sans font-light mb-4 max-w-lg mx-auto leading-relaxed"
        >
          A stylist who knows you. A wardrobe that never repeats.
        </motion.p>

        {/* Quiet editorial line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.1 }}
          className="text-ivory/35 text-sm font-sans font-light italic mb-14 max-w-sm mx-auto"
        >
          Your wardrobe should introduce you before you speak.
        </motion.p>

        {/* CTA group */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3 }}
          className="flex flex-col items-center gap-5"
        >
          <button
            onClick={scrollToReserve}
            className="group text-[11px] tracking-[0.22em] uppercase text-obsidian bg-gold px-10 py-4 font-sans font-medium hover:bg-gold-glow transition-all duration-700"
          >
            Reserve your founding membership
          </button>

          {/* Static counter — TODO make dynamic */}
          <p className="text-ivory/25 text-[10px] tracking-[0.22em] uppercase font-sans">
            100 founding memberships · Mumbai
          </p>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 2.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      >
        <div className="w-px h-14 bg-gradient-to-b from-gold/50 to-transparent animate-pulse mx-auto" />
      </motion.div>
    </section>
  );
}
