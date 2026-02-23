// src/lib/analytics/ecommerce.ts
import type { Product } from "../types";
import { gtag } from "./gtag";

type GAItem = {
  item_id: string;
  item_name: string;
  price?: number;
  quantity?: number;
  currency?: string;

  // optional (only include if you have these fields)
  item_category?: string;
  item_variant?: string;
};

function currencyForProduct(p: Product) {
  return p.price?.currency ?? "EUR";
}

function toItemFromProduct(p: Product, qty = 1): GAItem {
  return {
    item_id: String(p.id),
    item_name: p.name,
    item_category: p.category, // Product has category ✅
    item_variant: p.slug,
    price: p.price.amount,
    quantity: qty,
    currency: currencyForProduct(p),
  };
}

function cleanItems(items: GAItem[]) {
  // remove undefined props so GA payload is clean
  return items.map((it) => {
    const out: Record<string, any> = {};
    Object.entries(it).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") out[k] = v;
    });
    return out;
  });
}

export function trackViewItem(product: Product) {
  gtag("event", "view_item", {
    currency: product.price.currency,
    value: product.price.amount,
    items: [toGaItem(product, 1)],
  });
}

export function trackAddToCart(product: Product, qty: number) {
  gtag("event", "add_to_cart", {
    currency: product.price.currency,
    value: product.price.amount * qty,
    items: [toGaItem(product, qty)],
  });
}

export function trackBeginCheckout(items: GAItem[], value: number, currency = "EUR") {
  gtag("event", "begin_checkout", {
    currency,
    value,
    items: cleanItems(items),
  });
}

export function trackPurchase(args: {
  transaction_id: string;
  value: number;
  tax?: number;
  shipping?: number;
  currency?: string;
  items: GAItem[];
}) {
  gtag("event", "purchase", {
    transaction_id: args.transaction_id,
    value: args.value,
    tax: args.tax ?? 0,
    shipping: args.shipping ?? 0,
    currency: args.currency ?? "EUR",
    items: cleanItems(args.items),
  });
}

function toGaItem(product: Product, quantity = 1) {
  return {
    item_id: product.id,
    item_name: product.name,
    item_category: product.category,
    item_variant: product.slug,
    price: product.price.amount,
    quantity,
    currency: product.price.currency,
  };
}

