import type { Category } from "@/types/api";

const CATEGORY_COVERS: Record<string, string> = {
  "turkish-coffee": "/assets/categories/turkish-coffee.jpg",
  "filter-coffee": "/assets/categories/filter-coffee.jpg",
  "drip-coffee": "/assets/categories/drip-coffee.jpg",
  espresso: "/assets/categories/espresso.jpg",
  "arabic-coffee": "/assets/categories/arabic-coffee.jpg",
  "rio-house": "/assets/categories/rio-house.jpg",
  "caffitaly-capsules": "/assets/categories/caffitaly-capsules.jpg",
  "caffitaly-machines": "/assets/categories/caffitaly-machines.jpg",
};

export function categoryCover(category: Pick<Category, "slug" | "image"> | { slug?: string; image?: string | null }) {
  if (category.slug && CATEGORY_COVERS[category.slug]) return CATEGORY_COVERS[category.slug];
  return category.image || null;
}
