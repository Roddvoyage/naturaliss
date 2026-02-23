// src/lib/analytics/ga4.ts
import type { Product } from "../types";

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

function hasGtag() {
  return typeof window !== "undefined" && typeof window.gtag === "function";
}

export function gaEvent(eventName: string, params?: Record<string, any>) {
  if (!hasGtag()) return;
  window.gtag!("event", eventName, params ?? {});
}

export function trackViewItem(product: Product) {
  gaEvent("view_item", {
    currency: product.price.currency,
    value: product.price.amount,
    items: [
      {
        item_id: product.id,
        item_name: product.name,
        item_category: product.category,
        item_variant: product.slug,
        price: product.price.amount,
        quantity: 1,
      },
    ],
  });
}

export function trackAddToCart(product: Product, qty: number) {
  gaEvent("add_to_cart", {
    currency: product.price.currency,
    value: product.price.amount * qty,
    items: [
      {
        item_id: product.id,
        item_name: product.name,
        item_category: product.category,
        item_variant: product.slug,
        price: product.price.amount,
        quantity: qty,
      },
    ],
  });
}

export function trackBeginCheckout(items: Array<{ productId: string; name: string; qty: number; price: { amount: number; currency: string } }>) {
  const currency = items[0]?.price.currency ?? "EUR";
  const value = items.reduce((sum, it) => sum + it.price.amount * it.qty, 0);

  gaEvent("begin_checkout", {
    currency,
    value,
    items: items.map((it) => ({
      item_id: it.productId,
      item_name: it.name,
      price: it.price.amount,
      quantity: it.qty,
    })),
  });
}

export function trackPurchase(order: {
  orderNumber: string;
  totalEUR: number;
  items: Array<{ productId: string; name: string; qty: number; price: { amount: number; currency: string } }>;
}) {
  gaEvent("purchase", {
    transaction_id: order.orderNumber,
    currency: "EUR",
    value: order.totalEUR,
    items: order.items.map((it) => ({
      item_id: it.productId,
      item_name: it.name,
      price: it.price.amount,
      quantity: it.qty,
    })),
  });
}
