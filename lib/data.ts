export type Destination = {
  id: string;
  name: string;
  tagline: string;
  image: string;
  count: string;
};

export const destinations: Destination[] = [
  {
    id: "africa",
    name: "Africa",
    tagline: "South Africa · Kenya",
    image:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1400&q=80",
    count: "Safari & Wilderness",
  },
  {
    id: "asia-pacific",
    name: "Asia–Pacific",
    tagline: "Thailand · Bhutan · Australia",
    image:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1400&q=80",
    count: "Heritage & Wellness",
  },
  {
    id: "middle-east",
    name: "Middle East",
    tagline: "Oman · Jordan · AlUla",
    image:
      "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=1400&q=80",
    count: "Ancient Worlds",
  },
  {
    id: "indian-ocean",
    name: "Indian Ocean",
    tagline: "Maldives · Seychelles · Mauritius",
    image:
      "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1400&q=80",
    count: "Private Atolls",
  },
];

export type Experience = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  meta: string;
  duration: string;
};

export const experiences: Experience[] = [
  {
    id: "thailand",
    eyebrow: "Signature Dossier",
    title: "Treasure Thailand",
    description:
      "Bangkok to Phuket via Chiang Mai and the Similan Islands — private yacht to the James Bond islands, helicopter over Phang Nga Bay, Tamarind Spa at Koh Samui. Curated by the Tourism Authority of Thailand and Sunday Pure.",
    image:
      "https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=1600&q=80",
    meta: "Bangkok · Chiang Mai · Phuket",
    duration: "10 Nights",
  },
  {
    id: "alula",
    eyebrow: "Heritage Escape",
    title: "AlUla — A Journey Through Time",
    description:
      "Hegra, Saudi Arabia's first UNESCO World Heritage Site. Ancient Nabataean tombs, hot-air balloons over canyons, Habitas tented retreats. Composed in partnership with the Royal Commission for AlUla.",
    image:
      "https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&w=1600&q=80",
    meta: "AlUla, Saudi Arabia",
    duration: "6 Nights",
  },
];

export const journalEntries = [
  {
    id: "atlas",
    category: "The Journal",
    date: "Volume 04 · 2025",
    title: "On the Quiet Geometry of the High Atlas",
    excerpt:
      "A meditation on architecture, dusk, and the perfumed silence of Berber riads above the clouds.",
    image:
      "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "patagonia",
    category: "Field Notes",
    date: "Volume 03 · 2025",
    title: "Patagonia, in a Slower Register",
    excerpt:
      "A horseback descent through the estancias of southern Chile — written for those who prefer their wilderness with linen.",
    image:
      "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "kyoto",
    category: "Dispatch",
    date: "Volume 02 · 2025",
    title: "The Last Geiko of Pontochō",
    excerpt:
      "A private evening with a 7th-generation tea master, granted only to clients introduced by our Kyoto curator.",
    image:
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1400&q=80",
  },
];

export const pressLogos = [
  "Condé Nast Traveller",
  "Forbes India",
  "National Geographic Traveller",
  "Vistara",
  "Lonely Planet",
  "GlobalSpa",
  "Millionaireasia",
  "Express Travelworld",
];

export const concierges = [
  "Thailand",
  "AlUla",
  "Switzerland",
  "Australia",
  "South Africa",
  "Japan",
  "Canada",
  "Maldives",
];
