"use client";

import { AnimatePresence, motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { WardrobeType } from "./WardrobeSelector";

interface Props {
  wardrobe: WardrobeType;
}

const tiers = [
  {
    name: "The Edit",
    rotation: "3-day rotation",
    outcome: "A fully-styled long weekend. Three curated looks, jewellery included — ready in minutes.",
    signaturePrice: 3999,
    designerPrice: 6999,
    highlight: false,
  },
  {
    name: "The Member",
    rotation: "Weekly rotation",
    outcome: "A fully-styled work week, refreshed every cycle. The complete Synque experience.",
    signaturePrice: 6999,
    designerPrice: 11999,
    highlight: true,
  },
  {
    name: "The Muse",
    rotation: "Monthly, always styled",
    outcome: "An entirely curated wardrobe, month by month. Reserved for those who are always on.",
    signaturePrice: 11999,
    designerPrice: 19999,
    highlight: false,
  },
];

function Price({ value }: { value: number }) {
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={value}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.38, ease: "easeOut" }}
        className="inline-block"
      >
        ₹{value.toLocaleString("en-IN")}
      </motion.span>
    </AnimatePresence>
  );
}

export default function Membership({ wardrobe }: Props) {
  return (
    <section id="membership" className="py-36 px-6 border-t border-ivory/5">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <p className="eyebrow text-center mb-6">Founding Membership</p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] text-ivory font-light text-center mb-3 tracking-tight">
            Choose your membership.
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.18}>
          <p className="text-ivory/30 font-sans text-[0.8rem] text-center mb-16 tracking-wide">
            {wardrobe === "signature" ? "Synque Signature" : "Designer Labels"}{" "}
            pricing · {/* TODO replace prices */}
            <span className="text-ivory/20">Founding rate</span>
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-4">
          {tiers.map((tier, i) => {
            const price =
              wardrobe === "signature"
                ? tier.signaturePrice
                : tier.designerPrice;

            return (
              <ScrollReveal key={tier.name} delay={i * 0.12}>
                <div
                  className={`relative flex flex-col h-full p-10 border transition-all duration-700 ${
                    tier.highlight
                      ? "border-gold/50 bg-gradient-to-b from-gold/5 to-transparent"
                      : "border-ivory/8 hover:border-ivory/18"
                  }`}
                >
                  {/* Top accent for highlighted */}
                  {tier.highlight && (
                    <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
                  )}

                  {tier.highlight && (
                    <p className="text-gold text-[10px] tracking-[0.25em] uppercase font-sans mb-6">
                      Most chosen
                    </p>
                  )}

                  <h3 className="font-serif text-ivory text-2xl font-light mb-1 leading-snug">
                    {tier.name}
                  </h3>

                  <p className="text-ivory/30 text-[10px] font-sans tracking-[0.18em] uppercase mb-8">
                    {tier.rotation}
                  </p>

                  <p className="text-ivory/50 font-sans font-light text-[0.875rem] leading-[1.85] mb-10 flex-1">
                    {tier.outcome}
                  </p>

                  <div>
                    <p className="font-serif text-gold text-[2.5rem] font-light leading-none">
                      <Price value={price} />
                      <span className="font-sans text-ivory/30 text-sm font-light ml-1">
                        /mo
                      </span>
                    </p>
                    <p className="text-ivory/18 text-[11px] font-sans mt-2 tracking-wide">
                      Founding rate · Limited slots
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
