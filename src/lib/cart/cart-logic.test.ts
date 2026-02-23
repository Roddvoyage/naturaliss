import { describe, it, expect } from "vitest";
import type { Product } from "../types";
import {
  addItemToCart,
  createEmptyCart,
  removeItemFromCart,
  setQtyInCart,
  subtotalEUR,
} from "./cart-logic";

function mockProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: "p1",
    slug: "product-1",
    name: "Product 1",
    category: "immune",
    price: { currency: "EUR", amount: 10 },
    images: [{ src: "/x.png", alt: "Image" }],
    ...overrides,
  };
}

describe("cart-logic", () => {
  it("adds a new item to an empty cart", () => {
    const cart = createEmptyCart();
    const p = mockProduct();

    const next = addItemToCart(cart, p, 1);

    expect(next.items).toHaveLength(1);
    expect(next.items[0].productId).toBe("p1");
    expect(next.items[0].qty).toBe(1);
  });

  it("increments qty if item already exists", () => {
    const p = mockProduct();
    const cart1 = addItemToCart(createEmptyCart(), p, 1);

    const cart2 = addItemToCart(cart1, p, 2);

    expect(cart2.items).toHaveLength(1);
    expect(cart2.items[0].qty).toBe(3);
  });

  it("removes an item by productId", () => {
    const p = mockProduct();
    const cart1 = addItemToCart(createEmptyCart(), p, 1);

    const cart2 = removeItemFromCart(cart1, "p1");

    expect(cart2.items).toHaveLength(0);
  });

  it("setQty updates qty", () => {
    const p = mockProduct();
    const cart1 = addItemToCart(createEmptyCart(), p, 1);

    const cart2 = setQtyInCart(cart1, "p1", 5);

    expect(cart2.items[0].qty).toBe(5);
  });

  it("setQty <= 0 removes the item", () => {
    const p = mockProduct();
    const cart1 = addItemToCart(createEmptyCart(), p, 1);

    const cart2 = setQtyInCart(cart1, "p1", 0);

    expect(cart2.items).toHaveLength(0);
  });

  it("subtotalEUR sums price * qty and rounds to cents", () => {
    const p1 = mockProduct({ id: "p1", price: { currency: "EUR", amount: 9.99 } });
    const p2 = mockProduct({ id: "p2", slug: "p2", name: "P2", price: { currency: "EUR", amount: 2 } });

    let cart = createEmptyCart();
    cart = addItemToCart(cart, p1, 2); // 19.98
    cart = addItemToCart(cart, p2, 3); // 6.00

    expect(subtotalEUR(cart)).toBe(25.98);
  });
});
