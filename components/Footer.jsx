import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-xl font-medium">Travel Unbounded</p>
            <p className="mt-3 max-w-xs text-sm text-paper/70">
              Journeys built around the people taking them, not sold from a catalogue.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-2">Offices</p>
            <ul className="mt-3 space-y-1 text-sm text-paper/70">
              <li>Bengaluru — HQ</li>
              <li>Kochi — Kerala</li>
              <li>Nairobi — Kenya</li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-2">Explore</p>
            <ul className="mt-3 space-y-1 text-sm text-paper/70">
              <li>
                <Link href="/" className="hover:text-paper">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-paper">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-paper">
                  Plan Your Trip
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-paper/15 pt-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Travel Unbounded. All rights reserved.</p>
          <p className="font-mono">EST. EXPERIENTIAL TRAVEL</p>
        </div>
      </div>
    </footer>
  );
}
