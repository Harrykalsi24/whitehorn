import type { MetadataRoute } from "next";
import { FEATURED_PRODUCTS } from "@/components/sites/whitehorn/data";

export const dynamic = "force-static";

const BASE = "https://harrykalsi24.github.io/whitehorn";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/shop", "/about", "/contact"].map((path) => ({
    url: `${BASE}${path}/`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const products = FEATURED_PRODUCTS.map((product) => ({
    url: `${BASE}/shop/${product.slug}/`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...routes, ...products];
}
