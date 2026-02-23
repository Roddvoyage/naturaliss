export const metadata = {
  title: "Docs | Naturaliss",
  description: "Project docs for the Naturaliss ecommerce storefront.",
};

export default function DocsPage() {
  return (
    <main className="mx-auto max-w-[1100px] px-4 py-10 md:px-10">
      <header className="mb-10">
        <h1 className="text-3xl font-semibold">Project Docs</h1>
        <p className="mt-2 text-sm opacity-80">
          This page mirrors the README content, formatted for in-app viewing.
        </p>
      </header>

      <section className="space-y-10">
        <div>
          <h2 className="text-xl font-semibold">Overview</h2>
          <p className="mt-3 leading-relaxed opacity-90">
            Naturaliss is a modern ecommerce storefront built with Next.js App Router,
            React, and TypeScript. It focuses on clean UI, component-driven architecture,
            and a polished cart/checkout UX for a supplements brand concept.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold">Tech Stack</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 opacity-90">
            <li>Next.js (App Router) + React</li>
            <li>TypeScript</li>
            <li>Tailwind CSS + CSS Modules</li>
            <li>Heroicons + Lucide</li>
            <li>Client-side cart state (context)</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold">Pages & Routes</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 opacity-90">
            <li><code>/</code> — Home</li>
            <li><code>/store</code> — Store listing</li>
            <li><code>/store/[slug]</code> — Product details (update if yours differs)</li>
            <li><code>/checkout</code> — Checkout</li>
            <li><code>/login</code> / <code>/signup</code> — Auth UI</li>
            <li><code>/legal/*</code> — Legal pages</li>
            <li><code>/contact</code> — Contact</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold">Roadmap</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 opacity-90">
            <li>Data layer abstraction for product access</li>
            <li>Loading / empty / error states</li>
            <li>Cart polish + unit tests (Vitest)</li>
            <li>Minimal GA4 ecommerce events</li>
            <li>Performance pass + Lighthouse notes</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold">Author</h2>
          <p className="mt-3 opacity-90">
            João Rodrigues <br />
            Portfolio: roddvoyage.github.io/myportfolio <br />
            LinkedIn: (add your LinkedIn URL)
          </p>
        </div>
      </section>
    </main>
  );
}
