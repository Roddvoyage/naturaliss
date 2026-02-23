import type { Product } from "../types";

export const boneJointProducts: Product[] = [
  {
    id: "bj-001",
    slug: "calciboost",
    name: "CalciBoost",
    shortDescription: "Daily bone-strength support with calcium-focused essentials.",
    description:
      "CalciBoost is designed to support bone health and mineral balance as part of your everyday wellness routine. Ideal for people looking to stay consistent with long-term bone maintenance and active living.",
    highlights: ["Bone health support", "Daily mineral balance", "Easy-to-take capsules", "Routine-friendly formula"],
    details:
      "Suggested use: take daily with water, preferably with a meal. Not a substitute for a varied diet. If you are pregnant, nursing, or taking medication, consult a healthcare professional.",
    category: "bone-health",
    salesCount: 2010,
    price: { currency: "EUR", amount: 21.9 },
    images: [
      { src: "/images/products/bone-joint/calciboost/calciboost-1.png", alt: "CalciBoost package" },
      { src: "/images/products/bone-joint/calciboost/calciboost-2.png", alt: "CalciBoost capsules" },
      { src: "/images/products/bone-joint/calciboost/calciboost-3.png", alt: "Person holding a capsule and glass of water" },
      { src: "/images/products/bone-joint/calciboost/calciboost-4.png", alt: "Active lifestyle yoga pose" },
    ],
    cardImage: {
  src: "/images/products/bone-joint/calciboost/calciboost-card.jpg",
  alt: "CalciBoost product card",
},
    rating: { average: 4.8, count: 412 },
    inStock: true,
  },

  {
    id: "bj-002",
    slug: "calciboost-gel",
    name: "CalciBoost Gel",
    shortDescription: "Fast-absorbing gel for targeted joint comfort and recovery.",
    description:
      "CalciBoost Gel offers localized comfort support for joints and muscles. Perfect for active days, post-workout routines, or whenever you want targeted care without capsules.",
    highlights: ["Targeted comfort", "Quick, non-greasy application", "Great post-activity routine", "On-the-go friendly"],
    details:
      "Apply a small amount to the desired area and massage gently. Wash hands after use. Avoid contact with eyes and broken skin. For external use only.",
    category: "bone-health",
    salesCount: 980,
    price: { currency: "EUR", amount: 18.9 },
    images: [
      { src: "/images/products/bone-joint/calciboost-gel/calciboost-gel-1.png", alt: "CalciBoost Gel package" },
      { src: "/images/products/bone-joint/calciboost-gel/calciboost-gel-2.png", alt: "Applying CalciBoost Gel to hand" },
      { src: "/images/products/bone-joint/calciboost-gel/calciboost-gel-3.png", alt: "CalciBoost Gel close-up" },
      { src: "/images/products/bone-joint/calciboost-gel/calciboost-gel-4.png", alt: "Active lifestyle outdoor movement" },
    ],
        cardImage: {
  src: "/images/products/bone-joint/calciboost-gel/calciboost-gel-card.jpg",
  alt: "CalciBoost Gel product card",
},
    rating: { average: 4.3, count: 176 },
    inStock: true,
  },

  {
    id: "bj-003",
    slug: "movemint",
    name: "Movemint",
    shortDescription: "Mobility support for flexibility, movement, and active routines.",
    description:
      "Movemint is made for people who want to keep moving comfortably. It supports everyday mobility and flexibility—great for active lifestyles and consistent training habits.",
    highlights: ["Mobility & flexibility support", "Active-lifestyle friendly", "Everyday comfort routine", "Simple daily use"],
    details:
      "Suggested use: take daily with water. Consistency matters—use regularly as part of your wellness routine. If you have a medical condition, consult a healthcare professional before use.",
    category: "bone-health",
    salesCount: 1440,
    price: { currency: "EUR", amount: 24.9 },
    images: [
      { src: "/images/products/bone-joint/movemint/movemint-1.png", alt: "Movemint package" },
      { src: "/images/products/bone-joint/movemint/movemint-2.png", alt: "Movemint capsules" },
      { src: "/images/products/bone-joint/movemint/movemint-3.png", alt: "Customer taking capsules with water" },
      { src: "/images/products/bone-joint/movemint/movemint-4.png", alt: "Lifestyle stretching and movement" },
    ],
        cardImage: {
  src: "/images/products/bone-joint/movemint/movemint-card.jpg",
  alt: "Movemint product card",
},
    rating: { average: 4.6, count: 239 },
    inStock: true,
  },

  {
    id: "bj-004",
    slug: "jointease",
    name: "Joint Ease",
    shortDescription: "Everyday joint comfort support for smooth, easy movement.",
    description:
      "Joint Ease supports comfort and flexibility for everyday movement. A solid daily option for people who feel stiffness after long days, workouts, or repetitive routines.",
    highlights: ["Daily joint comfort", "Supports flexibility", "Great for busy routines", "Comfort-focused formula"],
    details:
      "Suggested use: take daily with food and water. Store in a cool, dry place. If you are taking medication or have a condition, consult a healthcare professional.",
    category: "bone-health",
    salesCount: 620,
    price: { currency: "EUR", amount: 16.9 },
    images: [
      { src: "/images/products/bone-joint/jointease/jointease-1.png", alt: "Joint Ease package" },
      { src: "/images/products/bone-joint/jointease/jointease-2.png", alt: "Applying Joint Ease product" },
      { src: "/images/products/bone-joint/jointease/jointease-3.png", alt: "Joint Ease close-up" },
      { src: "/images/products/bone-joint/jointease/jointease-4.png", alt: "Lifestyle walking outdoors" },
    ],
        cardImage: {
  src: "/images/products/bone-joint/jointease/jointease-card.jpg",
  alt: "JointEase product card",
},
    rating: { average: 3.9, count: 54 },
    inStock: true,
  },
];
