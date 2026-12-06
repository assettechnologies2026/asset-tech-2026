import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/company";
import { productCategories } from "@/data/products";
import { solutions } from "@/data/solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  });
  return [
    entry("/", 1),
    entry("/products", 0.9),
    ...productCategories.map((c) => entry(`/products/${c.slug}`, 0.8)),
    entry("/solutions", 0.9),
    ...solutions.map((s) => entry(`/solutions/${s.slug}`, 0.8)),
    entry("/about", 0.6),
    entry("/contact", 0.7),
    entry("/request-quote", 0.8),
  ];
}
