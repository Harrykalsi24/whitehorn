export interface ProductItem {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  volume: string;
  origin: string;
  region?: string;
  abv: string;
  price: number;
  rating: string;
  ratingCount?: number;
  inStock?: boolean;
  tastingNotes?: string;
  image: string;
  cardBg: string;
}

export interface CategoryItem {
  name: string;
  slug: string;
  emoji: string;
  count: number;
  gradient: string;
  titleColor: string;
  hoverBorder: string;
}

export interface ReviewItem {
  author: string;
  role: string;
  source: "Google Maps" | "Uber Eats";
  quote: string;
}

export const STORE_INFO = {
  name: "MH2 Liquor Store",
  tagline: "Wine, Beer & Spirits",
  legalName: "MH2 Wine & Spirits",
  addressLine1: "3106 A 4 St NW",
  addressDisplay: "3106 4th Street NW",
  cityProvince: "Calgary, AB T2M 3A4",
  cityFull: "Calgary, Alberta",
  parkingNote: "Beside Pad Thai, parking right at store",
  hours: "10:00 AM – 2:00 AM",
  phoneDisplay: "(403) 769-0061",
  phoneIntl: "+1 (403) 769-0061",
  phoneHref: "tel:+14037690061",
  uberEatsUrl:
    "https://www.ubereats.com/ca/store/mh2-liquor-store/FurwEWDqXG2txmJ3L1Kcig",
  mapsUrl: "https://maps.app.goo.gl/3STi9P9FtXK4aUL28?g_st=aw",
};

export const FILTER_CATEGORIES = [
  { label: "All Bottles", slug: "all", count: 48 },
  { label: "Wine", slug: "wine" },
  { label: "Champagne & Sparkling", slug: "champagne" },
  { label: "Whiskey", slug: "whiskey" },
  { label: "Tequila & Mezcal", slug: "tequila" },
  { label: "Vodka", slug: "vodka" },
  { label: "Gin", slug: "gins" },
  { label: "Rum", slug: "rums" },
  { label: "Beer & Cider", slug: "beer" },
  { label: "Non-Alcoholic & Mixers", slug: "non-alcoholic" },
];

export const FEATURED_PRODUCTS: ProductItem[] = [
  {
    slug: "absolut-vodka",
    name: "Absolut Vodka",
    category: "vodka",
    categorySlug: "vodka",
    volume: "750 ml",
    origin: "Sweden",
    region: "Åhus, Skåne",
    abv: "40.0%",
    price: 28.99,
    rating: "4.90",
    ratingCount: 18,
    inStock: true,
    tastingNotes:
      "Classic Swedish winter wheat vodka produced using continuous single-source distillation. Rich, full-bodied and complex, yet smooth and mellow with a distinct character of grain, followed by a hint of dried fruit.",
    image: "/sites/mh2/absolut-vodka.jpg",
    cardBg: "#E3E5E4",
  },
  {
    slug: "bereche-fils-champagne-brut-reserve",
    name: "Bérèche & Fils Champagne Brut Réserve",
    category: "champagne",
    categorySlug: "champagne",
    volume: "750 ml",
    origin: "France",
    region: "Montagne de Reims, Champagne",
    abv: "12.5%",
    price: 65.0,
    rating: "4.90",
    ratingCount: 14,
    inStock: true,
    tastingNotes:
      "Artisanal grower Champagne blending Pinot Noir, Chardonnay, and Meunier. Crisp orchard pear, toasted brioche, chalky minerality, and a vibrant, persistent finish.",
    image: "/sites/mh2/bereche-champagne.jpg",
    cardBg: "#F3ECDD",
  },
  {
    slug: "besserat-de-bellefon-bleu-brut-champagne",
    name: "Besserat de Bellefon Bleu Brut Champagne",
    category: "champagne",
    categorySlug: "champagne",
    volume: "750 ml",
    origin: "France",
    region: "Épernay, Champagne",
    abv: "12.5%",
    price: 65.0,
    rating: "4.90",
    ratingCount: 11,
    inStock: true,
    tastingNotes:
      "Creamy, fine-beaded mousse with delicate aromas of white blossom, Mirabelle plum, honeyed brioche, and fresh citrus zest.",
    image: "/sites/mh2/besserat-champagne.jpg",
    cardBg: "#F3ECDD",
  },
  {
    slug: "billecart-salmon-brut-reserve-champagne",
    name: "Billecart-Salmon Brut Réserve Champagne",
    category: "champagne",
    categorySlug: "champagne",
    volume: "750 ml",
    origin: "France",
    region: "Mareuil-sur-Aÿ, Champagne",
    abv: "12.5%",
    price: 89.99,
    rating: "4.90",
    ratingCount: 22,
    inStock: true,
    tastingNotes:
      "Refined, balanced cuvée offering bright notes of ripe pear, floral honeysuckle, toasted almond, and lively acidity.",
    image: "/sites/mh2/billecart-champagne.jpg",
    cardBg: "#F3ECDD",
  },
  {
    slug: "canada-dry-club-soda-2l",
    name: "Canada Dry Club Soda",
    category: "non-alcoholic",
    categorySlug: "non-alcoholic",
    volume: "2 L",
    origin: "Canada",
    region: "National",
    abv: "0.0%",
    price: 5.29,
    rating: "4.90",
    ratingCount: 9,
    inStock: true,
    tastingNotes:
      "Crisp, effervescent sparkling club soda with balanced mineral salts—ideal for highballs, spritzes, and late-night mixers.",
    image: "/sites/mh2/canada-dry-club-soda.jpg",
    cardBg: "#EBDADD",
  },
  {
    slug: "coca-cola-zero-sugar-2l",
    name: "Coca-Cola Zero Sugar Soda",
    category: "non-alcoholic",
    categorySlug: "non-alcoholic",
    volume: "2 L",
    origin: "United States",
    region: "North America",
    abv: "0.0%",
    price: 5.29,
    rating: "4.90",
    ratingCount: 12,
    inStock: true,
    tastingNotes:
      "Classic cola refreshment with zero sugar, chilled and ready for rum, bourbon, or whiskey highballs.",
    image: "/sites/mh2/coca-cola-zero.jpg",
    cardBg: "#EBDADD",
  },
  {
    slug: "corona-extra",
    name: "Corona Extra",
    category: "beer",
    categorySlug: "beer",
    volume: "6 x 330 ml",
    origin: "Mexico",
    region: "Mexico City",
    abv: "4.6%",
    price: 16.99,
    rating: "4.90",
    ratingCount: 31,
    inStock: true,
    tastingNotes:
      "Light, crisp, golden Mexican pale lager brewed with barley malt, corn, and hops. Best served ice-cold with a fresh wedge of lime.",
    image: "/sites/mh2/corona-extra.png",
    cardBg: "#F0E6D0",
  },
  {
    slug: "grey-goose-vodka",
    name: "Grey Goose Vodka",
    category: "vodka",
    categorySlug: "vodka",
    volume: "750 ml",
    origin: "France",
    region: "Picardy & Cognac",
    abv: "40.0%",
    price: 49.99,
    rating: "4.90",
    ratingCount: 24,
    inStock: true,
    tastingNotes:
      "Distilled from soft winter wheat from Picardy and blended with Gensac spring water. Silky texture with subtle almond sweetness and a clean, bright finish.",
    image: "/sites/mh2/grey-goose-vodka.jpg",
    cardBg: "#E3E5E4",
  },
];

