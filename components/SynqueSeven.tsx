import ScrollReveal from "./ScrollReveal";

const touches = [
  "Inspected",
  "Hospital-grade sanitised",
  "Steam-pressed",
  "Fragranced",
  "Sealed",
  "Fitted to you",
  "Delivered untouched",
];

export default function SynqueSeven() {
  return (
    <section id="synque-seven" className="py-36 px-6 border-y border-gold/10">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <p className="eyebrow text-center mb-6">
            Seven touches before it reaches you.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] text-ivory font-light text-center mb-20 tracking-tight">
            The Synque Seven.
          </h2>
        </ScrollReveal>

        {/* Gold thread */}
        <div className="relative">
          <div
            className="hidden md:block absolute top-[10px] left-0 right-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, #C9A14A40 20%, #C9A14A60 50%, #C9A14A40 80%, transparent 100%)",
            }}
            aria-hidden="true"
          />

          <div className="grid grid-cols-2 md:grid-cols-7 gap-10 md:gap-4">
            {touches.map((touch, i) => (
              <ScrollReveal key={touch} delay={i * 0.07}>
                <div className="flex flex-col items-center gap-5 text-center group cursor-default">
                  <div className="w-[5px] h-[5px] rounded-full bg-gold/50 group-hover:bg-gold group-hover:shadow-[0_0_16px_#C9A14A] transition-all duration-700 flex-shrink-0" />
                  <p className="text-ivory/55 font-sans font-light text-[0.75rem] leading-[1.7] group-hover:text-ivory/90 transition-colors duration-500 max-w-[90px]">
                    {touch}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
