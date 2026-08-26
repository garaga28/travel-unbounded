import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold-2">
          Est. Experiential Travel &middot; India &amp; Beyond
        </p>

        <h1 className="mt-6 max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
          India&rsquo;s Most Trusted Experiential Travel Experts
        </h1>

        <p className="mt-6 max-w-xl text-base text-paper/75 sm:text-lg">
          The best journeys aren&rsquo;t sold from a catalogue &mdash; they&rsquo;re built around
          the people taking them. Every destination on this page has been personally walked,
          eaten in, and slept under by our own team.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 bg-gold px-7 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ink transition hover:bg-gold-2"
          >
            Plan Your Trip
          </Link>
          <a
            href="#india-destinations"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-paper/70 transition hover:text-paper"
          >
            See destinations &darr;
          </a>
        </div>

        <div className="mt-16 flex items-center gap-4 text-paper/50">
          <span className="font-mono text-[11px] tracking-[0.2em]">BLR</span>
          <span className="flight-path flex-1" />
          <span className="h-1.5 w-1.5 rounded-full bg-gold-2" />
          <span className="flight-path flex-1" />
          <span className="font-mono text-[11px] tracking-[0.2em]">NBO</span>
          <span className="flight-path flex-1" />
          <span className="h-1.5 w-1.5 rounded-full bg-gold-2" />
          <span className="flight-path flex-1" />
          <span className="font-mono text-[11px] tracking-[0.2em]">HAN</span>
        </div>
      </div>
    </section>
  );
}
