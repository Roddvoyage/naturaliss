"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import FancyButton from "../../../src/components/FancyButton";
import { CheckCircleIcon, ArrowLeftEndOnRectangleIcon, MapPinIcon } from "@heroicons/react/24/outline";

import { loadLastOrder, clearLastOrder } from "../../../components/ui/cart/checkout-order";
import type { LastOrder } from "../../../components/ui/cart/checkout-order";

import { trackPurchase } from "../../../src/lib/analytics/ecommerce";

function formatMoney(value: number, currencySymbol: string) {
  const hasDecimals = value % 1 !== 0;
  const formatted = hasDecimals ? value.toFixed(2).replace(".", ",") : value.toString();
  return `${formatted}${currencySymbol}`;
}

function formatOrderDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

function paymentLabel(order: LastOrder) {
  const p = order.payment;
  if (p.method === "paypal") return "PayPal";
  if (p.method === "etransfer") return "eTransfer";
  const last4 = p.cardLast4 ? `•••• ${p.cardLast4}` : "Card";
  return `Card ${last4}`;
}

function wasPurchaseSent(orderNumber: string) {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(`ga_purchase_sent_${orderNumber}`) === "1";
}
function markPurchaseSent(orderNumber: string) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(`ga_purchase_sent_${orderNumber}`, "1");
}