export const BROWSE_CATEGORIES: CategoryItem[] = [
  {
    name: "Wine",
    slug: "wine",
    emoji: "🍷",
    count: 26,
    gradient: "from-rose-50 to-stone-50",
    titleColor: "text-rose-900",
    hoverBorder: "hover:border-rose-400",
  },
  {
    name: "Champagne & Sparkling",
    slug: "champagne",
    emoji: "🍾",
    count: 3,
    gradient: "from-amber-50 to-stone-50",
    titleColor: "text-amber-900",
    hoverBorder: "hover:border-amber-400",
  },
  {
    name: "Whiskey",
    slug: "whiskey",
    emoji: "🥃",
    count: 10,
    gradient: "from-orange-50 to-stone-50",
    titleColor: "text-orange-950",
    hoverBorder: "hover:border-orange-400",
  },
  {
    name: "Tequila & Mezcal",
    slug: "tequila",
    emoji: "🌵",
    count: 4,
    gradient: "from-lime-50 to-stone-50",
    titleColor: "text-emerald-950",
    hoverBorder: "hover:border-lime-500",
  },
  {
    name: "Vodka",
    slug: "vodka",
    emoji: "🍸",
    count: 3,
    gradient: "from-sky-50 to-stone-50",
    titleColor: "text-sky-950",
    hoverBorder: "hover:border-sky-400",
  },
  {
    name: "Gin",
    slug: "gins",
    emoji: "🌿",
    count: 1,
    gradient: "from-teal-50 to-stone-50",
    titleColor: "text-teal-950",
    hoverBorder: "hover:border-teal-400",
  },
  {
    name: "Rum",
    slug: "rums",
    emoji: "🍹",
    count: 3,
    gradient: "from-amber-50 to-yellow-50",
    titleColor: "text-amber-950",
    hoverBorder: "hover:border-amber-500",
  },
  {
    name: "Beer & Cider",
    slug: "beer",
    emoji: "🍺",
    count: 3,
    gradient: "from-amber-50 to-stone-50",
    titleColor: "text-amber-900",
    hoverBorder: "hover:border-amber-400",
  },
  {
    name: "Non-Alcoholic & Mixers",
    slug: "non-alcoholic",
    emoji: "🥤",
    count: 3,
    gradient: "from-emerald-50 to-stone-50",
    titleColor: "text-emerald-900",
    hoverBorder: "hover:border-emerald-400",
  },
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    author: "Zachary Wall",
    role: "Local Guide",
    source: "Google Maps",
    quote:
      "Great selection of cold beers, coolers, and high-end spirits. Friendly staff always ready to help and recommend excellent wines!",
  },
  {
    author: "Joshua Ferguson",
    role: "Verified Buyer",
    source: "Google Maps",
    quote:
      "Open late till 2:00 AM every single day. Super convenient location on 4th St NW, clean store, and great prices. Highly recommended in Calgary NW!",
  },
  {
    author: "Adrian Cornish",
    role: "Local Customer",
    source: "Google Maps",
    quote:
      "Fast 15-minute pickup, free parking right in front of the door, and wide variety of tequila and chilled beer. Best liquor store in the neighborhood.",
  },
  {
    author: "JOd Devil",
    role: "Verified Customer",
    source: "Google Maps",
    quote:
      "Quick curbside pickup and very polite, helpful service every time I visit. Highly reliable for late-night liquor orders.",
  },
  {
    author: "Navneet K",
    role: "Verified Buyer",
    source: "Google Maps",
    quote:
      "Top notch service, great location right beside Pad Thai. Always find my favorite chilled champagne and wine without hassle.",
  },
  {
    author: "Sean O’Connor",
    role: "Delivery Order",
    source: "Uber Eats",
    quote:
      "Lightning fast Uber Eats delivery. Cold beers arrived ice-cold and bottles were packed securely with care.",
  },
];
