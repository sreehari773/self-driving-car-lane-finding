"use client";

import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

export type WardrobeType = "signature" | "designer";

interface Props {
  selected: WardrobeType;
  onSelect: (type: WardrobeType) => void;
}

const MEMBER_SIGNATURE = 6999;
const MEMBER_DESIGNER = 11999;
const SAVINGS = MEMBER_DESIGNER - MEMBER_SIGNATURE;

export default function WardrobeSelector({ selected, onSelect }: Props) {
  return (
    <section className="py-36 px-6 border-t border-ivory/5">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <p className="eyebrow text-center mb-6">Your Wardrobe</p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] text-ivory font-light text-center mb-16 tracking-tight">
            Choose your edit.
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="grid md:grid-cols-2 gap-4">
            {/* Synque Signature */}
            <button
              onClick={() => onSelect("signature")}
              className={`relative text-left p-10 border transition-all duration-700 ${
                selected === "signature"
                  ? "border-gold/70 bg-gold/4"
                  : "border-ivory/10 hover:border-gold/25"
              }`}
            >
              {selected === "signature" && (
                <motion.div
                  layoutId="wardrobe-ring"
                  className="absolute inset-0 border border-gold/60 pointer-events-none"
                  transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
                />
              )}

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-7">
                  <div>
                    <p className="font-serif text-ivory text-xl font-light leading-snug">
                      Synque Signature
                    </p>
                    <p className="text-ivory/35 text-[11px] font-sans tracking-[0.1em] uppercase mt-1.5">
                      House-curated
                    </p>
                  </div>
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-1 transition-colors duration-500 ${
                      selected === "signature" ? "border-gold" : "border-ivory/25"
                    }`}
                  >
                    {selected === "signature" && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-[7px] h-[7px] rounded-full bg-gold"
                      />
                    )}
                  </div>
                </div>

                <p className="text-ivory/50 font-sans font-light text-[0.875rem] leading-[1.85] mb-7">
                  Everything curated by your stylist from a handpicked house
                  collection. Elevated, effortless, and entirely you.
                </p>

                <p className="text-gold text-[10px] tracking-[0.22em] uppercase font-sans">
                  Most members choose this.
                </p>
              </div>
            </button>

            {/* Designer Labels */}
            <button
              onClick={() => onSelect("designer")}
              className={`relative text-left p-10 border transition-all duration-700 ${
                selected === "designer"
                  ? "border-gold/70 bg-gold/4"
                  : "border-ivory/10 hover:border-gold/25"
              }`}
            >
              {selected === "designer" && (
                <motion.div
                  layoutId="wardrobe-ring"
                  className="absolute inset-0 border border-gold/60 pointer-events-none"
                  transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
                />
              )}

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-7">
                  <div>
                    <p className="font-serif text-ivory text-xl font-light leading-snug">
                      Designer Labels
                    </p>
                    <p className="text-ivory/35 text-[11px] font-sans tracking-[0.1em] uppercase mt-1.5">
                      Branded pieces
                    </p>
                  </div>
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-1 transition-colors duration-500 ${
                      selected === "designer" ? "border-gold" : "border-ivory/25"
                    }`}
                  >
                    {selected === "designer" && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-[7px] h-[7px] rounded-full bg-gold"
                      />
                    )}
                  </div>
                </div>

                <p className="text-ivory/50 font-sans font-light text-[0.875rem] leading-[1.85] mb-7">
                  Recognised labels, styled precisely to you. For the days when
                  the name matters as much as the look.
                </p>
              </div>
            </button>
          </div>

          {/* Savings line */}
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mt-8 text-center min-h-[24px]"
          >
            {selected === "signature" ? (
              <p className="text-gold/75 font-sans text-[0.8rem]">
                Signature saves you{" "}
                <span className="text-gold font-medium">
                  ₹{SAVINGS.toLocaleString("en-IN")}/month
                </span>{" "}
                versus Designer.
              </p>
            ) : (
              <p className="text-ivory/30 font-sans text-[0.8rem]">
                Switch to Signature to save ₹{SAVINGS.toLocaleString("en-IN")}
                /month.
              </p>
            )}
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
