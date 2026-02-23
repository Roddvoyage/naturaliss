"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { TrashIcon, CheckIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import { toast } from "sonner";

import FancyButton from "../../src/components/FancyButton";
import { useCart } from "../../src/lib/cart/cart-context";

import type { DeliveryMethod, PaymentMethod, CustomerInfo } from "../../components/ui/cart/checkout-order";
import { buildLastOrder, saveLastOrder } from "../../components/ui/cart/checkout-order";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { trackBeginCheckout } from "../../src/lib/analytics/ecommerce";

/* ---------------------------------------------
   Helpers (money + masks + validation)
--------------------------------------------- */

function formatMoney(value: number, currencySymbol: string) {
  const hasDecimals = value % 1 !== 0;
  const formatted = hasDecimals ? value.toFixed(2).replace(".", ",") : value.toString();
  return `${formatted}${currencySymbol}`;
}

function digitsOnly(s: string) {
  return s.replace(/\D/g, "");
}

function lettersOnly(s: string) {
  return s.replace(/[^\p{L}\s'-]/gu, "");
}

function formatCardNumberDisplay(digits: string) {
  const d = digitsOnly(digits).slice(0, 16);
  return d.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

function formatPostalPTDisplay(raw: string) {
  const d = digitsOnly(raw).slice(0, 7);
  if (d.length <= 4) return d;
  return `${d.slice(0, 4)}-${d.slice(4)}`;
}

function formatExpiryDisplay(raw: string) {
  const d = digitsOnly(raw).slice(0, 4);
  if (d.length <= 2) return d;
  return `${d.slice(0, 2)}/${d.slice(2)}`;
}

function parseExpiry(exp: string) {
  const m = exp.match(/^(\d{2})\/(\d{2})$/);
  if (!m) return null;
  const mm = Number(m[1]);
  const yy = Number(m[2]);
  if (!Number.isFinite(mm) || !Number.isFinite(yy)) return null;
  return { mm, yy };
}

function isExpiryValidAndNotPast(exp: string) {
  const parsed = parseExpiry(exp);
  if (!parsed) return false;

  const { mm, yy } = parsed;
  if (mm < 1 || mm > 12) return false;

  const now = new Date();
  const nowYY = now.getFullYear() % 100;
  const nowMM = now.getMonth() + 1;

  if (yy < nowYY) return false;
  if (yy === nowYY && mm < nowMM) return false;

  return true;
}

function fieldClass(hasError: boolean, isValid: boolean) {
  const base = "mt-2 w-full rounded-lg border px-4 py-3 text-sm outline-none focus:ring-2";
  if (hasError) return `${base} border-red-400 focus:border-red-500 focus:ring-red-200`;
  if (isValid) return `${base} border-emerald-400 focus:border-emerald-600 focus:ring-emerald-200`;
  return `${base} border-gray-300 focus:border-indigo-500 focus:ring-indigo-200`;
}

/* ---------------------------------------------
   Zod schema (messages with exact counts)
--------------------------------------------- */

const checkoutSchema = z
  .object({
    email: z.string().email("Please enter a valid email address."),
    firstName: z.string().min(2, "First name must be at least 2 characters.").max(40, "First name must be at most 40 characters."),
    lastName: z.string().min(2, "Last name must be at least 2 characters.").max(60, "Last name must be at most 60 characters."),
    company: z.string().max(80, "Company must be at most 80 characters.").optional().or(z.literal("")),
    address: z.string().min(5, "Address must be at least 5 characters.").max(120, "Address must be at most 120 characters."),
    apartment: z.string().max(80, "Apartment must be at most 80 characters.").optional().or(z.literal("")),
    city: z.string().min(2, "City must be at least 2 characters.").max(60, "City must be at most 60 characters."),
    country: z.string().min(2, "Country is required."),
    region: z.string().max(60, "State/Province must be at most 60 characters.").optional().or(z.literal("")),
    postal: z.string(),
    phone: z.string().min(7, "Phone must be at least 7 digits.").max(20, "Phone must be at most 20 characters."),
    paymentMethod: z.enum(["card", "paypal", "etransfer"]),
    cardNumberDigits: z.string().optional(),
    cardName: z.string().optional(),
    cardExp: z.string().optional(),
    cardCvcDigits: z.string().optional(),
  })
  .superRefine((v, ctx) => {
    if (!/^[\p{L}\s'-]+$/u.test(v.firstName)) {
      ctx.addIssue({ code: "custom", path: ["firstName"], message: "First name can only contain letters." });
    }
    if (!/^[\p{L}\s'-]+$/u.test(v.lastName)) {
      ctx.addIssue({ code: "custom", path: ["lastName"], message: "Last name can only contain letters." });
    }

    if (!/^\d{4}-\d{3}$/.test(v.postal)) {
      ctx.addIssue({ code: "custom", path: ["postal"], message: "Postal code must be in the format 1234-123." });
    }

    if (v.paymentMethod === "card") {
      const cardDigits = digitsOnly(v.cardNumberDigits ?? "");
      const cvcDigits = digitsOnly(v.cardCvcDigits ?? "");
      const exp = (v.cardExp ?? "").trim();
      const name = (v.cardName ?? "").trim();

      if (cardDigits.length !== 16) {
        ctx.addIssue({
          code: "custom",
          path: ["cardNumberDigits"],
          message: `Card number must be exactly 16 digits (you entered ${cardDigits.length}).`,
        });
      }

      if (!name) {
        ctx.addIssue({ code: "custom", path: ["cardName"], message: "Name on card is required." });
      } else if (!/^[\p{L}\s'-]+$/u.test(name)) {
        ctx.addIssue({ code: "custom", path: ["cardName"], message: "Name on card cannot contain numbers or symbols." });
      }

      if (!/^(\d{2})\/(\d{2})$/.test(exp)) {
        ctx.addIssue({ code: "custom", path: ["cardExp"], message: "Expiration date must be in the format MM/YY." });
      } else if (!isExpiryValidAndNotPast(exp)) {
        ctx.addIssue({ code: "custom", path: ["cardExp"], message: "Expiration date must be a real month and not in the past." });
      }

      if (cvcDigits.length !== 3) {
        ctx.addIssue({
          code: "custom",
          path: ["cardCvcDigits"],
          message: `CVC must be exactly 3 digits (you entered ${cvcDigits.length}).`,
        });
      }
    }
  });

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const currency = "€";

  const { items, subtotalEUR, setQty, removeItem, clear } = useCart();

  // Prevent double-submit (ref + UI state)
  const isPlacingOrderRef = useRef(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // GA4: begin_checkout once per visit when cart has items
  const beginCheckoutSentRef = useRef(false);
  useEffect(() => {
    if (beginCheckoutSentRef.current) return;
    if (!items.length) return;

    beginCheckoutSentRef.current = true;

    trackBeginCheckout(
      items.map((it) => ({
        item_id: String(it.productId),
        item_name: it.name,
        price: it.price?.amount ?? 0,
        quantity: it.qty,
        currency: it.price?.currency ?? "EUR",
      })),
      subtotalEUR,
      "EUR"
    );
  }, [items.length, subtotalEUR, items]);

  useEffect(() => {
    if (isPlacingOrderRef.current) return;
    if (items.length === 0) router.replace("/store");
  }, [items.length, router]);

  const deliveryMethods: DeliveryMethod[] = [
    { id: "standard", name: "Standard", eta: "4–10 dias úteis", price: 5 },
    { id: "express", name: "Express", eta: "2–5 dias úteis", price: 16 },
  ];

  const [delivery, setDelivery] = useState<DeliveryMethod>(deliveryMethods[0]);

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      company: "",
      address: "",
      apartment: "",
      city: "",
      country: "Portugal",
      region: "",
      postal: "",
      phone: "",
      paymentMethod: "card",
      cardNumberDigits: "",
      cardName: "",
      cardExp: "",
      cardCvcDigits: "",
    },
  });

  const {
    control,
    register,
    handleSubmit,
    watch,
    formState: { errors, touchedFields, isSubmitted },
    setValue,
  } = form;

  const paymentMethod = watch("paymentMethod");

  const taxes = useMemo(() => (subtotalEUR > 0 ? Math.round(subtotalEUR * 0.11 * 100) / 100 : 0), [subtotalEUR]);
  const total = useMemo(() => subtotalEUR + delivery.price + taxes, [subtotalEUR, delivery.price, taxes]);

  if (items.length === 0) return null;

  const showStateFor = (name: keyof CheckoutFormValues) => {
    const wasTouched = Boolean((touchedFields as any)[name]);
    const hasError = Boolean((errors as any)[name]);
    const shouldShow = isSubmitted || wasTouched;
    const isValid = shouldShow && !hasError && String((watch() as any)[name] ?? "").trim().length > 0;
    return { shouldShow, hasError: shouldShow && hasError, isValid };
  };

  function onSubmit(values: CheckoutFormValues) {
    if (items.length === 0) {
      router.replace("/store");
      return;
    }

    // Block double-click / double-enter
    if (isPlacingOrderRef.current || isPlacingOrder) return;
    isPlacingOrderRef.current = true;
    setIsPlacingOrder(true);

    try {
      const customer: CustomerInfo = {
        email: values.email.trim(),
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        phone: values.phone.trim() || undefined,
        company: (values.company ?? "").trim() || undefined,

        address: values.address.trim(),
        apartment: (values.apartment ?? "").trim() || undefined,
        city: values.city.trim(),
        region: (values.region ?? "").trim() || undefined,
        postal: values.postal.trim(),
        country: values.country.trim(),
      };

      const order = buildLastOrder({
        items,
        delivery,
        customer,

        paymentMethod: values.paymentMethod as PaymentMethod,
        cardNumberDigits: values.cardNumberDigits ?? "",
        cardName: values.cardName ?? "",

        subtotalEUR,
        taxesEUR: taxes,
        totalEUR: total,
      });

      saveLastOrder(order);

      toast.success("Order confirmed", {
        description: `${order.orderNumber} • Total ${total.toFixed(2)}€`,
      });

      clear();
      router.replace("/checkout/success");
    } catch (e) {
      isPlacingOrderRef.current = false;
      setIsPlacingOrder(false);
      toast.error("Something went wrong", { description: "Please try again." });
    }
  }

  return (
    <div className="bg-white">
      <main className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* LEFT */}
          <div className="space-y-10">
            {/* Contact */}
            <section className="rounded-[15px] border border-gray-200 p-6 shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]">
              <h2 className="text-xl font-semibold text-gray-900">Contact information</h2>

              <div className="mt-6">
                <label className="[font-family:var(--font-quicksand)] block text-sm font-medium text-gray-900">
                  Email address
                </label>

                {(() => {
                  const st = showStateFor("email");
                  return (
                    <>
                      <input
                        type="email"
                        placeholder="you@email.com"
                        {...register("email")}
                        className={fieldClass(st.hasError, st.isValid)}
                      />
                      {st.hasError && <p className="mt-2 text-sm text-red-600">{errors.email?.message}</p>}
                    </>
                  );
                })()}
              </div>
            </section>

            {/* Shipping */}
            <section className="rounded-2xl border border-gray-200 p-6 shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]">
              <h2 className="[font-family:var(--font-quicksand)] text-xl font-semibold text-gray-900">
                Shipping information
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* First name */}
                <div>
                  <label className="[font-family:var(--font-quicksand)] block text-sm font-medium text-gray-900">
                    First name
                  </label>
                  {(() => {
                    const st = showStateFor("firstName");
                    return (
                      <>
                        <input
                          {...register("firstName")}
                          onChange={(e) =>
                            setValue("firstName", lettersOnly(e.target.value), { shouldValidate: true, shouldTouch: true })
                          }
                          className={fieldClass(st.hasError, st.isValid)}
                        />
                        {st.hasError && <p className="mt-2 text-sm text-red-600">{errors.firstName?.message}</p>}
                      </>
                    );
                  })()}
                </div>

                {/* Last name */}
                <div>
                  <label className="[font-family:var(--font-quicksand)] block text-sm font-medium text-gray-900">
                    Last name
                  </label>
                  {(() => {
                    const st = showStateFor("lastName");
                    return (
                      <>
                        <input
                          {...register("lastName")}
                          onChange={(e) =>
                            setValue("lastName", lettersOnly(e.target.value), { shouldValidate: true, shouldTouch: true })
                          }
                          className={fieldClass(st.hasError, st.isValid)}
                        />
                        {st.hasError && <p className="mt-2 text-sm text-red-600">{errors.lastName?.message}</p>}
                      </>
                    );
                  })()}
                </div>

                {/* Company */}
                <div className="sm:col-span-2">
                  <label className="[font-family:var(--font-quicksand)] block text-sm font-medium text-gray-900">
                    Company
                  </label>
                  {(() => {
                    const st = showStateFor("company");
                    return (
                      <>
                        <input {...register("company")} className={fieldClass(st.hasError, st.isValid)} />
                        {st.hasError && <p className="mt-2 text-sm text-red-600">{errors.company?.message as any}</p>}
                      </>
                    );
                  })()}
                </div>

                {/* Address */}
                <div className="sm:col-span-2">
                  <label className="[font-family:var(--font-quicksand)] block text-sm font-medium text-gray-900">
                    Address
                  </label>
                  {(() => {
                    const st = showStateFor("address");
                    return (
                      <>
                        <input {...register("address")} className={fieldClass(st.hasError, st.isValid)} />
                        {st.hasError && <p className="mt-2 text-sm text-red-600">{errors.address?.message}</p>}
                      </>
                    );
                  })()}
                </div>

                {/* Apartment */}
                <div className="sm:col-span-2">
                  <label className="[font-family:var(--font-quicksand)] block text-sm font-medium text-gray-900">
                    Apartment, suite, etc.
                  </label>
                  {(() => {
                    const st = showStateFor("apartment");
                    return (
                      <>
                        <input {...register("apartment")} className={fieldClass(st.hasError, st.isValid)} />
                        {st.hasError && <p className="mt-2 text-sm text-red-600">{errors.apartment?.message as any}</p>}
                      </>
                    );
                  })()}
                </div>

                {/* City */}
                <div>
                  <label className="[font-family:var(--font-quicksand)] block text-sm font-medium text-gray-900">
                    City
                  </label>
                  {(() => {
                    const st = showStateFor("city");
                    return (
                      <>
                        <input {...register("city")} className={fieldClass(st.hasError, st.isValid)} />
                        {st.hasError && <p className="mt-2 text-sm text-red-600">{errors.city?.message}</p>}
                      </>
                    );
                  })()}
                </div>

                {/* Country */}
                <div>
                  <label className="[font-family:var(--font-quicksand)] block text-sm font-medium text-gray-900">
                    Country
                  </label>
                  {(() => {
                    const st = showStateFor("country");
                    return (
                      <>
                        <select {...register("country")} className={fieldClass(st.hasError, st.isValid) + " bg-white"}>
                          <option>Portugal</option>
                          <option>Spain</option>
                          <option>France</option>
                          <option>Germany</option>
                          <option>United States</option>
                        </select>
                        {st.hasError && <p className="mt-2 text-sm text-red-600">{errors.country?.message as any}</p>}
                      </>
                    );
                  })()}
                </div>

                {/* Region */}
                <div>
                  <label className="[font-family:var(--font-quicksand)] block text-sm font-medium text-gray-900">
                    State / Province
                  </label>
                  {(() => {
                    const st = showStateFor("region");
                    return (
                      <>
                        <input {...register("region")} className={fieldClass(st.hasError, st.isValid)} />
                        {st.hasError && <p className="mt-2 text-sm text-red-600">{errors.region?.message as any}</p>}
                      </>
                    );
                  })()}
                </div>

                {/* Postal */}
                <div>
                  <label className="[font-family:var(--font-quicksand)] block text-sm font-medium text-gray-900">
                    Postal code
                  </label>
                  <Controller
                    control={control}
                    name="postal"
                    render={({ field }) => {
                      const st = showStateFor("postal");
                      return (
                        <>
                          <input
                            value={formatPostalPTDisplay(field.value ?? "")}
                            onChange={(e) => field.onChange(formatPostalPTDisplay(e.target.value))}
                            inputMode="numeric"
                            placeholder="1234-123"
                            className={fieldClass(st.hasError, st.isValid)}
                          />
                          {st.hasError && <p className="mt-2 text-sm text-red-600">{errors.postal?.message as any}</p>}
                        </>
                      );
                    }}
                  />
                </div>

                {/* Phone */}
                <div className="sm:col-span-2">
                  <label className="[font-family:var(--font-quicksand)] block text-sm font-medium text-gray-900">
                    Phone
                  </label>
                  {(() => {
                    const st = showStateFor("phone");
                    return (
                      <>
                        <input {...register("phone")} inputMode="tel" className={fieldClass(st.hasError, st.isValid)} />
                        {st.hasError && <p className="mt-2 text-sm text-red-600">{errors.phone?.message}</p>}
                      </>
                    );
                  })()}
                </div>
              </div>
            </section>

            {/* Delivery */}
            <section className="rounded-2xl border border-gray-200 p-6 shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]">
              <h2 className="[font-family:var(--font-quicksand)] text-xl font-semibold text-gray-900">Delivery method</h2>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {deliveryMethods.map((m) => {
                  const active = delivery.id === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setDelivery(m)}
                      className={[
                        "[font-family:var(--font-quicksand)] relative rounded-xl border p-5 text-left transition",
                        active ? "border-[#0F6D40] ring-2 ring-[#0F6D40]/30" : "border-gray-300 hover:border-gray-400",
                      ].join(" ")}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-gray-900">{m.name}</p>
                          <p className="mt-1 text-sm text-gray-500">{m.eta}</p>
                          <p className="mt-4 text-sm font-medium text-gray-900">{formatMoney(m.price, currency)}</p>
                        </div>

                        <div
                          className={[
                            "mt-1 flex h-6 w-6 items-center justify-center rounded-full border",
                            active ? "border-indigo-600 bg-[#0F6D40]" : "border-gray-300 bg-white",
                          ].join(" ")}
                          aria-hidden="true"
                        >
                          {active ? <CheckIcon className="h-4 w-4 text-white" /> : null}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Payment */}
            <section className="[font-family:var(--font-quicksand)] rounded-2xl border border-gray-200 p-6 shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]">
              <h2 className="[font-family:var(--font-quicksand)] text-xl font-semibold text-gray-900">Payment</h2>

              <div className="mt-6 flex flex-wrap gap-6">
                <label className="inline-flex items-center gap-3">
                  <input type="radio" value="card" {...register("paymentMethod")} className="h-4 w-4 accent-[#0F6D40]" />
                  <span className="text-sm font-medium text-gray-900">Credit card</span>
                </label>

                <label className="inline-flex items-center gap-3">
                  <input type="radio" value="paypal" {...register("paymentMethod")} className="h-4 w-4 accent-indigo-600" />
                  <span className="text-sm font-medium text-gray-900">PayPal</span>
                </label>

                <label className="inline-flex items-center gap-3">
                  <input type="radio" value="etransfer" {...register("paymentMethod")} className="h-4 w-4 accent-indigo-600" />
                  <span className="text-sm font-medium text-gray-900">eTransfer</span>
                </label>
              </div>

              {paymentMethod === "card" ? (
                <div className="mt-6 space-y-4">
                  {/* Card number */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900">Card number</label>
                    <Controller
                      control={control}
                      name="cardNumberDigits"
                      render={({ field }) => {
                        const st = showStateFor("cardNumberDigits");
                        const digits = digitsOnly(field.value ?? "");
                        return (
                          <>
                            <input
                              value={formatCardNumberDisplay(digits)}
                              onChange={(e) => field.onChange(digitsOnly(e.target.value).slice(0, 16))}
                              inputMode="numeric"
                              placeholder="1234 5678 9012 3456"
                              className={fieldClass(st.hasError, st.isValid)}
                            />
                            {st.hasError && (
                              <p className="mt-2 text-sm text-red-600">{errors.cardNumberDigits?.message as any}</p>
                            )}
                          </>
                        );
                      }}
                    />
                  </div>

                  {/* Name on card */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900">Name on card</label>
                    <Controller
                      control={control}
                      name="cardName"
                      render={({ field }) => {
                        const st = showStateFor("cardName");
                        return (
                          <>
                            <input
                              value={field.value ?? ""}
                              onChange={(e) => field.onChange(lettersOnly(e.target.value))}
                              placeholder="John Doe"
                              className={fieldClass(st.hasError, st.isValid)}
                            />
                            {st.hasError && <p className="mt-2 text-sm text-red-600">{errors.cardName?.message as any}</p>}
                          </>
                        );
                      }}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* Exp */}
                    <div>
                      <label className="block text-sm font-medium text-gray-900">Expiration date (MM/YY)</label>
                      <Controller
                        control={control}
                        name="cardExp"
                        render={({ field }) => {
                          const st = showStateFor("cardExp");
                          return (
                            <>
                              <input
                                value={formatExpiryDisplay(field.value ?? "")}
                                onChange={(e) => field.onChange(formatExpiryDisplay(e.target.value))}
                                inputMode="numeric"
                                placeholder="MM/YY"
                                className={fieldClass(st.hasError, st.isValid)}
                              />
                              {st.hasError && <p className="mt-2 text-sm text-red-600">{errors.cardExp?.message as any}</p>}
                            </>
                          );
                        }}
                      />
                    </div>

                    {/* CVC */}
                    <div>
                      <label className="block text-sm font-medium text-gray-900">CVC</label>
                      <Controller
                        control={control}
                        name="cardCvcDigits"
                        render={({ field }) => {
                          const st = showStateFor("cardCvcDigits");
                          const digits = digitsOnly(field.value ?? "");
                          return (
                            <>
                              <input
                                value={digits}
                                onChange={(e) => field.onChange(digitsOnly(e.target.value).slice(0, 3))}
                                inputMode="numeric"
                                placeholder="123"
                                className={fieldClass(st.hasError, st.isValid)}
                              />
                              {st.hasError && (
                                <p className="mt-2 text-sm text-red-600">{errors.cardCvcDigits?.message as any}</p>
                              )}
                            </>
                          );
                        }}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-6 rounded-xl border border-dashed border-gray-300 p-4 text-sm text-gray-600">
                  UI placeholder for <span className="font-medium">{paymentMethod}</span> checkout.
                </div>
              )}
            </section>
          </div>

          {/* RIGHT */}
          <aside className="lg:sticky lg:top-8 lg:self-start">
            <div className="rounded-2xl border border-gray-200 p-6 shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]">
              <h2 className="text-xl font-semibold text-gray-900">Order summary</h2>

              <div className="mt-6 divide-y divide-gray-200">
                {items.map((it) => {
                  const imgSrc = it.image?.src ?? "/vivapulse.png";
                  const label = it.name;

                  return (
                    <div key={it.productId} className="flex gap-4 py-6">
                      <div className="h-20 w-20 flex-none overflow-hidden rounded-xl bg-gray-50">
                        <img src={imgSrc} alt={label} className="h-full w-full object-contain p-2" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="[font-family:var(--font-quicksand)] truncate text-sm font-bold text-gray-900">
                              {it.name}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(it.productId)}
                            className="rounded-lg p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-600"
                            aria-label="Remove item"
                            disabled={isPlacingOrder}
                          >
                            <TrashIcon className="h-5 w-5" />
                          </button>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                          <p className="[font-family:var(--font-quicksand)] text-sm font-medium text-gray-900">
                            {formatMoney(it.price.amount, currency)}
                          </p>

                          <select
                            value={it.qty}
                            onChange={(e) => setQty(it.productId, Number(e.target.value))}
                            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                            aria-label="Quantity"
                            disabled={isPlacingOrder}
                          >
                            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                              <option key={n} value={n}>
                                {n}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <dl className="mt-6 space-y-4 border-t border-gray-200 pt-6 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="[font-family:var(--font-quicksand)] text-gray-600">Subtotal</dt>
                  <dd className="[font-family:var(--font-quicksand)] font-medium text-gray-900">
                    {formatMoney(subtotalEUR, currency)}
                  </dd>
                </div>

                <div className="flex items-center justify-between">
                  <dt className="[font-family:var(--font-quicksand)] text-gray-600">Shipping</dt>
                  <dd className="[font-family:var(--font-quicksand)] font-medium text-gray-900">
                    {formatMoney(delivery.price, currency)}
                  </dd>
                </div>

                <div className="flex items-center justify-between">
                  <dt className="text-gray-600">Taxes</dt>
                  <dd className="font-medium text-gray-900">{formatMoney(taxes, currency)}</dd>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-between">
                    <dt className="[font-family:var(--font-quicksand)] text-base font-semibold text-gray-900">Total</dt>
                    <dd className="[font-family:var(--font-quicksand)] text-base font-semibold text-gray-900">
                      {formatMoney(total, currency)}
                    </dd>
                  </div>
                </div>
              </dl>

              <FancyButton
                hoverIcon={<CheckCircleIcon className="h-5 w-5" />}
                type="button"
                onClick={handleSubmit(onSubmit)}
                disabled={isPlacingOrder}
                className={"mt-6 w-full rounded-[200px] " + (isPlacingOrder ? "opacity-60 pointer-events-none" : "")}
              >
                {isPlacingOrder ? "Placing order…" : "Confirm order"}
              </FancyButton>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
