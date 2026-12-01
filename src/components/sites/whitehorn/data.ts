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

export interface FilterCategory {
  label: string;
  slug: string;
  count?: number;
}

export function withBasePath(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return base && path.startsWith("/") && !path.startsWith(base)
    ? `${base}${path}`
    : path;
}

export const STORE_INFO = {
  name: "Whitehorn's Liquor Store",
  tagline: "Wine, Beer & Spirits",
  legalName: "Whitehorn's Liquor Store",
  addressLine1: "4525 52 Street NE, Unit 9",
  addressDisplay: "4525 52 Street NE, Unit 9",
  cityProvince: "Calgary, AB T1Y 7M3",
  country: "Canada",
  fullAddress: "4525 52 Street NE, Unit 9, Calgary, AB T1Y 7M3, Canada",
  cityFull: "Calgary, Alberta",
  neighborhood: "Whitehorn, Calgary NE",
  hours: "10:00 AM–2:00 AM daily",
  hoursShort: "10 AM–2 AM",
  phoneDisplay: "(403) 568-1551",
  phoneIntl: "+1 (403) 568-1551",
  phoneHref: "tel:+14035681551",
  mapsUrl: "https://maps.app.goo.gl/q1tyEWsur1xp2ffg7",
} as const;

export const FILTER_CATEGORIES: FilterCategory[] = [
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
    image: "/sites/whitehorn/absolut-vodka.jpg",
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
    image: "/sites/whitehorn/bereche-champagne.jpg",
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
    image: "/sites/whitehorn/besserat-champagne.jpg",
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
    image: "/sites/whitehorn/billecart-champagne.jpg",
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
    image: "/sites/whitehorn/canada-dry-club-soda.jpg",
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
    image: "/sites/whitehorn/coca-cola-zero.jpg",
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
    image: "/sites/whitehorn/corona-extra.png",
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
    image: "/sites/whitehorn/grey-goose-vodka.jpg",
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

/** Look up a single product by its URL slug. */
export function getProductBySlug(slug: string): ProductItem | undefined {
  return FEATURED_PRODUCTS.find((product) => product.slug === slug);
}

/** Filter products by category slug, or return all when slug is "all" or empty. */
export function getProductsByCategory(categorySlug: string): ProductItem[] {
  if (!categorySlug || categorySlug === "all") {
    return FEATURED_PRODUCTS;
  }
  return FEATURED_PRODUCTS.filter(
    (product) => product.categorySlug === categorySlug
  );
}

/** Return related products from the same category, excluding the given slug. */
export function getRelatedProducts(
  slug: string,
  limit = 4
): ProductItem[] {
  const current = getProductBySlug(slug);
  if (!current) return FEATURED_PRODUCTS.slice(0, limit);

  const sameCategory = FEATURED_PRODUCTS.filter(
    (p) => p.slug !== slug && p.categorySlug === current.categorySlug
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);

  const others = FEATURED_PRODUCTS.filter(
    (p) => p.slug !== slug && p.categorySlug !== current.categorySlug
  );
  return [...sameCategory, ...others].slice(0, limit);
}
