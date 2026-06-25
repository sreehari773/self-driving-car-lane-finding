"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const items = [
  {
    q: "Is it used?",
    a: "Every piece passes the Synque Seven before it reaches you — inspected, hospital-grade sanitised, steam-pressed, fragranced, sealed, fitted to you, and delivered untouched.",
  },
  {
    q: "How does sizing work?",
    a: "We begin with a thorough body assessment. If something doesn't fit perfectly on first wear, your first swap is free. Where needed, alterations are entirely on us.",
  },
  {
    q: "When does it launch?",
    a: "Founding members are onboarded first, in Mumbai. Reserve your slot and your stylist will reach out personally before we open to the public.",
  },
  {
    q: "Can I cancel?",
    a: "Yes — anytime before launch. Your ₹500 hold is fully refundable, no questions asked.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-36 px-6 border-t border-ivory/5">
      <div className="max-w-xl mx-auto">
        <ScrollReveal>
          <p className="eyebrow text-center mb-6">Questions</p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="font-serif text-[clamp(1.8rem,4vw,2.8rem)] text-ivory font-light text-center mb-16 tracking-tight">
            What you need to know.
          </h2>
        </ScrollReveal>

        <div>
          {items.map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.07}>
              <div className="border-b border-ivory/8">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  className="w-full flex items-center justify-between py-6 text-left group"
                >
                  <span className="font-serif text-ivory font-light text-[1.1rem] leading-snug group-hover:text-gold transition-colors duration-500">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: open === i ? 45 : 0 }}
                    transition={{
                      duration: 0.4,
                      ease: [0.25, 0.1, 0.25, 1],
                    }}
                    className={`text-xl font-light flex-shrink-0 ml-6 leading-none transition-colors duration-500 ${
                      open === i
                        ? "text-gold"
                        : "text-ivory/25 group-hover:text-gold/50"
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.48,
                        ease: [0.25, 0.1, 0.25, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <p className="text-ivory/50 font-sans font-light text-[0.875rem] leading-[1.9] pb-7">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
