"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";

import type { Product, ProductCategory } from "../../src/lib/types";
import { getAllProducts } from "../../src/lib/products/service";
import { useCart } from "../../src/lib/cart/cart-context";
import { trackAddToCart } from "../../src/lib/analytics/ecommerce";

const PAGE_SIZE = 6;

const LOADING_DELAY_MS = 250;

function safeNumber(n: unknown, fallback = 0) {
  return typeof n === "number" && Number.isFinite(n) ? n : fallback;
}

function formatMoneyEUR(amount: number) {
  const formatted = amount.toFixed(2).replace(".", ",");
  return `${formatted}€`;
}

function getProductImageSrc(p: Product) {
  return p.cardImage?.src || p.images?.[0]?.src || "/vivapulse.png";
}

function getProductImageAlt(p: Product) {
  return p.cardImage?.alt || p.images?.[0]?.alt || p.name || "Product";
}

function categoryLabel(category?: ProductCategory) {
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
      return "All products";
  }
}

function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-3xl border bg-white shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]">
      <div className="flex aspect-[16/10] w-full items-center justify-center bg-white">
        <div className="h-full w-full animate-pulse bg-black/[0.04]" />
      </div>

      <div className="p-6">
        <div className="h-5 w-2/3 animate-pulse rounded bg-black/[0.06]" />
        <div className="mt-2 h-4 w-1/2 animate-pulse rounded bg-black/[0.06]" />

        <div className="mt-6 flex items-center justify-between">
          <div className="h-5 w-20 animate-pulse rounded bg-black/[0.06]" />
          <div className="h-11 w-11 animate-pulse rounded-full bg-black/[0.06]" />
        </div>
      </div>
    </div>
  );
}

