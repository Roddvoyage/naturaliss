"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";
import FancyButton2 from "../../../src/components/FancyButton2";

import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

import { useCart } from "../../../src/lib/cart/cart-context";

function formatEUR(value: number) {
  return new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

function clampQty(qty: number) {
  return Math.max(1, Math.min(99, qty));
}

export default function CartSheet() {
  const { items, totalItems, subtotalEUR, removeItem, setQty } = useCart();

  function decItem(productId: string, currentQty: number) {
    const next = currentQty - 1;
    if (next < 1) {
      removeItem(productId);
      return;
    }
    setQty(productId, clampQty(next));
  }

  function incItem(productId: string, currentQty: number) {
    setQty(productId, clampQty(currentQty + 1));
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open cart"
          className="relative grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[#0F6D40]/30 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.05)] transition hover:bg-[#FFEE8C] hover:border-[#FFEE8C]"
        >
          <ShoppingBag className="h-5 w-5 text-[#0F6D40]" />
          {totalItems > 0 && (
            <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-[var(--color-primary)] text-xs font-semibold text-white">
              {totalItems}
            </span>
          )}
        </button>
      </SheetTrigger>

      <SheetContent side="right" className="w-full p-0 sm:max-w-md">
        <div className="flex h-full flex-col bg-white">
          <SheetHeader className="px-6 py-5">
            <div className="flex items-center justify-between">
              <SheetTitle className="text-lg font-semibold">Shopping cart</SheetTitle>

              <SheetClose asChild>
                <button
                  type="button"
                  aria-label="Close cart"
                  className="grid h-9 w-9 place-items-center rounded-full border border-black/10 hover:bg-black/[0.03]"
                >
                  <X className="h-5 w-5" />
                </button>
              </SheetClose>
            </div>
          </SheetHeader>

          <Separator />

          <ScrollArea className="flex-1 px-6 py-4">
            {items.length === 0 ? (
              <p className="text-sm text-black/60 [font-family:var(--font-quicksand)]">Your cart is empty.</p>
            ) : (
              <ul className="space-y-5 [font-family:var(--font-quicksand)]">
                {items.map((item) => {
                  const imgSrc = item.image?.src ?? "/vivapulse.png";
                  const imgAlt = item.image?.alt ?? item.name;

                  return (
                    <li key={item.productId} className="flex gap-4">
                      <Link
                        href={`/store/${item.slug}`}
                        className="h-20 w-20 overflow-hidden rounded-xl border border-black/10 bg-white"
                      >
                        <Image
                          src={imgSrc}
                          alt={imgAlt}
                          width={160}
                          height={160}
                          className="h-full w-full object-cover"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Link href={`/store/${item.slug}`} className="font-medium leading-tight hover:opacity-80">
                              {item.name}
                            </Link>

                            <div className="mt-2 inline-flex items-center rounded-lg border border-black/10 bg-white">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                className="h-8 w-8 rounded-l-lg text-lg text-gray-700 hover:bg-black/[0.03]"
                                onClick={() => decItem(item.productId, item.qty)}
                              >
                                −
                              </button>

                              <div className="min-w-[44px] select-none text-center text-sm font-semibold text-gray-900">
                                {item.qty}
                              </div>

                              <button
                                type="button"
                                aria-label="Increase quantity"
                                className="h-8 w-8 rounded-r-lg text-lg text-gray-700 hover:bg-black/[0.03]"
                                onClick={() => incItem(item.productId, item.qty)}
                              >
                                +
                              </button>
                            </div>
                          </div>

                          <p className="font-semibold">{formatEUR(item.price.amount)}</p>
                        </div>

                        <div className="mt-3 flex items-end justify-between [font-family:var(--font-quicksand)]">
                          <p className="text-sm text-black/60">
                            Line total: {formatEUR(item.price.amount * item.qty)}
                          </p>

                          <button
                            type="button"
                            onClick={() => removeItem(item.productId)}
                            className="text-sm font-semibold text-[var(--color-primary)] hover:opacity-80 [font-family:var(--font-quicksand)]"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </ScrollArea>

          <Separator />

          <div className="px-6 py-5">
            <div className="flex items-center justify-between text-base font-semibold [font-family:var(--font-quicksand)]">
              <span>Subtotal</span>
              <span>{formatEUR(subtotalEUR)}</span>
            </div>

            <p className="mt-1 text-sm text-black/60 [font-family:var(--font-quicksand)]">
              Shipping and taxes calculated at checkout.
            </p>

            <div className="mt-5 flex flex-col gap-3">
              <SheetClose asChild>
                <FancyButton2 href="/checkout" hoverIcon="»" className="mt-6 w-full rounded-[200px]">
                  checkout
                </FancyButton2>
              </SheetClose>

              <SheetClose asChild>
                <Button variant="outline" className="h-12 rounded-[15px] border-black/15 [font-family:var(--font-quicksand)] text-[16px] w-full rounded-[200px]">
                  continue shopping →
                </Button>
              </SheetClose>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
