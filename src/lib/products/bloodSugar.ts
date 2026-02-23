// src/lib/products/bloodSugar.ts
import type { Product } from "../types";

export const bloodSugarProducts: Product[] = [
  {
    id: "bs-001",
    slug: "glucobalance",
    name: "GlucoBalance",
    shortDescription: "Everyday support for healthy glucose metabolism and steady energy.",
    description:
      "GlucoBalance is formulated to support balanced blood sugar levels as part of a healthy lifestyle. Ideal for daily routines, especially alongside mindful nutrition and consistent activity.",
    details:
      "Suggested use: take daily with water. Not a substitute for a varied diet. If you are pregnant, nursing, or taking medication, consult a healthcare professional.",
    highlights: ["Metabolic support", "Daily energy balance", "Clean, simple formula", "Easy daily routine"],
    category: "blood-sugar",
    salesCount: 1840,
    price: { currency: "EUR", amount: 22.9 },
    images: [
      { src: "/images/products/blood-sugar/glucobalance/glucoBalance-1.png", alt: "GlucoBalance package" },
      { src: "/images/products/blood-sugar/glucobalance/glucoBalance-2.png", alt: "GlucoBalance capsules" },
      { src: "/images/products/blood-sugar/glucobalance/glucoBalance-3.jpg", alt: "Customer holding capsule" },
      { src: "/images/products/blood-sugar/glucobalance/glucoBalance-4.png", alt: "Active lifestyle outdoors" },
    ],
    cardImage: {
  src: "/images/products/blood-sugar/glucobalance/glucoBalance-card.jpg",
  alt: "CalciBoost product card",
},
    rating: { average: 4.7, count: 268 },
    inStock: true,
  },

  {
    id: "bs-002",
    slug: "glyciease",
    name: "GlyciEase",
    shortDescription: "Support for post-meal balance and daily wellbeing.",
    description:
      "GlyciEase is designed to complement your meals by supporting healthy glucose handling and overall metabolic comfort. A great choice for people who want extra support around busy days and imperfect meals.",
    details:
      "Suggested use: take with meals. Not intended to diagnose, treat, cure, or prevent disease. Consult a professional if you are on glucose-lowering medication.",
    highlights: ["Post-meal support", "Helps maintain steady levels", "Convenient with food", "Gentle daily option"],
    category: "blood-sugar",
    salesCount: 1125,
    price: { currency: "EUR", amount: 19.9 },
    images: [
      { src: "/images/products/blood-sugar/glyciease/glyciease-1.png", alt: "GlyciEase package" },
      { src: "/images/products/blood-sugar/glyciease/glyciease-2.png", alt: "GlyciEase capsules close-up" },
      { src: "/images/products/blood-sugar/glyciease/glyciease-3.png", alt: "GlyciEase label detail" },
      { src: "/images/products/blood-sugar/glyciease/glyciease-4.jpg", alt: "Healthy meal lifestyle" },
    ],
    cardImage: {
  src: "/images/products/blood-sugar/glyciease/glyciease-card.jpg",
  alt: "GlyciEase product card",
},
    rating: { average: 4.2, count: 143 },
    inStock: true,
  },

  {
    id: "bs-003",
    slug: "sugarshield",
    name: "SugarShield",
    shortDescription: "Daily support for long-term metabolic health.",
    description:
      "SugarShield supports healthy glucose balance and helps you stay consistent with your wellness routine. Best used daily for steady, ongoing support together with good habits.",
    details:
      "Suggested use: take daily at the same time each day. Store in a cool, dry place. If you have a medical condition, seek professional advice before use.",
    highlights: ["Everyday metabolic support", "Consistent routine-friendly", "Supports healthy habits", "Great long-term option"],
    category: "blood-sugar",
    salesCount: 760,
    price: { currency: "EUR", amount: 26.9 },
    images: [
      { src: "/images/products/blood-sugar/sugarshield/sugarshield-1.png", alt: "SugarShield package" },
      { src: "/images/products/blood-sugar/sugarshield/sugarshield-2.png", alt: "SugarShield capsules" },
      { src: "/images/products/blood-sugar/sugarshield/sugarshield-3.png", alt: "Customer preparing supplement" },
      { src: "/images/products/blood-sugar/sugarshield/sugarshield-4.jpg", alt: "Balanced lifestyle routine" },
    ],
    cardImage: {
  src: "/images/products/blood-sugar/sugarshield/sugarshield-card.jpg",
  alt: "SugarShield product card",
},
    rating: { average: 3.9, count: 89 },
    inStock: true,
  },
];