export default function CheckoutSuccessPage() {
  const currency = "€";

  const [hydrated, setHydrated] = useState(false);
  const [order, setOrder] = useState<LastOrder | null>(null);

  useEffect(() => {
    const o = loadLastOrder();
    setOrder(o);
    setHydrated(true);
  }, []);

  // GA4 purchase once, then clear snapshot
  useEffect(() => {
    if (!order || !order.items?.length) return;

    if (!wasPurchaseSent(order.orderNumber)) {
      trackPurchase({
        transaction_id: order.orderNumber,
        value: order.totalEUR,
        tax: order.taxesEUR,
        shipping: order.delivery.price,
        currency: "EUR",
        items: order.items.map((it) => ({
          item_id: String(it.productId),
          item_name: it.name,
          price: it.unitPrice,
          quantity: it.qty,
          currency: "EUR",
        })),
      });

      markPurchaseSent(order.orderNumber);
    }

    clearLastOrder();
  }, [order]);

  if (!hydrated) return null;

  if (!order || !order.items || order.items.length === 0) {
    return (
      <div className="bg-white">
        <main className="mx-auto max-w-3xl px-4 pt-10 pb-16 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-gray-200 p-6 shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]">
            <h1 className="[font-family:var(--font-quicksand)] text-2xl font-semibold text-[#0F6D40]">
              No recent order found
            </h1>
            <p className="mt-2 text-sm text-gray-600">Go back to the store and place a test order.</p>

            <div className="mt-6">
              <Link href="/store" className="underline">
                Back to store
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const shipping = order.delivery.price;
  const subtotal = order.subtotalEUR;
  const taxes = order.taxesEUR;
  const total = order.totalEUR;

  const customerLine1 = `${order.customer.firstName} ${order.customer.lastName}`;
  const customerLine2 = order.customer.company ? order.customer.company : null;

  const addressLine1 = order.customer.address;
  const addressLine2 = [order.customer.apartment, order.customer.city, order.customer.region, order.customer.postal]
    .filter(Boolean)
    .join(", ");
  const addressLine3 = order.customer.country;

  return (
    <div className="bg-white">
      <main className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* LEFT */}
          <section className="rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]">
            <div className="flex items-start gap-4">
              <div className="mt-1">
                <CheckCircleIcon className="h-7 w-7 text-emerald-600" aria-hidden="true" />
              </div>

              <div className="min-w-0 w-full">
                <h1 className="[font-family:var(--font-quicksand)] text-2xl font-semibold text-[#0F6D40]">
                  Thank you!
                </h1>
                <p className="[font-family:var(--font-quicksand)] mt-2 text-sm text-gray-600">
                  Your order has been confirmed. We&apos;ll send you a confirmation email with the details.
                </p>

                {/* Order meta */}
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                    <p className="[font-family:var(--font-quicksand)] text-sm text-gray-600">Order number</p>
                    <p className="[font-family:var(--font-quicksand)] mt-1 text-base font-semibold text-gray-900">
                      {order.orderNumber}
                    </p>
                  </div>

                  <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                    <p className="[font-family:var(--font-quicksand)] text-sm text-gray-600">Placed on</p>
                    <p className="[font-family:var(--font-quicksand)] mt-1 text-base font-semibold text-gray-900">
                      {formatOrderDate(order.createdAt)}
                    </p>
                  </div>
                </div>

                {/* Customer + shipping */}
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-gray-200 px-4 py-4">
                    <p className="[font-family:var(--font-quicksand)] text-sm font-semibold text-gray-900">Contact</p>
                    <p className="mt-2 text-sm text-gray-700">{customerLine1}</p>
                    {customerLine2 ? <p className="text-sm text-gray-700">{customerLine2}</p> : null}
                    <p className="mt-2 text-sm text-gray-700">{order.customer.email}</p>
                    {order.customer.phone ? <p className="text-sm text-gray-700">{order.customer.phone}</p> : null}
                  </div>

                  <div className="rounded-xl border border-gray-200 px-4 py-4">
                    <p className="[font-family:var(--font-quicksand)] text-sm font-semibold text-gray-900">
                      Shipping address
                    </p>
                    <p className="mt-2 text-sm text-gray-700">{addressLine1}</p>
                    <p className="text-sm text-gray-700">{addressLine2}</p>
                    <p className="text-sm text-gray-700">{addressLine3}</p>
                  </div>
                </div>

                {/* Delivery + payment */}
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-gray-200 px-4 py-4">
                    <p className="[font-family:var(--font-quicksand)] text-sm font-semibold text-gray-900">
                      Delivery method
                    </p>
                    <p className="mt-2 text-sm text-gray-700">
                      <span className="font-medium text-gray-900">{order.delivery.name}</span>{" "}
                      <span className="text-gray-600">({order.delivery.eta})</span>
                    </p>
                    <p className="mt-1 text-sm text-gray-700">
                      Shipping:{" "}
                      <span className="font-medium text-gray-900">{formatMoney(order.delivery.price, currency)}</span>
                    </p>
                  </div>

                  <div className="rounded-xl border border-gray-200 px-4 py-4">
                    <p className="[font-family:var(--font-quicksand)] text-sm font-semibold text-gray-900">Payment</p>
                    <p className="mt-2 text-sm text-gray-700">
                      <span className="font-medium text-gray-900">{paymentLabel(order)}</span>
                    </p>
                    {order.payment.method === "card" && order.payment.nameOnCard ? (
                      <p className="mt-1 text-sm text-gray-700">{order.payment.nameOnCard}</p>
                    ) : null}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <FancyButton
                    asChild
                    className="[font-family:var(--font-quicksand)] inline-flex w-full items-center justify-center rounded-[200px] bg-[#FFEE8C] px-6 py-3 text-base font-regular text-[#074628] sm:w-auto"
                    hoverIcon={<ArrowLeftEndOnRectangleIcon className="h-5 w-5" />}
                  >
                    <Link href="/store">back to store</Link>
                  </FancyButton>

                  <FancyButton
                    asChild
                    hoverIcon={<MapPinIcon className="h-5 w-5" />}
                    className="[font-family:var(--font-quicksand)] inline-flex w-full items-center justify-center rounded-[200px] !border !border-[#0F6D40] !bg-white px-6 py-3 text-base font-regular !text-[#0F6D40] sm:w-auto"
                  >
                    <Link href="/store">track order</Link>
                  </FancyButton>
                </div>

                <p className="mt-6 text-xs text-gray-500">
                  (Portfolio) This page reads a “last order” snapshot from localStorage (then clears it).
                </p>
              </div>
            </div>
          </section>

          {/* RIGHT */}
          <aside className="lg:sticky lg:top-8 lg:self-start">
            <div className="rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]">
              <h2 className="text-xl font-semibold text-gray-900">Order summary</h2>

              <div className="mt-6 divide-y divide-gray-200">
                {order.items.map((it) => (
                  <div key={it.productId} className="flex gap-4 py-6">
                    <div className="h-20 w-20 flex-none overflow-hidden rounded-xl bg-gray-50">
                      <img
                        src={it.imageSrc ?? "/vivapulse.png"}
                        alt={it.imageAlt ?? it.name}
                        className="h-full w-full object-contain p-2"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-gray-900">{it.name}</p>
                          <p className="mt-2 text-sm text-gray-600">
                            Qty: <span className="font-medium text-gray-900">{it.qty}</span>
                          </p>
                        </div>

                        <p className="text-sm font-semibold text-gray-900">
                          {formatMoney(it.unitPrice * it.qty, currency)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <dl className="mt-6 space-y-4 border-t border-gray-200 pt-6 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-gray-600">Subtotal</dt>
                  <dd className="font-medium text-gray-900">{formatMoney(subtotal, currency)}</dd>
                </div>

                <div className="flex items-center justify-between">
                  <dt className="text-gray-600">Shipping</dt>
                  <dd className="font-medium text-gray-900">{formatMoney(shipping, currency)}</dd>
                </div>

                <div className="flex items-center justify-between">
                  <dt className="text-gray-600">Taxes</dt>
                  <dd className="font-medium text-gray-900">{formatMoney(taxes, currency)}</dd>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-between">
                    <dt className="text-base font-semibold text-gray-900">Total</dt>
                    <dd className="text-base font-semibold text-gray-900">{formatMoney(total, currency)}</dd>
                  </div>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
