const points = [
  {
    mark: "01",
    title: "Personally vetted",
    body: "Every hotel, guide, and activity we recommend has been experienced by someone on our team first — not sourced from a supplier catalogue.",
  },
  {
    mark: "02",
    title: "Local guides, not scripts",
    body: "Our on-ground partners live in the places you're visiting. You get context and stories, not a rehearsed itinerary.",
  },
  {
    mark: "03",
    title: "Custom itineraries",
    body: "No fixed packages. Every trip is built around your dates, pace, and interests, from a Ladakh road trip to a Serengeti safari.",
  },
  {
    mark: "04",
    title: "24x7 support",
    body: "A direct line to your travel expert for the full length of your trip, across time zones, not a ticketing queue.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-paper-2 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-rust">Why Travel Unbounded</p>
        <h2 className="mt-2 max-w-xl font-display text-3xl font-medium text-ink sm:text-4xl">
          Built by people who actually went there
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {points.map((point) => (
            <div key={point.mark} className="flex gap-5 border-t border-ink/15 pt-5">
              <span className="font-mono text-sm text-gold">{point.mark}</span>
              <div>
                <h3 className="font-display text-lg font-medium text-ink">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{point.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
