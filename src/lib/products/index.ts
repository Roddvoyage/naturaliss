import type { Product, ProductCategory } from "../types";

import { boneJointProducts } from "./boneJoint";
import { immuneProducts } from "./immune";
import { sexualWellnessProducts } from "./sexualWellness";
import { sleepBrainProducts } from "./sleepBrain";
import { bloodSugarProducts } from "./bloodSugar";
import { digestiveProducts } from "./digestive";

export const products: Product[] = [
  ...boneJointProducts,
  ...immuneProducts,
  ...sexualWellnessProducts,
  ...sleepBrainProducts,
  ...bloodSugarProducts,
  ...digestiveProducts,
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category?: ProductCategory) {
  if (!category) return products;
  return products.filter((p) => p.category === category);
}
