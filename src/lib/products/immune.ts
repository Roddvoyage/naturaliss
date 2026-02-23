import type { Product } from "../types";

export const immuneProducts: Product[] = [
  {
    id: "i-001",
    slug: "dailydefense",
    name: "DailyDefense",
    shortDescription: "Everyday immune support to help you stay consistent year-round.",
    description:
      "DailyDefense is a daily immune-support formula designed to complement a healthy lifestyle. A great foundational option when you want simple, consistent support for your routine.",
    highlights: ["Daily immune support", "Routine-friendly", "Great year-round option", "Simple everyday formula"],
    details:
      "Suggested use: take daily with water, preferably with food. Not intended to diagnose, treat, cure, or prevent disease. If you are pregnant, nursing, or taking medication, consult a healthcare professional.",
    category: "immune",
    salesCount: 2460,
    price: { currency: "EUR", amount: 21.9 },
    images: [
      { src: "/images/products/immune/dailydefense/dailydefense-1.png", alt: "DailyDefense package" },
      { src: "/images/products/immune/dailydefense/dailydefense-2.png", alt: "DailyDefense capsules" },
      { src: "/images/products/immune/dailydefense/dailydefense-3.png", alt: "Person taking capsules with water" },
      { src: "/images/products/immune/dailydefense/dailydefense-4.png", alt: "Active lifestyle outdoors" },
    ],
        cardImage: {
  src: "/images/products/immune/dailydefense/dailydefense-card.jpg",
  alt: "DailyDefense product card",
},
    rating: { average: 4.8, count: 503 },
    inStock: true,
  },

  {
    id: "i-002",
    slug: "zinczen",
    name: "ZincZen",
    shortDescription: "Zinc-focused support for immune function and daily resilience.",
    description:
      "ZincZen is built around zinc as a key micronutrient to support normal immune function. Ideal for people who want straightforward daily support—especially during busy seasons and travel-heavy weeks.",
    highlights: ["Zinc-based support", "Supports daily resilience", "Travel-friendly routine", "Clean, simple option"],
    details:
      "Suggested use: take daily with food and water. Do not exceed the recommended dose. If you are taking medication or have a health condition, consult a healthcare professional.",
    category: "immune",
    salesCount: 1185,
    price: { currency: "EUR", amount: 16.9 },
    images: [
      { src: "/images/products/immune/zinczen/zinczen-1.png", alt: "ZincZen package" },
      { src: "/images/products/immune/zinczen/zinczen-2.png", alt: "ZincZen capsules close-up" },
      { src: "/images/products/immune/zinczen/zinczen-3.png", alt: "ZincZen label detail" },
      { src: "/images/products/immune/zinczen/zinczen-4.jpg", alt: "Lifestyle wellness moment" },
    ],
        cardImage: {
  src: "/images/products/immune/zinczen/zinczen-card.jpg",
  alt: "ZincZen product card",
},
    rating: { average: 4.1, count: 167 },
    inStock: true,
  },
];