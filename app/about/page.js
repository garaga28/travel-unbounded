import WhyChooseUs from "@/components/WhyChooseUs";
import OfficeLocations from "@/components/OfficeLocations";
import CtaBanner from "@/components/CtaBanner";

export const metadata = {
  title: "About Travel Unbounded",
  description:
    "Travel Unbounded was born from a simple belief — that the best journeys are built around the people taking them, not sold from a catalogue.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold-2">Our Story</p>
          <h1 className="mt-6 max-w-2xl font-display text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl">
            India&rsquo;s Most Trusted Experiential Travel Experts
          </h1>

          <div className="mt-10 max-w-2xl space-y-5 text-base leading-relaxed text-paper/75 sm:text-lg">
            <p>
              Travel Unbounded was born from a simple belief: that the best journeys
              aren&rsquo;t sold from a catalogue. They&rsquo;re built around the people
              taking them.
            </p>
            <p>
              Headquartered in Bengaluru with offices in Kerala and Nairobi, we design trips
              that blend comfort, culture, and raw nature. Every destination, resort, and
              activity we recommend has been personally experienced by our own team first.
            </p>
            <p>
              From spotting the Big Five at dawn in the Masai Mara to cruising Ha Long Bay
              at sunset, we go where real stories are written — and we bring you along.
            </p>
          </div>
        </div>
      </section>

      <OfficeLocations />
      <WhyChooseUs />
      <CtaBanner />
    </>
  );
}
