# Naturaliss — Ecommerce Storefront (Next.js + TypeScript)

A modern ecommerce storefront built with **Next.js App Router**, **React**, and **TypeScript**.  
Focus: clean UI, component-driven architecture, cart flow, a polished checkout demo, plus **unit tests (Vitest)** and **GA4 ecommerce tracking**.

> Portfolio project — demo data + placeholder content where noted.

---

## Preview

- https://naturaliss-project.vercel.app/

---

## Tech Stack

- **Next.js (App Router)** + **React**
- **TypeScript**
- **Tailwind CSS** + **CSS Modules**
- **Fonts:** Jost + Quicksand (via `next/font/google` with CSS vars `--font-jost` and `--font-quicksand`)
- **Icons:** Heroicons + Lucide
- **State:** client-side cart state (context)
- **Forms:** `react-hook-form` + `zod` validation (checkout flow)
- **Tooling:** ESLint
- **Tests:** Vitest
- **Analytics:** GA4 (gtag) + route tracking + ecommerce events

---

## Features

### Homepage
- Hero section
- Categories section (responsive carousel → grid)
- Featured products
- Blog teaser cards
- Testimonials section

### Store
- Product browsing and category filtering (query params)
- Product detail pages (slug route)
- Add-to-cart actions
- Friendly “empty state” UI when a category has no products

### Cart
- Cart UI (sheet/drawer)
- Cart state + quantity updates + remove/clear
- Checkout entry point

### Checkout (Demo)
- Checkout page + success page (demo)
- Strong client-side validation UX (field masks, proper month/year checks, no digits in name fields)
- Order “snapshot” stored to localStorage for success page display (then cleared)

### Analytics (GA4)
- GA4 script injection using Next.js Script
- Route change tracker sending `config` updates (manual page views)
- Ecommerce events:
  - `view_item`
  - `add_to_cart`
  - `begin_checkout`
  - `purchase` (on success page)

> GA4 is enabled only if `NEXT_PUBLIC_GA4_MEASUREMENT_ID` is set.

### Tests (Vitest)
- Unit tests for core cart logic (add item, set qty, remove, subtotal, etc.)

---

## Pages & Routes

**Main**
- `/` — Home
- `/store` — Store listing
- `/store/[slug]` — Product details
- `/checkout` — Checkout
- `/checkout/success` — Order success

**Account (UI)**
- `/login`
- `/signup`

**Support / Content**
- `/contact`
- `/faq`

**Legal**
- `/legal/terms`
- `/legal/privacy`
- `/legal/cookies`
- `/legal/returns`
- `/legal/shipping`

---

## Getting Started

Install dependencies:

```bash
npm install


## project structure

naturaliss/
├─ app/
│  ├─ checkout/
│  │  └─ success/
│  ├─ contact/
│  ├─ faq/
│  ├─ legal/
│  │  ├─ cookies/
│  │  ├─ privacy/
│  │  ├─ returns/
│  │  ├─ shipping/
│  │  └─ terms/
│  ├─ login/
│  ├─ signup/
│  ├─ store/
│  │  └─ [slug]/
│  ├─ favicon.ico
│  ├─ globals.css
│  ├─ layout.tsx
│  └─ page.tsx
├─ components/
│  └─ ui/
│     ├─ cart/
│     │  ├─ CartSheet.tsx
│     │  └─ checkout-order.ts
│     ├─ button.tsx
│     ├─ scroll-area.tsx
│     ├─ separator.tsx
│     └─ sheet.tsx
├─ public/
│  └─ images/...
├─ src/
│  ├─ components/
│  │  ├─ Analytics.tsx
│  │  ├─ FancyButton.tsx
│  │  ├─ FancyButton2.tsx
│  │  └─ FancyButton3.tsx
│  ├─ home/...
│  ├─ layout/...
│  └─ lib/
│     ├─ analytics/
│     │  ├─ ecommerce.ts
│     │  ├─ gtag.ts
│     │  └─ route-tracker.tsx
│     ├─ cart/
│     │  ├─ cart-context.tsx
│     │  ├─ cart-logic.ts
│     │  └─ cart-logic.test.ts
│     ├─ products/...
│     └─ types.ts
├─ next.config.ts
├─ package.json
├─ tailwind.config.ts
└─ tsconfig.json

## portfolio notes

- Checkout/payment is demo-only (no real payment provider).
- Product data is local/demo data.
- GA4 events are implemented for portfolio demonstration.
