import ScrollReveal from "./ScrollReveal";

const steps = [
  {
    number: "01",
    title: "We read you.",
    description:
      "A body, colour, and life assessment. We learn your schedule, your aesthetic, your ambition. Your stylist meets you — not a silhouette.",
  },
  {
    number: "02",
    title: "We dress you.",
    description:
      "A styled week of outfits and jewellery, fitted precisely to you. Curated by your stylist, delivered to your door, ready to wear.",
  },
  {
    number: "03",
    title: "You shine. We refresh.",
    description:
      "Worn, returned, replaced. You return the week's edit; your stylist builds the next. Effortless, always.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-36 px-6 border-t border-ivory/5">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <p className="eyebrow text-center mb-20">How It Works</p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-16 md:gap-10">
          {steps.map((step, i) => (
            <ScrollReveal key={step.number} delay={i * 0.14}>
              <div className="group">
                <p className="font-serif text-gold/20 text-7xl font-light mb-6 leading-none group-hover:text-gold/40 transition-colors duration-700 select-none">
                  {step.number}
                </p>
                <div className="w-6 h-px bg-gold/30 mb-7 group-hover:w-12 group-hover:bg-gold/60 transition-all duration-700" />
                <h3 className="font-serif text-ivory text-2xl font-light mb-4 leading-snug">
                  {step.title}
                </h3>
                <p className="text-ivory/45 font-sans font-light leading-[1.85] text-[0.875rem]">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
