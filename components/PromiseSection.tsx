import ScrollReveal from "./ScrollReveal";

export default function PromiseSection() {
  return (
    <section id="promise" className="py-36 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <ScrollReveal>
          <p className="eyebrow mb-10">The Experience</p>
        </ScrollReveal>

        <ScrollReveal delay={0.12}>
          <h2 className="font-serif text-[clamp(1.8rem,4.5vw,3.2rem)] text-ivory font-light leading-[1.2] tracking-tight">
            Not shopping. Not owning.{" "}
            <em className="text-gold-glow/80 not-italic">Styled.</em>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.25}>
          <div className="mt-6 mx-auto w-8 h-px bg-gold/30" />
        </ScrollReveal>

        <ScrollReveal delay={0.35}>
          <p className="mt-10 text-ivory/55 text-base md:text-lg font-sans font-light leading-[1.85] max-w-xl mx-auto">
            A stylist reads you, dresses you for the week, and refreshes it all
            — fitted, fresh, and never repeated.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
