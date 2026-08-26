import Link from "next/link";

export default function CtaBanner() {
  return (
    <section className="bg-forest text-paper">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-2">
            Ready when you are
          </p>
          <h2 className="mt-2 max-w-md font-display text-2xl font-medium sm:text-3xl">
            Tell us where, we&rsquo;ll handle the rest
          </h2>
        </div>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-3 bg-gold px-7 py-3 font-mono text-xs uppercase tracking-[0.2em] text-ink transition hover:bg-gold-2"
        >
          Start Planning
        </Link>
      </div>
    </section>
  );
}
