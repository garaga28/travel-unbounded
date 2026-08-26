// Static/dummy destination data, per assignment Section 3.1 — no database needed for this.
// NOTE: images below are stable seeded placeholders (picsum.photos) so the build never has a
// broken link. Swap the `image` field for real Unsplash/Pexels destination photos before final
// submission — see README "Assumptions" for the suggested search terms.

export const destinations = [
  {
    id: 1,
    name: "Kerala",
    country: "India",
    category: "india",
    tag: "IN · KL",
    image: "https://picsum.photos/seed/kerala-backwaters/900/650",
    description:
      "Drift through palm-lined backwaters on a houseboat, wake up to the smell of cardamom in the hill estates of Munnar, and watch the sun set over Kovalam's cliffside beaches.",
    price: 24999,
  },
  {
    id: 2,
    name: "Himachal Pradesh",
    country: "India",
    category: "india",
    tag: "IN · HP",
    image: "https://picsum.photos/seed/himachal-mountains/900/650",
    description:
      "Pine-covered ridgelines, apple orchards, and mountain towns built for slow mornings — Manali, McLeod Ganj, and the Kullu valley at your own pace.",
    price: 21999,
  },
  {
    id: 3,
    name: "Ladakh",
    country: "India",
    category: "india",
    tag: "IN · LA",
    image: "https://picsum.photos/seed/ladakh-landscape/900/650",
    description:
      "High-altitude desert, turquoise lakes, and monasteries older than most countries. Pangong Tso and the Nubra valley by jeep, under skies that never quite go dark.",
    price: 32999,
  },
  {
    id: 4,
    name: "Andaman",
    country: "India",
    category: "india",
    tag: "IN · AN",
    image: "https://picsum.photos/seed/andaman-beach/900/650",
    description:
      "Radhanagar Beach at golden hour, coral reefs off Havelock, and colonial history at Cellular Jail — island time, without leaving the country.",
    price: 27999,
  },
  {
    id: 5,
    name: "Goa",
    country: "India",
    category: "india",
    tag: "IN · GA",
    image: "https://picsum.photos/seed/goa-beach/900/650",
    description:
      "Portuguese-tiled churches by morning, spice-farm lunches by noon, and beach shacks by the Arabian Sea by sunset. North for the energy, South for the quiet.",
    price: 18999,
  },
  {
    id: 6,
    name: "Kenya",
    country: "Kenya",
    category: "international",
    tag: "KE · NBO",
    image: "https://picsum.photos/seed/kenya-safari/900/650",
    description:
      "Dawn game drives across the Masai Mara, the Great Migration if the season's right, and Maasai-led cultural visits arranged through our Nairobi office.",
    price: 89999,
  },
  {
    id: 7,
    name: "Vietnam",
    country: "Vietnam",
    category: "international",
    tag: "VN · HAN",
    image: "https://picsum.photos/seed/vietnam-halong-bay/900/650",
    description:
      "Limestone karsts rising out of Ha Long Bay, street food tours through Hanoi's Old Quarter, and rice terraces in Sapa.",
    price: 54999,
  },
  {
    id: 8,
    name: "Tanzania",
    country: "Tanzania",
    category: "international",
    tag: "TZ · JRO",
    image: "https://picsum.photos/seed/tanzania-serengeti/900/650",
    description:
      "The Serengeti's endless plains, Ngorongoro's crater floor, and — for the ambitious — a Kilimanjaro sunrise trek.",
    price: 94999,
  },
  {
    id: 9,
    name: "Iceland",
    country: "Iceland",
    category: "international",
    tag: "IS · KEF",
    image: "https://picsum.photos/seed/iceland-waterfall/900/650",
    description:
      "Glacier hikes, geothermal lagoons, and waterfalls at every turn along the Ring Road — with the Northern Lights if you go between October and March.",
    price: 129999,
  },
  {
    id: 10,
    name: "Sri Lanka",
    country: "Sri Lanka",
    category: "international",
    tag: "LK · CMB",
    image: "https://picsum.photos/seed/sri-lanka-tea/900/650",
    description:
      "Tea-plantation train rides through the hill country, ancient rock fortresses at Sigiriya, and beach towns along the southern coast.",
    price: 47999,
  },
];

export const indiaDestinations = destinations.filter((d) => d.category === "india");
export const internationalDestinations = destinations.filter(
  (d) => d.category === "international"
);
