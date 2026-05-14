export type Moment = {
  id: string;
  image: string;
  title: string;
  location: string;
  category: string;
  size?: "tall" | "wide" | "square";
};

export const moments: Moment[] = [
  {
    id: "atlas-rooftop",
    image:
      "https://plus.unsplash.com/premium_photo-1674156433236-2338418ec4d9?auto=format&fit=crop&w=1600&q=80",
    title: "Rooftop Tea Above Imlil",
    location: "Atlas Mountains, Morocco",
    category: "Wellness",
    size: "tall",
  },
  {
    id: "kyoto-tea",
    image:
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1600&q=80",
    title: "A Private Tea Ceremony",
    location: "Pontochō, Kyoto",
    category: "Cultural",
    size: "square",
  },
  {
    id: "patagonia-ride",
    image:
      "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=1600&q=80",
    title: "Horseback at the Icefield",
    location: "Aysén, Chile",
    category: "Wilderness",
    size: "wide",
  },
  {
    id: "maldives-atoll",
    image:
      "https://images.unsplash.com/photo-1540202404-1b927e27fa8b?auto=format&fit=crop&w=1600&q=80",
    title: "A Private Atoll at Dawn",
    location: "North Malé, Maldives",
    category: "Sanctuary",
    size: "tall",
  },
  {
    id: "bhutan-monastic",
    image:
      "https://images.unsplash.com/photo-1605640840605-14ac1855827b?auto=format&fit=crop&w=1600&q=80",
    title: "Royal Monastic Circuit",
    location: "Punakha, Bhutan",
    category: "Spiritual",
    size: "square",
  },
  {
    id: "paris-salon",
    image:
      "https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&w=1600&q=80",
    title: "Midnight at a Private Salon",
    location: "Rive Gauche, Paris",
    category: "Cultural",
    size: "wide",
  },
  {
    id: "provence-glass",
    image:
      "https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=1600&q=80",
    title: "The Glasshouse, in Bloom",
    location: "Luberon, Provence",
    category: "Estate",
    size: "tall",
  },
  {
    id: "iceland-glacier",
    image:
      "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=1600&q=80",
    title: "A Glacier, in Silence",
    location: "Vatnajökull, Iceland",
    category: "Wilderness",
    size: "wide",
  },
  {
    id: "africa-tented",
    image:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=80",
    title: "Tented Camp at First Light",
    location: "Serengeti, Tanzania",
    category: "Wilderness",
    size: "square",
  },
  {
    id: "amalfi-coast",
    image:
      "https://plus.unsplash.com/premium_photo-1677359734743-231e33b5c7d3?auto=format&fit=crop&w=1600&q=80",
    title: "A Private Coastline, by Boat",
    location: "Amalfi, Italy",
    category: "Sanctuary",
    size: "tall",
  },
  {
    id: "japan-onsen",
    image:
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1600&q=80",
    title: "A Cedar Onsen, at Midnight",
    location: "Hakone, Japan",
    category: "Wellness",
    size: "square",
  },
  {
    id: "andes-summit",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80",
    title: "Summit Breakfast in the Andes",
    location: "Sacred Valley, Peru",
    category: "Wilderness",
    size: "wide",
  },
];

export const experienceCategories = [
  "All",
  "Wellness",
  "Cultural",
  "Wilderness",
  "Sanctuary",
  "Spiritual",
  "Estate",
];

export type Story = {
  id: string;
  client: string;
  location: string;
  date: string;
  quote: string;
  cover: string;
  portrait: string;
  details: string;
};

export const clientStories: Story[] = [
  {
    id: "story-laurent",
    client: "The Laurent Family",
    location: "Bhutan, Royal Monastic Circuit",
    date: "Spring 2025 · 12 nights",
    quote:
      "We came expecting a journey. We left having been quietly rearranged. Every threshold our curator opened was the threshold we did not know we needed.",
    cover:
      "https://images.unsplash.com/photo-1605640840605-14ac1855827b?auto=format&fit=crop&w=2000&q=80",
    portrait:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&q=80",
    details:
      "A private audience with a senior Lopen, three private monastic stays, and a final dinner held within the king's official glasshouse — composed across eleven months of correspondence.",
  },
  {
    id: "story-okafor",
    client: "Madame Okafor",
    location: "Patagonia, Estancia Crossing",
    date: "Autumn 2024 · 8 nights",
    quote:
      "I have not, since childhood, slept this completely. Sunday Pure does not sell rest — they orchestrate it.",
    cover:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=80",
    portrait:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    details:
      "Three estancias, two private chefs, and a single, unannounced morning of fly-fishing on a river that does not appear on any map sold to the public.",
  },
  {
    id: "story-kobayashi",
    client: "Mr. & Mrs. Kobayashi",
    location: "Provence & The Italian Lakes",
    date: "Summer 2024 · 16 nights",
    quote:
      "Our fourth journey with the atelier. The precision does not soften with familiarity — if anything, it deepens.",
    cover:
      "https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=2000&q=80",
    portrait:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80",
    details:
      "A glasshouse anniversary supper, a private opera at Lake Como, and a final morning at a Mas held in the same family for nine generations.",
  },
];

export const movements = [
  {
    title: "Cinematic",
    text: "Every dossier is choreographed like a film — shot list, soundscape, lighting plot, all crafted before you arrive.",
  },
  {
    title: "Tactile",
    text: "Linen counts, scent palettes, music programming — the senses are the medium of the atelier.",
  },
  {
    title: "Unhurried",
    text: "We measure a journey by what is left out as much as by what is included.",
  },
  {
    title: "Discreet",
    text: "Your dossier remains private. We do not advertise. We do not list our partners. We do not photograph you.",
  },
];
