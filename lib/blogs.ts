export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  tags: string[];
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  cover: string;
  featured?: boolean;
  body: BlogBlock[];
};

export type BlogCategory =
  | "Field Notes"
  | "Atelier"
  | "Dispatches"
  | "On Place"
  | "Hôteliers"
  | "Manifesto";

export const blogCategories: BlogCategory[] = [
  "Field Notes",
  "Atelier",
  "Dispatches",
  "On Place",
  "Hôteliers",
  "Manifesto",
];

type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "subhead"; text: string }
  | { type: "quote"; text: string; author?: string }
  | { type: "image"; src: string; caption?: string }
  | { type: "duo"; left: string; right: string };

export const blogs: BlogPost[] = [
  {
    slug: "quiet-geometry-of-the-high-atlas",
    title: "On the Quiet Geometry of the High Atlas",
    excerpt:
      "A meditation on architecture, dusk, and the perfumed silence of Berber riads above the clouds.",
    category: "Field Notes",
    tags: ["Morocco", "Architecture", "Slow Travel"],
    author: {
      name: "Inès Vaugirard",
      role: "Curator · Marrakech",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    },
    date: "2025-05-08",
    readTime: "9 min",
    cover:
      "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?auto=format&fit=crop&w=2000&q=80",
    featured: true,
    body: [
      {
        type: "paragraph",
        text: "At 2,300 metres above sea level, the village of Imlil dissolves into mist by four o'clock. The light folds itself into the cedar shutters, and the air carries the dry perfume of saffron drying on rooftops. We came not for the summit of Toubkal — though it rises like a held breath behind the village — but for what lies in the pauses between paths.",
      },
      { type: "subhead", text: "I · A Threshold of Cedar" },
      {
        type: "paragraph",
        text: "Our riad, hand-restored by a third-generation Berber family, is composed of nine rooms — but it feels, on first arrival, like nine continents. Each door is carved from cedar harvested before the war. Each threshold is lower than the last, as if every doorway insists on a small, ceremonial bow.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1539020140153-e479b8c5d72e?auto=format&fit=crop&w=2000&q=80",
        caption: "The third courtyard, just before evening prayer.",
      },
      {
        type: "quote",
        text: "Travel that does not change the breath has not changed the traveler.",
        author: "House saying, Imlil",
      },
      { type: "subhead", text: "II · The Geometry of Quiet" },
      {
        type: "paragraph",
        text: "Berber architecture is, at its core, a meditation on enclosure. Each room is held by another room. Each garden is held by a wall. The geometry insists on stillness — on the soft acoustics of a courtyard fountain over the open declarations of a balcony.",
      },
      {
        type: "duo",
        left: "Mornings are taken in the hammam — the dry heat releasing the salts of the long ascent, the cedar smoke rising through carved zellige.",
        right: "Evenings are spent on the rooftop, where the only sound is the call to prayer drifting across three valleys, and the cooling of stone after a 38° afternoon.",
      },
      {
        type: "paragraph",
        text: "This is the High Atlas of our curation — not the postcard, not the trek, but the patient grammar of a place that has been refusing to hurry for nine centuries.",
      },
    ],
  },
  {
    slug: "patagonia-in-a-slower-register",
    title: "Patagonia, in a Slower Register",
    excerpt:
      "A horseback descent through the estancias of southern Chile — written for those who prefer their wilderness with linen.",
    category: "Dispatches",
    tags: ["Chile", "Estancias", "Horseback"],
    author: {
      name: "Tomás Errázuriz",
      role: "Curator · Buenos Aires",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    },
    date: "2025-04-25",
    readTime: "12 min",
    cover:
      "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=2000&q=80",
    body: [
      {
        type: "paragraph",
        text: "There is a particular wind in the Aysén region — a wind older than the estancias, older than the horses, older than the language used to name them. It arrives, every afternoon, from precisely west.",
      },
      { type: "subhead", text: "I · A Question of Pace" },
      {
        type: "paragraph",
        text: "We have, for the past three seasons, been quietly composing a slower route through Patagonia. Not the W trek. Not the helicopter. Something between — three days on horseback across the bajos, a single night in a refugio of pressed linen and woodsmoke, and a final dinner held in a glasshouse facing the icefield.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=80",
      },
      {
        type: "quote",
        text: "The estancia, like the journey itself, is a discipline of refusal — what you choose not to bring is what makes the silence audible.",
        author: "M. Errázuriz, estancia patriarch",
      },
    ],
  },
  {
    slug: "the-last-geiko-of-pontocho",
    title: "The Last Geiko of Pontochō",
    excerpt:
      "A private evening with a 7th-generation tea master, granted only to clients introduced by our Kyoto curator.",
    category: "Atelier",
    tags: ["Kyoto", "Tea", "Ceremony"],
    author: {
      name: "Yumi Tanaka",
      role: "Curator · Kyoto",
      avatar:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&q=80",
    },
    date: "2025-04-10",
    readTime: "8 min",
    cover:
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=2000&q=80",
    body: [
      {
        type: "paragraph",
        text: "Pontochō, after dusk, is a corridor of paper lanterns one shoulder wide. You do not arrive there casually. You are led, by appointment, by introduction, by patience.",
      },
      {
        type: "paragraph",
        text: "The tea house we host our clients within has only one visible sign — a small ceramic crane no larger than a thumb. The proprietor, in her seventy-third year, has been performing this same ceremony since she was eleven.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=2000&q=80",
      },
    ],
  },
  {
    slug: "an-atelier-of-time",
    title: "An Atelier of Time, Not Itineraries",
    excerpt:
      "Why we measure luxury in the spaces between, not the boxes ticked. A short manifesto from the founder.",
    category: "Manifesto",
    tags: ["Philosophy", "Founder Note"],
    author: {
      name: "Léa Saint-Germain",
      role: "Founder",
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    },
    date: "2025-04-02",
    readTime: "5 min",
    cover:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2000&q=80",
    body: [
      {
        type: "paragraph",
        text: "When I founded Sunday Pure in 2010, the luxury travel industry was already in the habit of selling itineraries by the hour. I wanted to sell something quieter — time, and the orchestration of its empty spaces.",
      },
      {
        type: "paragraph",
        text: "We have, since the beginning, refused to scale. We accept fewer than two hundred clients in any given year. Every dossier passes across my desk. Every dossier carries a hand-written line.",
      },
    ],
  },
  {
    slug: "the-architecture-of-a-private-island",
    title: "The Architecture of a Private Island",
    excerpt:
      "Six weeks inside the design of a Maldivian atoll restoration — coral, cedar, and the politics of silence.",
    category: "On Place",
    tags: ["Maldives", "Design", "Sustainability"],
    author: {
      name: "Ananya Reddy",
      role: "Curator · Indian Ocean",
      avatar:
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=400&q=80",
    },
    date: "2025-03-22",
    readTime: "11 min",
    cover:
      "https://images.unsplash.com/photo-1540202404-1b927e27fa8b?auto=format&fit=crop&w=2000&q=80",
    body: [
      {
        type: "paragraph",
        text: "There is a particular silence to a private atoll at dawn — not the absence of sound, but the absence of motors, voices, footfall. It is the silence of having outpaced the world by three hours and four hundred nautical miles.",
      },
    ],
  },
  {
    slug: "an-evening-with-the-hoteliers-of-chefchaouen",
    title: "An Evening with the Hôteliers of Chefchaouen",
    excerpt:
      "Three families, four cobalt courtyards, and the most quietly revolutionary supper we have shared in years.",
    category: "Hôteliers",
    tags: ["Morocco", "Hospitality", "Supper"],
    author: {
      name: "Inès Vaugirard",
      role: "Curator · Marrakech",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    },
    date: "2025-03-14",
    readTime: "7 min",
    cover:
      "https://plus.unsplash.com/premium_photo-1697730005023-b37c4b835e94?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    body: [
      {
        type: "paragraph",
        text: "Chefchaouen is, famously, a blue city. What is less spoken of is its silence — a silence kept, deliberately, by the three families who run the city's most respected riads.",
      },
    ],
  },
  {
    slug: "bhutan-and-the-grammar-of-gratitude",
    title: "Bhutan and the Grammar of Gratitude",
    excerpt:
      "Twelve days inside the royal monastic circuit — and one private audience that will rearrange the way you measure a year.",
    category: "Field Notes",
    tags: ["Bhutan", "Spiritual", "Royal"],
    author: {
      name: "Karma Wangchuk",
      role: "Curator · Thimphu",
      avatar:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
    },
    date: "2025-03-01",
    readTime: "10 min",
    cover:
      "https://images.unsplash.com/photo-1605640840605-14ac1855827b?auto=format&fit=crop&w=2000&q=80",
    body: [
      {
        type: "paragraph",
        text: "Bhutan is the only country in the world that measures its progress in gratitude rather than gross product. It is also one of the only countries that limits, by royal decree, the number of visitors received each year.",
      },
    ],
  },
  {
    slug: "the-private-glasshouses-of-provence",
    title: "The Private Glasshouses of Provence",
    excerpt:
      "A spring dossier of three private estates, opening their lavender season to a handful of patrons.",
    category: "Atelier",
    tags: ["France", "Provence", "Spring"],
    author: {
      name: "Élise Travers",
      role: "Curator · Provence",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
    },
    date: "2025-02-18",
    readTime: "6 min",
    cover:
      "https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=2000&q=80",
    body: [
      {
        type: "paragraph",
        text: "There is a particular blue that only a Provençal afternoon produces — the precise moment, around four o'clock, when the lavender meets the limestone and refuses to be photographed.",
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogs.find((b) => b.slug === slug);
}

export function getRelatedBlogs(slug: string, limit = 3): BlogPost[] {
  const current = getBlogBySlug(slug);
  if (!current) return blogs.slice(0, limit);
  return blogs
    .filter((b) => b.slug !== slug)
    .sort((a, b) => {
      const aMatch = a.category === current.category ? 1 : 0;
      const bMatch = b.category === current.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, limit);
}
