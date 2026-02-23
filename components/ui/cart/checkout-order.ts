"use client";

import type { CartItem } from "../../../src/lib/types";

export type DeliveryMethod = {
  id: "standard" | "express";
  name: string;
  eta: string;
  price: number;
};

export type PaymentMethod = "card" | "paypal" | "etransfer";

export type CustomerInfo = {
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  company?: string;
  address: string;
  apartment?: string;
  city: string;
  region?: string;
  postal: string;
  country: string;
};

export type PaymentSummary =
  | { method: "card"; cardLast4?: string; nameOnCard?: string }
  | { method: "paypal" }
  | { method: "etransfer" };

export type LastOrder = {
  orderNumber: string;
  createdAt: string;
  customer: CustomerInfo;
  delivery: DeliveryMethod;
  payment: PaymentSummary;

  items: Array<{
    productId: string;
    slug: string;
    name: string;
    qty: number;
    unitPrice: number;
    imageSrc?: string;
    imageAlt?: string;
  }>;

  subtotalEUR: number;
  taxesEUR: number;
  totalEUR: number;
};

const LAST_ORDER_STORAGE_KEY = "naturaliss_last_order_v1";

function safeNumber(n: unknown, fallback = 0) {
  return typeof n === "number" && Number.isFinite(n) ? n : fallback;
}

function genOrderNumber() {
  const rand = Math.floor(Math.random() * 900000) + 100000;
  return `NB-${rand}`;
}

function digitsOnly(s: string) {
  return s.replace(/\D/g, "");
}

export function buildLastOrder(args: {
  items: CartItem[];
  delivery: DeliveryMethod;
  customer: CustomerInfo;

  paymentMethod: PaymentMethod;
  cardNumberDigits?: string;
  cardName?: string;

  subtotalEUR: number;
  taxesEUR: number;
  totalEUR: number;
}): LastOrder {
  const createdAt = new Date().toISOString();

  const payment: PaymentSummary =
    args.paymentMethod === "card"
      ? {
          method: "card",
          cardLast4: digitsOnly(args.cardNumberDigits ?? "").slice(-4) || undefined,
          nameOnCard: (args.cardName ?? "").trim() || undefined,
        }
      : args.paymentMethod === "paypal"
        ? { method: "paypal" }
        : { method: "etransfer" };

  return {
    orderNumber: genOrderNumber(),
    createdAt,
    customer: args.customer,
    delivery: args.delivery,
    payment,

    items: (args.items ?? []).map((it) => {
      const unitPrice = safeNumber(it.price?.amount, 0);

      return {
        productId: it.productId,
        slug: it.slug,
        name: it.name,
        qty: it.qty,
        unitPrice,
        imageSrc: it.image?.src,
        imageAlt: it.image?.alt ?? it.name,
      };
    }),

    subtotalEUR: safeNumber(args.subtotalEUR, 0),
    taxesEUR: safeNumber(args.taxesEUR, 0),
    totalEUR: safeNumber(args.totalEUR, 0),
  };
}

export function saveLastOrder(order: LastOrder) {
  try {
    window.localStorage.setItem(LAST_ORDER_STORAGE_KEY, JSON.stringify(order));
  } catch {
  }
}

export function loadLastOrder(): LastOrder | null {
  try {
    const raw = window.localStorage.getItem(LAST_ORDER_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as LastOrder;
  } catch {
    return null;
  }
}

export function clearLastOrder() {
  try {
    window.localStorage.removeItem(LAST_ORDER_STORAGE_KEY);
  } catch {
  }
}
