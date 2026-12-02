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
  inStock?: boolean;
  tastingNotes?: string;
  image: string;
}

export interface CategoryItem {
  name: string;
  slug: string;
  count: number;
}

export interface FilterCategory {
  label: string;
  slug: string;
}

export function withBasePath(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return base && path.startsWith("/") && !path.startsWith(base)
    ? `${base}${path}`
    : path;
}

/** Small thumbnail variant of a product image (128px wide, for 64px slots). */
export function thumbFor(image: string): string {
  return image.replace(/\.(jpg|jpeg|png)$/i, "-thumb.jpg");
}

export const STORE_INFO = {
  name: "Whitehorn's Liquor Store",
  fullAddress: "4525 52 Street NE, Unit 9, Calgary, AB T1Y 7M3, Canada",
  hours: "10:00 AM–2:00 AM daily",
  phoneDisplay: "(403) 568-1551",
  phoneHref: "tel:+14035681551",
  mapsUrl: "https://maps.app.goo.gl/q1tyEWsur1xp2ffg7",
} as const;

export const FILTER_CATEGORIES: FilterCategory[] = [
  { label: "All Bottles", slug: "all" },
  { label: "Wine", slug: "wine" },
  { label: "Champagne & Sparkling", slug: "champagne" },
  { label: "Whiskey", slug: "whiskey" },
  { label: "Tequila & Mezcal", slug: "tequila" },
  { label: "Vodka", slug: "vodka" },
  { label: "Gin", slug: "gin" },
  { label: "Rum", slug: "rum" },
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
    inStock: true,
    tastingNotes:
      "Classic Swedish winter wheat vodka produced using continuous single-source distillation. Rich, full-bodied and complex, yet smooth and mellow with a distinct character of grain, followed by a hint of dried fruit.",
    image: "/sites/whitehorn/absolut-vodka.jpg",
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
    inStock: true,
    tastingNotes:
      "Artisanal grower Champagne blending Pinot Noir, Chardonnay, and Meunier. Crisp orchard pear, toasted brioche, chalky minerality, and a vibrant, persistent finish.",
    image: "/sites/whitehorn/bereche-champagne.jpg",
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
    inStock: true,
    tastingNotes:
      "Creamy, fine-beaded mousse with delicate aromas of white blossom, Mirabelle plum, honeyed brioche, and fresh citrus zest.",
    image: "/sites/whitehorn/besserat-champagne.jpg",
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
    inStock: true,
    tastingNotes:
      "Refined, balanced cuvée offering bright notes of ripe pear, floral honeysuckle, toasted almond, and lively acidity.",
    image: "/sites/whitehorn/billecart-champagne.jpg",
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
    inStock: true,
    tastingNotes:
      "Crisp, effervescent sparkling club soda with balanced mineral salts—ideal for highballs, spritzes, and late-night mixers.",
    image: "/sites/whitehorn/canada-dry-club-soda.jpg",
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
    inStock: true,
    tastingNotes:
      "Classic cola refreshment with zero sugar, chilled and ready for rum, bourbon, or whiskey highballs.",
    image: "/sites/whitehorn/coca-cola-zero.jpg",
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
    inStock: true,
    tastingNotes:
      "Light, crisp, golden Mexican pale lager brewed with barley malt, corn, and hops. Best served ice-cold with a fresh wedge of lime.",
    image: "/sites/whitehorn/corona-extra.jpg",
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
    inStock: true,
    tastingNotes:
      "Distilled from soft winter wheat from Picardy and blended with Gensac spring water. Silky texture with subtle almond sweetness and a clean, bright finish.",
    image: "/sites/whitehorn/grey-goose-vodka.jpg",
  },
];

export const BROWSE_CATEGORIES: CategoryItem[] = [
  {
    name: "Wine",
    slug: "wine",
    count: 0,
  },
  {
    name: "Champagne & Sparkling",
    slug: "champagne",
    count: 3,
  },
  {
    name: "Whiskey",
    slug: "whiskey",
    count: 0,
  },
  {
    name: "Tequila & Mezcal",
    slug: "tequila",
    count: 0,
  },
  {
    name: "Vodka",
    slug: "vodka",
    count: 2,
  },
  {
    name: "Gin",
    slug: "gin",
    count: 0,
  },
  {
    name: "Rum",
    slug: "rum",
    count: 0,
  },
  {
    name: "Beer & Cider",
    slug: "beer",
    count: 1,
  },
  {
    name: "Non-Alcoholic & Mixers",
    slug: "non-alcoholic",
    count: 2,
  },
];

/** Look up a single product by its URL slug. */
export function getProductBySlug(slug: string): ProductItem | undefined {
  return FEATURED_PRODUCTS.find((product) => product.slug === slug);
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
