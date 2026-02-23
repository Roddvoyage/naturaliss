import type { CartItem, CartState, Product } from "../types";

export function createEmptyCart(): CartState {
  return { items: [] };
}

export function addItemToCart(state: CartState, product: Product, qty = 1): CartState {
  const safeQty = Math.max(1, Math.floor(qty));

  const existing = state.items.find((it) => it.productId === product.id);
  if (existing) {
    return {
      items: state.items.map((it) =>
        it.productId === product.id ? { ...it, qty: Math.min(99, it.qty + safeQty) } : it
      ),
    };
  }

  const image = product.cardImage ?? product.images?.[0];

  const newItem: CartItem = {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    image,
    qty: Math.min(99, safeQty),
  };

  return { items: [...state.items, newItem] };
}

export function removeItemFromCart(state: CartState, productId: string): CartState {
  return { items: state.items.filter((it) => it.productId !== productId) };
}

export function setQtyInCart(state: CartState, productId: string, qty: number): CartState {
  const nextQty = Math.floor(qty);

  // qty <= 0 means remove
  if (nextQty <= 0) return removeItemFromCart(state, productId);

  return {
    items: state.items.map((it) =>
      it.productId === productId ? { ...it, qty: Math.min(99, nextQty) } : it
    ),
  };
}

export function subtotalEUR(state: CartState): number {
  const raw = state.items.reduce((sum, it) => sum + it.price.amount * it.qty, 0);
  return Math.round(raw * 100) / 100;
}
