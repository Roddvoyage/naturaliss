import type { Product, ProductCategory } from "../types";
import { products } from "./index";

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category?: ProductCategory): Product[] {
  if (!category) return products;
  return products.filter((p) => p.category === category);
}
