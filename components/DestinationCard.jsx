import Image from "next/image";
import Link from "next/link";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function DestinationCard({ destination }) {
  const { name, description, image, price, tag } = destination;

  return (
    <article className="group flex flex-col overflow-hidden border border-ink/10 bg-paper transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_rgba(24,36,55,0.12)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={`${name} destination`}
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 rounded-full border border-paper/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-paper bg-ink/60 backdrop-blur">
          {tag}
        </span>
      </div>

      <div className="stub-edge stub-notch relative flex flex-1 flex-col px-5 pb-3 pt-5">
        <h3 className="font-display text-xl font-medium text-ink">{name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{description}</p>
      </div>

      <div className="flex items-center justify-between px-5 py-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50">
            Starting from
          </p>
          <p className="font-display text-lg font-medium text-ink">
            {currency.format(price)}
          </p>
        </div>
        <Link
          href={`/contact?destination=${encodeURIComponent(name)}`}
          className="font-mono text-xs uppercase tracking-[0.15em] text-rust transition hover:text-ink"
        >
          Enquire &rarr;
        </Link>
      </div>
    </article>
  );
}
