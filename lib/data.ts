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
    tagline: "The Cradle of Life",
    image:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1400&q=80",
    count: "14 Atelier Journeys",
  },
  {
    id: "asia",
    name: "Asia",
    tagline: "Timeless Mystique",
    image:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1400&q=80",
    count: "22 Atelier Journeys",
  },
  {
    id: "americas",
    name: "Americas",
    tagline: "New World Grandeur",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=80",
    count: "18 Atelier Journeys",
  },
  {
    id: "oceania",
    name: "Oceania",
    tagline: "Pacific Dreams",
    image:
      "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1400&q=80",
    count: "9 Atelier Journeys",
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
    id: "paris",
    eyebrow: "Exclusive Dossier",
    title: "Parisian Midnight Trysts",
    description:
      "Experience the hidden salons and private museum tours of the Rive Gauche, accessible only to the Sunday Pure inner circle. A choreographed evening curated by your private cultural director.",
    image:
      "https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&w=1600&q=80",
    meta: "Paris, France",
    duration: "5 Nights",
  },
  {
    id: "ubud",
    eyebrow: "Wellness Escape",
    title: "Ubud Sanctuary Reborn",
    description:
      "A seven-day immersion into silent meditation and Ayurvedic cleansing, set within a private 14th-century estate hidden in the upper jungle canopy of Bali.",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80",
    meta: "Bali, Indonesia",
    duration: "7 Nights",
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
  "Condé Nast Traveler",
  "Robb Report",
  "Financial Times",
  "Travel + Leisure",
  "Departures",
  "Forbes",
  "Monocle",
  "How To Spend It",
];

export const concierges = [
  "Marrakech",
  "Kyoto",
  "Reykjavík",
  "Buenos Aires",
  "Cape Town",
  "Bhutan",
  "Provence",
  "Maldives",
];
