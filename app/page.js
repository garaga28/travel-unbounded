import Hero from "@/components/Hero";
import DestinationSection from "@/components/DestinationSection";
import CtaBanner from "@/components/CtaBanner";
import { indiaDestinations, internationalDestinations } from "@/data/destinations";

export const metadata = {
  title: "Travel Unbounded | Experiential Travel Experts",
  description:
    "Discover journeys built around people, culture and unforgettable experiences — from Kerala's backwaters to Iceland's waterfalls.",
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <DestinationSection
        id="india-destinations"
        eyebrow="Within India"
        title="India Destinations"
        description="Five of the trips our own team keeps going back to."
        destinations={indiaDestinations}
      />

      <DestinationSection
        id="international-destinations"
        eyebrow="Further Afield"
        title="International Destinations"
        description="Where 'we've actually been there' matters most."
        destinations={internationalDestinations}
      />

      <CtaBanner />
    </>
  );
}
