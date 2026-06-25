export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-16 px-6 border-t border-ivory/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="font-serif text-ivory/30 tracking-[0.45em] text-sm">
          SYNQUE
        </p>

        <p className="text-ivory/18 font-sans text-[11px] tracking-[0.18em] uppercase">
          Synque · Mumbai · {year}
        </p>

        {/* Instagram placeholder */}
        <a
          href="#"
          aria-label="SYNQUE on Instagram"
          className="text-ivory/25 hover:text-gold text-[11px] tracking-[0.18em] uppercase font-sans transition-colors duration-500"
        >
          Instagram
        </a>
      </div>
    </footer>
  );
}
