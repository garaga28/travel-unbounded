const offices = [
  {
    code: "BLR",
    city: "Bengaluru",
    label: "Headquarters",
    lines: ["541, 7th Main Rd, HAL 2nd Stage", "Indiranagar, Bengaluru – 560008", "India"],
  },
  {
    code: "COK",
    city: "Kochi",
    label: "Kerala Office",
    lines: ["LR Towers, S Janatha Road", "Palavivatton, Kochi – 682025", "India"],
  },
  {
    code: "NBO",
    city: "Nairobi",
    label: "Kenya Office",
    lines: ["Westpark Towers, Muthithi Road", "Nairobi, P.O. Box 6950", "Postal Code 00100, Kenya"],
  },
];

export default function OfficeLocations() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-rust">Where to find us</p>
      <h2 className="mt-2 font-display text-3xl font-medium text-ink sm:text-4xl">Our offices</h2>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {offices.map((office) => (
          <div key={office.code} className="border border-ink/10 bg-paper p-6">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-2xl tracking-widest text-gold">{office.code}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50">
                {office.label}
              </span>
            </div>
            <h3 className="mt-4 font-display text-xl font-medium text-ink">{office.city}</h3>
            <address className="mt-2 not-italic text-sm leading-relaxed text-ink/65">
              {office.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
        ))}
      </div>
    </section>
  );
}
