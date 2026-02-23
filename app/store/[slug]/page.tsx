"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { StarIcon } from "@heroicons/react/20/solid";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";

import FancyButton2 from "../../../src/components/FancyButton2";
import { getAllProducts, getProductBySlug } from "../../../src/lib/products/service";
import type { ProductCategory, Product } from "../../../src/lib/types";
import { useCart } from "../../../src/lib/cart/cart-context";

import { trackAddToCart, trackViewItem } from "../../../src/lib/analytics/ecommerce";

function classNames(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function formatMoney(value: number, currencySymbol: string) {
  const hasDecimals = value % 1 !== 0;
  const formatted = hasDecimals ? value.toFixed(2).replace(".", ",") : value.toString();
  return `${formatted}${currencySymbol}`;
}

function categoryLabel(category: ProductCategory) {
  switch (category) {
    case "bone-health":
      return "Bone & Joint Health";
    case "immune":
      return "Immune Support";
    case "sexual-wellness":
      return "Sexual Wellness";
    case "sleep-brain":
      return "Sleep & Brain";
    case "blood-sugar":
      return "Blood Sugar Support";
    case "digestive":
      return "Digestive Health";
    default:
      return category;
  }
}

export default function ProductPage() {
  const { addItem } = useCart();
  const params = useParams<{ slug?: string }>();
  const slug = typeof params?.slug === "string" ? params.slug : undefined;

  const product = useMemo(() => {
    if (!slug) return null;
    return getProductBySlug(slug) ?? null;
  }, [slug]);

  const [qty, setQty] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const unitPrice = product?.price?.amount ?? 0;
  const currencySymbol = product?.price?.currency === "EUR" ? "€" : product?.price?.currency ?? "€";
  const totalPrice = useMemo(() => unitPrice * qty, [unitPrice, qty]);

  // GA4: view_item once per product load
  useEffect(() => {
    if (!product) return;
    trackViewItem(product);
  }, [product]);

  function dec() {
    setQty((q) => Math.max(1, q - 1));
  }

  function inc() {
    setQty((q) => Math.min(99, q + 1));
  }

  if (!slug) {
    return (
      <div className="bg-white">
        <div className="mx-auto max-w-3xl px-4 pt-24 pb-24 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-gray-200 p-8 shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]">
            <h1 className="[font-family:var(--font-jost)] text-3xl font-semibold text-[#0F6D40]">
              Loading product…
            </h1>
            <p className="[font-family:var(--font-quicksand)] mt-3 text-sm text-gray-600">Please wait a moment.</p>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="bg-white">
        <div className="mx-auto max-w-3xl px-4 pt-24 pb-24 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-gray-200 p-8 shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]">
            <h1 className="[font-family:var(--font-jost)] text-3xl font-semibold text-[#0F6D40]">
              Product not found
            </h1>
            <p className="[font-family:var(--font-quicksand)] mt-3 text-sm text-gray-600">
              This product may have been removed or the link is incorrect.
            </p>

            <div className="mt-8 flex gap-3">
              <Link
                href="/store"
                className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50"
              >
                Back to store
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const images = product.images ?? [];
  const activeImage = images[activeImageIdx] ?? images[0];

  const breadcrumbs = [
    { id: 1, name: "Store", href: "/store" },
    { id: 2, name: "Products", href: "/store" },
  ];

  const reviews = {
    href: "#",
    average: product.rating?.average ?? 4,
    totalCount: product.rating?.count ?? 117,
  };

  const recommended: Product[] = useMemo(() => {
    return getAllProducts()
      .filter((p) => p.id !== product.id)
      .sort((a, b) => {
        const aSame = a.category === product.category ? 1 : 0;
        const bSame = b.category === product.category ? 1 : 0;
        if (bSame !== aSame) return bSame - aSame;
        return (b.salesCount ?? 0) - (a.salesCount ?? 0);
      })
      .slice(0, 4);
  }, [product.id, product.category]);

  return (
    <div className="bg-white">
      <div className="pt-6">
        <nav aria-label="Breadcrumb">
          <ol
            role="list"
            className="mx-auto flex max-w-2xl items-center space-x-2 px-4 sm:px-6 lg:max-w-7xl lg:px-8"
          >
            {breadcrumbs.map((breadcrumb) => (
              <li key={breadcrumb.id}>
                <div className="[font-family:var(--font-quicksand)] flex items-center">
                  <a href={breadcrumb.href} className="mr-2 text-sm font-medium text-gray-900">
                    {breadcrumb.name}
                  </a>
                  <svg
                    fill="currentColor"
                    width={16}
                    height={20}
                    viewBox="0 0 16 20"
                    aria-hidden="true"
                    className="h-5 w-4 text-gray-300"
                  >
                    <path d="M5.697 4.34L8.98 16.532h1.327L7.025 4.341H5.697z" />
                  </svg>
                </div>
              </li>
            ))}

            <li className="text-sm">
              <span className="[font-family:var(--font-quicksand)] text-[#0F6D40] font-medium">{product.name}</span>
            </li>
          </ol>
        </nav>

        {/* Image gallery */}
        <div className="mx-auto mt-6 max-w-2xl px-4 sm:px-6 lg:max-w-7xl lg:px-8">
          {/* MOBILE */}
          <div className="lg:hidden">
            {activeImage ? (
              <>
                <div className="overflow-hidden rounded-lg bg-gray-50">
                  <img alt={activeImage.alt} src={activeImage.src} className="w-full aspect-[4/5] object-cover" />
                </div>

                <div className="mt-4 grid grid-cols-4 gap-3">
                  {images.slice(0, 4).map((img, idx) => {
                    const isActive = idx === activeImageIdx;
                    return (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        className={classNames(
                          "group overflow-hidden rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
                          isActive ? "ring-2 ring-indigo-500 ring-offset-2" : "ring-1 ring-black/10"
                        )}
                        aria-label={`View image ${idx + 1}`}
                        aria-current={isActive ? "true" : undefined}
                      >
                        <img alt={img.alt} src={img.src} className="h-20 w-full object-cover sm:h-24" />
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="rounded-lg bg-gray-50 p-8 text-gray-500">No images for this product yet.</div>
            )}
          </div>

          {/* DESKTOP */}
          <div className="hidden lg:grid lg:grid-cols-3 lg:gap-8">
            <img
              alt={images[0]?.alt ?? product.name}
              src={images[0]?.src ?? ""}
              className="row-span-2 aspect-[3/4] size-full rounded-lg object-cover bg-gray-50"
            />
            <img
              alt={images[1]?.alt ?? product.name}
              src={images[1]?.src ?? images[0]?.src ?? ""}
              className="col-start-2 aspect-[3/2] size-full rounded-lg object-cover bg-gray-50"
            />
            <img
              alt={images[2]?.alt ?? product.name}
              src={images[2]?.src ?? images[0]?.src ?? ""}
              className="col-start-2 row-start-2 aspect-[3/2] size-full rounded-lg object-cover bg-gray-50"
            />
            <img
              alt={images[3]?.alt ?? product.name}
              src={images[3]?.src ?? images[0]?.src ?? ""}
              className="row-span-2 aspect-[3/4] size-full rounded-lg object-cover bg-gray-50"
            />
          </div>
        </div>

        {/* Product info */}
        <div className="mx-auto max-w-2xl px-4 pt-10 pb-16 sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr] lg:gap-x-8 lg:px-8 lg:pt-16 lg:pb-24">
          <div className="lg:col-span-2 lg:border-r lg:border-gray-200 lg:pr-8">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">{product.name}</h2>
          </div>

          {/* Purchase panel */}
          <div className="mt-4 lg:row-span-3 lg:mt-0">
            <h2 className="sr-only">Product information</h2>

            <div className="flex items-end justify-between">
              <div>
                <p className="[font-family:var(--font-quicksand)] text-sm text-gray-500">Price per unit</p>
                <p className="text-2xl font-semibold tracking-tight text-gray-900">{formatMoney(unitPrice, currencySymbol)}</p>
              </div>

              <div className="text-right">
                <p className="[font-family:var(--font-quicksand)] text-sm text-gray-500">Total</p>
                <p className="text-3xl tracking-tight text-gray-900">{formatMoney(totalPrice, currencySymbol)}</p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center">
                <div className="flex items-center">
                  {[0, 1, 2, 3, 4].map((rating) => (
                    <StarIcon
                      key={rating}
                      aria-hidden="true"
                      className={classNames(reviews.average > rating ? "text-gray-900" : "text-gray-200", "size-5 shrink-0")}
                    />
                  ))}
                </div>
                <a
                  href={reviews.href}
                  className="[font-family:var(--font-quicksand)] ml-3 text-sm font-medium text-[#0F6D40] hover:text-[#074628]"
                >
                  {reviews.totalCount} reviews
                </a>
              </div>
            </div>

            <form
              className="mt-10"
              onSubmit={(e) => {
                e.preventDefault();
                trackAddToCart(product, qty);
                addItem(product, qty);
              }}
            >
              <div>
                <h3 className="text-sm font-medium text-gray-900">Quantity</h3>

                <div className="mt-4 inline-flex items-center rounded-lg border border-gray-300 bg-white">
                  <button
                    type="button"
                    onClick={dec}
                    className="h-10 w-10 rounded-l-lg text-xl text-gray-700 hover:bg-gray-50 disabled:opacity-40"
                    aria-label="Decrease quantity"
                    disabled={qty === 1}
                  >
                    −
                  </button>

                  <div className="min-w-[56px] select-none text-center text-base font-medium text-gray-900">{qty}</div>

                  <button
                    type="button"
                    onClick={inc}
                    className="h-10 w-10 rounded-r-lg text-xl text-gray-700 hover:bg-gray-50"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <p className="[font-family:var(--font-quicksand)] mt-2 text-sm text-gray-500">
                  Current total: <span className="font-medium text-gray-900">{formatMoney(totalPrice, currencySymbol)}</span>
                </p>
              </div>

              <FancyButton2 hoverIcon="»" type="submit" className="mt-6 w-full rounded-[200px]">
                Add to cart
              </FancyButton2>
            </form>
          </div>

          {/* Description */}
          <div className="py-10 lg:col-span-2 lg:col-start-1 lg:border-r lg:border-gray-200 lg:pt-6 lg:pr-8 lg:pb-16">
            <div className="space-y-6">
              <p className="[font-family:var(--font-quicksand)] text-base text-gray-900">
                {product.description ?? product.shortDescription ?? "Product description goes here."}
              </p>
            </div>

            <div className="mt-10">
              <h3 className="text-sm font-medium text-gray-900">Highlights</h3>
              <div className="mt-4">
                <ul role="list" className="[font-family:var(--font-quicksand)] list-disc space-y-2 pl-4 text-sm">
                  {(product.highlights?.length
                    ? product.highlights
                    : ["Fast delivery", "Premium supplement", "Tested quality", "Customer support"]
                  ).map((highlight) => (
                    <li key={highlight} className="text-gray-400">
                      <span className="text-gray-600">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10">
              <h2 className="text-sm font-medium text-gray-900">Details</h2>
              <div className="mt-4 space-y-6">
                <p className="[font-family:var(--font-quicksand)] text-sm text-gray-600">
                  {product.details ?? "Product details go here. You can include directions, warnings, and FAQs."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* People also bought */}
        <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">People also bought</h2>

          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {recommended.map((p) => {
              const imgSrc = p.cardImage?.src ?? p.images?.[0]?.src ?? "/vivapulse.png";
              const imgAlt = p.cardImage?.alt ?? p.images?.[0]?.alt ?? p.name;

              return (
                <div
                  key={p.id}
                  className="overflow-hidden border rounded-2xl bg-white shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]"
                >
                  <Link href={`/store/${p.slug}`} className="flex h-56 w-full items-center justify-center bg-white">
                    <img src={imgSrc} alt={imgAlt} className="w-4/5 object-contain" />
                  </Link>

                  <div className="px-4 pb-4">
                    <div className="mt-2">
                      <h3 className="text-lg font-extrabold leading-5 text-gray-900">{p.name}</h3>
                      <p className="mt-2 text-base leading-4 text-black/50">{categoryLabel(p.category)}</p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-base font-semibold text-emerald-700">
                        {formatMoney(p.price.amount, p.price.currency === "EUR" ? "€" : p.price.currency)}
                      </p>

                      <button
                        type="button"
                        className="inline-flex h-12 w-12 items-center justify-center rounded-full transition border border-[#0F6D40] bg-[#ffffff] hover:bg-[#FFEE8C] hover:border-[#FFEE8C] cursor-pointer"
                        aria-label="Add to cart"
                        onClick={() => {
                          trackAddToCart(p, 1);
                          addItem(p, 1);
                        }}
                      >
                        <ShoppingCartIcon className="h-5 w-5 text-[#0F6D40]" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
