// src/lib/cart/cart-context.tsx
"use client";

import * as React from "react";
import type { CartItem, Product, ProductImage } from "../types";
import { toast } from "sonner";

type CartState = {
  items: CartItem[];
};

type AddItemPayload = {
  product: Product;
  qty?: number;
  image?: ProductImage; // allow overriding which image goes to cart
};

type CartAction =
  | { type: "INIT"; payload: CartState }
  | { type: "ADD_ITEM"; payload: AddItemPayload }
  | { type: "REMOVE_ITEM"; payload: { productId: string } }
  | { type: "SET_QTY"; payload: { productId: string; qty: number } }
  | { type: "CLEAR" };

const CART_STORAGE_KEY = "naturaliss_cart_v1";

const initialState: CartState = { items: [] };

function clampQty(qty: number) {
  // defensive: ensure integer 1..99
  const n = Number.isFinite(qty) ? Math.floor(qty) : 1;
  return Math.max(1, Math.min(99, n));
}

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "INIT":
      return action.payload;

    case "ADD_ITEM": {
      const { product, qty = 1, image } = action.payload;
      const nextQty = clampQty(qty);

      // Choose which image to store in cart:
      // Prefer explicit payload image, then product.cardImage, then product.images[0]
      const resolvedImage = image ?? product.cardImage ?? product.images?.[0] ?? undefined;

      const existing = state.items.find((i) => i.productId === product.id);

      if (existing) {
        return {
          items: state.items.map((i) =>
            i.productId === product.id
              ? {
                  ...i,
                  qty: clampQty(i.qty + nextQty),
                  image: resolvedImage ?? i.image,
                }
              : i
          ),
        };
      }

      const newItem: CartItem = {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: resolvedImage,
        qty: nextQty,
      };

      return { items: [...state.items, newItem] };
    }

    case "REMOVE_ITEM":
      return { items: state.items.filter((i) => i.productId !== action.payload.productId) };

    case "SET_QTY":
      return {
        items: state.items.map((i) =>
          i.productId === action.payload.productId ? { ...i, qty: clampQty(action.payload.qty) } : i
        ),
      };

    case "CLEAR":
      return { items: [] };

    default:
      return state;
  }
}

type CartContextValue = {
  items: CartItem[];
  totalItems: number; // total quantity (sum)
  subtotalEUR: number; // number for display
  addItem: (product: Product, qty?: number, image?: ProductImage) => void;
  removeItem: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;
};

const CartContext = React.createContext<CartContextValue | null>(null);

function calcSubtotalEUR(items: CartItem[]) {
  return items.reduce((acc, item) => acc + item.price.amount * item.qty, 0);
}

function calcTotalItems(items: CartItem[]) {
  return items.reduce((acc, item) => acc + item.qty, 0);
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = React.useReducer(reducer, initialState);

  // Load from localStorage once
  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as CartState;

      if (parsed && Array.isArray(parsed.items)) {
        dispatch({ type: "INIT", payload: parsed });
      }
    } catch {
      // ignore malformed storage
    }
  }, []);

  // Persist to localStorage on change
  React.useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const value = React.useMemo<CartContextValue>(() => {
    const totalItems = calcTotalItems(state.items);
    const subtotalEUR = calcSubtotalEUR(state.items);

    return {
      items: state.items,
      totalItems,
      subtotalEUR,

      addItem: (product, qty, image) => {
        const addQty = clampQty(qty ?? 1);
        dispatch({ type: "ADD_ITEM", payload: { product, qty, image } });
        toast.success(`Added to cart`, { description: `${product.name} × ${addQty}` });
      },

      removeItem: (productId) => {
        const removed = state.items.find((i) => i.productId === productId);
        dispatch({ type: "REMOVE_ITEM", payload: { productId } });

        if (removed) {
          toast(`Removed from cart`, { description: removed.name });
        } else {
          toast(`Removed item`);
        }
      },

      setQty: (productId, qty) => {
        const next = clampQty(qty);
        const current = state.items.find((i) => i.productId === productId);

        dispatch({ type: "SET_QTY", payload: { productId, qty: next } });

        // Only toast if it actually changed and we know the product
        if (current && current.qty !== next) {
          toast(`Quantity updated`, { description: `${current.name} → ${next}` });
        }
      },

      clear: () => {
        dispatch({ type: "CLEAR" });
        toast("Cart cleared");
      },
    };
  }, [state.items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = React.useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider />");
  return ctx;
}
