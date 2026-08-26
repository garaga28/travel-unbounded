import DestinationCard from "@/components/DestinationCard";

export default function DestinationSection({ id, eyebrow, title, description, destinations }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="flex flex-col gap-4 border-b border-ink/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-rust">{eyebrow}</p>
          <h2 className="mt-2 font-display text-3xl font-medium text-ink sm:text-4xl">{title}</h2>
        </div>
        <p className="max-w-sm text-sm text-ink/60">{description}</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {destinations.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>
    </section>
  );
}