export default function ProductGrid({ category }: { category?: ProductCategory }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addItem } = useCart();

  const shouldPaginate = !category;

  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const products: Product[] = useMemo(() => {
    try {
      setErrorMsg(null);
      return getAllProducts() ?? [];
    } catch (err) {
      setErrorMsg("We couldn’t load products right now. Please try again.");
      return [];
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => setIsLoading(false), LOADING_DELAY_MS);
    return () => window.clearTimeout(t);
  }, []);

  const pageParamRaw = searchParams.get("page");
  const pageFromUrl = pageParamRaw ? Number(pageParamRaw) : 1;
  const initialPage = Number.isFinite(pageFromUrl) && pageFromUrl >= 1 ? Math.floor(pageFromUrl) : 1;

  const [page, setPage] = useState(initialPage);

  const filtered: Product[] = useMemo(() => {
    if (!category) return products;
    return products.filter((p) => p.category === category);
  }, [products, category]);

  const totalPages = useMemo(() => {
    if (!shouldPaginate) return 1;
    return Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  }, [filtered.length, shouldPaginate]);

  const safePage = Math.min(page, totalPages);

  const visible: Product[] = useMemo(() => {
    if (!shouldPaginate) return filtered;
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage, shouldPaginate]);

  useEffect(() => {
    setPage(1);

    if (category) {
      const params = new URLSearchParams(searchParams.toString());
      params.delete("page");
      router.replace(`/store?${params.toString()}`.replace(/\?$/, ""), { scroll: false });
    }

    setIsLoading(true);
    const t = window.setTimeout(() => setIsLoading(false), LOADING_DELAY_MS);
    return () => window.clearTimeout(t);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  useEffect(() => {
    if (!shouldPaginate) return;
    if (initialPage !== page) setPage(initialPage);

    setIsLoading(true);
    const t = window.setTimeout(() => setIsLoading(false), LOADING_DELAY_MS);
    return () => window.clearTimeout(t);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageParamRaw, shouldPaginate]);

  function goToPage(next: number) {
    const clamped = Math.max(1, Math.min(totalPages, next));
    setPage(clamped);

    if (shouldPaginate) {
      const params = new URLSearchParams(searchParams.toString());
      params.delete("category");

      if (clamped === 1) params.delete("page");
      else params.set("page", String(clamped));

      const qs = params.toString();
      router.push(qs ? `/store?${qs}` : "/store", { scroll: false });
    }
  }

  if (errorMsg) {
    return (
      <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]">
        <h3 className="[font-family:var(--font-jost)] text-xl font-semibold text-black">Something went wrong</h3>
        <p className="[font-family:var(--font-quicksand)] mt-2 text-sm text-black/60">{errorMsg}</p>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-black/[0.03]"
          >
            Reload page
          </button>

          <Link
            href="/store"
            className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-black/[0.03]"
          >
            Go to store
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3" aria-label="Loading products">
          {Array.from({ length: shouldPaginate ? PAGE_SIZE : Math.min(filtered.length || 6, 6) }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (filtered.length === 0) {
    return (
      <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]">
        <h3 className="[font-family:var(--font-jost)] text-xl font-semibold text-black">No products found</h3>

        <p className="[font-family:var(--font-quicksand)] mt-2 text-sm text-black/60">
          {category ? `We don’t have products in “${categoryLabel(category)}” right now.` : "We don’t have products available right now."}
        </p>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Link
            href="/store"
            className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-black/[0.03]"
          >
            View all products
          </Link>

          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-black/[0.03]"
          >
            Back to homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((p) => {
          const price = safeNumber(p.price?.amount, 0);
          const imgSrc = getProductImageSrc(p);
          const imgAlt = getProductImageAlt(p);

          return (
            <div
              key={p.id}
              className="overflow-hidden rounded-3xl border bg-white shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]"
            >
              <Link href={`/store/${p.slug}`} className="block bg-white">
                <div className="flex aspect-[16/10] w-full items-center justify-center bg-white">
                  <img src={imgSrc} alt={imgAlt} className="h-full w-full object-contain p-10" />
                </div>
              </Link>

              <div className="p-6">
                <Link href={`/store/${p.slug}`}>
                  <h3 className="[font-family:var(--font-jost)] text-xl font-semibold text-gray-900">{p.name}</h3>
                </Link>

                {"tagline" in p && (p as any).tagline ? (
                  <p className="[font-family:var(--font-quicksand)] mt-1 text-sm text-gray-500">
                    {(p as any).tagline}
                  </p>
                ) : null}

                <div className="mt-6 flex items-center justify-between">
                  <p className="[font-family:var(--font-quicksand)] text-base font-semibold text-[#0F6D40]">
                    {formatMoneyEUR(price)}
                  </p>

<button
  type="button"
  onClick={() => {
    trackAddToCart(p, 1); // ✅ FIXED
    addItem(p, 1, p.cardImage ?? p.images?.[0]);
  }}
  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0F6D40] bg-white text-[#0F6D40] transition cursor-pointer hover:brightness-95 hover:bg-[#FFEE8C] hover:border-[#FFEE8C]"
  aria-label={`Add ${p.name} to cart`}
  title="Add to cart"
>
  <ShoppingCartIcon className="h-5 w-5" />
</button>

                </div>
              </div>
            </div>
          );
        })}
      </div>

      {shouldPaginate && totalPages > 1 ? (
        <div className="mt-10 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => goToPage(safePage - 1)}
            disabled={safePage === 1}
            className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 disabled:opacity-40"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => {
            const active = n === safePage;
            return (
              <button
                key={n}
                type="button"
                onClick={() => goToPage(n)}
                className={[
                  "h-10 w-10 rounded-full border text-sm",
                  active ? "border-[#0F6D40] bg-[#0F6D40] text-white" : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50",
                ].join(" ")}
                aria-current={active ? "page" : undefined}
                aria-label={`Go to page ${n}`}
              >
                {n}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => goToPage(safePage + 1)}
            disabled={safePage === totalPages}
            className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      ) : null}
    </div>
  );
}
