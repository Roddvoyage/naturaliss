import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

type Doc = {
  slug: string;
  label: string;
  title: string;
  content: React.ReactNode;
};

const DOCS: Doc[] = [
  {
    slug: "terms",
    label: "Terms & Conditions",
    title: "Terms & Conditions",
    content: (
      <>
        <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
          These Terms &amp; Conditions explain how you may use the Naturaliss website and purchase our products. By accessing
          the site or placing an order, you agree to these terms.
        </p>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            1) About Naturaliss
          </h2>
          <div className="mt-4 space-y-3 text-black">
            <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
              Naturaliss provides food supplements and wellness products. Information on this website is for general guidance
              and does not replace professional medical advice.
            </p>
          </div>
        </section>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            2) Ordering &amp; availability
          </h2>
          <div className="mt-4 space-y-4 text-black">
            <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
              Product availability may change. If an item becomes unavailable after purchase, we may contact you to offer an
              alternative, a partial shipment, or a refund.
            </p>
            <ul className="[font-family:var(--font-quicksand)] list-disc space-y-2 pl-5">
              <li>Please review product details before ordering.</li>
              <li>Orders are confirmed after successful payment authorization.</li>
              <li>We may cancel orders in case of fraud risk or pricing/stock errors.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            3) Use of products
          </h2>
          <div className="mt-4 space-y-4 text-black">
            <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
              Always follow the label instructions. If you are pregnant, nursing, have a medical condition, or take
              medication, consult a healthcare professional before use.
            </p>
            <div className="rounded-xl border border-black/10 bg-black/[0.02] p-5">
              <p className="[font-family:var(--font-quicksand)] text-sm text-black [line-height:1.6]">
                Note: The product pages may include wellness claims that are informational and not intended to diagnose,
                treat, cure, or prevent any disease.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            4) Pricing &amp; payments
          </h2>
          <div className="mt-4 space-y-4 text-black">
            <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
              Prices are shown in EUR and may include applicable taxes depending on your location. Payments may be processed
              by third-party providers (e.g., card, PayPal, MB Way).
            </p>
          </div>
        </section>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            5) Contact
          </h2>
          <div className="mt-4 space-y-3 text-black">
            <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
              If you have questions about these terms, contact us via the Contact page.
            </p>
          </div>
        </section>
      </>
    ),
  },

  {
    slug: "privacy",
    label: "Privacy Policy",
    title: "Privacy Policy",
    content: (
      <>
        <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
          This Privacy Policy explains how Naturaliss collects, uses, and protects your personal data when you use our website
          or place an order.
        </p>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            1) What we collect
          </h2>
          <div className="mt-4 space-y-3 text-black">
            <ul className="[font-family:var(--font-quicksand)] list-disc space-y-2 pl-5">
              <li>Contact details (name, email, phone) when you place an order or contact support</li>
              <li>Shipping/billing details to fulfill your purchase</li>
              <li>Basic usage data (pages visited, device/browser) for analytics and site improvement</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            2) How we use your data
          </h2>
          <div className="mt-4 space-y-4 text-black">
            <ul className="[font-family:var(--font-quicksand)] list-disc space-y-2 pl-5">
              <li>To process and deliver orders</li>
              <li>To provide customer support and handle returns</li>
              <li>To improve performance and user experience</li>
              <li>To send newsletters only if you opt in</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            3) Sharing data
          </h2>
          <div className="mt-4 space-y-4 text-black">
            <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
              We may share data with service providers necessary to run the store (payments, shipping, email delivery,
              analytics). We do not sell your personal data.
            </p>
          </div>
        </section>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            4) Your rights
          </h2>
          <div className="mt-4 space-y-4 text-black">
            <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
              Depending on your location, you may have rights to access, correct, delete, or restrict processing of your data.
              You can request this via our Contact page.
            </p>
          </div>
        </section>
      </>
    ),
  },

  {
    slug: "cookies",
    label: "Cookie Policy",
    title: "Cookie Policy",
    content: (
      <>
        <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
          Cookies are small files stored on your device to help websites work properly and improve your experience.
        </p>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            1) Cookies we use
          </h2>
          <div className="mt-4 space-y-4 text-black">
            <ul className="[font-family:var(--font-quicksand)] list-disc space-y-2 pl-5">
              <li>
                <span className="font-semibold">Essential</span> — required for core functionality (e.g., navigation)
              </li>
              <li>
                <span className="font-semibold">Preferences</span> — remembers settings (when applicable)
              </li>
              <li>
                <span className="font-semibold">Analytics</span> — helps us understand usage and improve the site
              </li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            2) Managing cookies
          </h2>
          <div className="mt-4 space-y-4 text-black">
            <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
              You can control cookies through your browser settings. Blocking some cookies may impact site functionality.
            </p>
          </div>
        </section>
      </>
    ),
  },

  {
    slug: "returns",
    label: "Returns Policy",
    title: "Returns Policy",
    content: (
      <>
        <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
          We want you to feel confident ordering from Naturaliss. If something isn’t right, we’ll help you resolve it.
        </p>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            1) Eligibility
          </h2>
          <div className="mt-4 space-y-4 text-black">
            <ul className="[font-family:var(--font-quicksand)] list-disc space-y-2 pl-5">
              <li>Items must be returned in original condition unless defective or damaged.</li>
              <li>For hygiene and safety, opened supplements may be non-returnable (unless required by law).</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            2) Damaged or incorrect items
          </h2>
          <div className="mt-4 space-y-4 text-black">
            <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
              If your order arrives damaged or incorrect, contact support with your order number and a photo. We’ll arrange a
              replacement or refund where appropriate.
            </p>
          </div>
        </section>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            3) How to request a return
          </h2>
          <div className="mt-4 space-y-4 text-black">
            <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
              Use the Contact page and include your order number, the items you want to return, and the reason. We’ll reply
              with next steps.
            </p>
          </div>
        </section>
      </>
    ),
  },

  {
    slug: "shipping",
    label: "Shipping Policy",
    title: "Shipping Policy",
    content: (
      <>
        <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
          Naturaliss ships to mainland Portugal and islands (and may support additional regions in the future). Delivery times
          can vary depending on destination and carrier conditions.
        </p>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            1) Processing times
          </h2>
          <div className="mt-4 space-y-4 text-black">
            <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
              Orders are typically processed within 1–2 business days. During busy periods, processing may take longer.
            </p>
          </div>
        </section>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            2) Shipping times
          </h2>
          <div className="mt-4 space-y-4 text-black">
            <ul className="[font-family:var(--font-quicksand)] list-disc space-y-2 pl-5">
              <li>Mainland Portugal: typically 1–3 business days</li>
              <li>Islands: typically 3–7 business days</li>
            </ul>
            <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
              These are estimates and may vary depending on carrier operations and local conditions.
            </p>
          </div>
        </section>

        <section>
          <h2 className="[font-family:var(--font-quicksand)] font-semibold text-[20px] text-black">
            3) Tracking
          </h2>
          <div className="mt-4 space-y-4 text-black">
            <p className="[font-family:var(--font-quicksand)] [line-height:1.6]">
              When available, you’ll receive tracking details after your order ships.
            </p>
          </div>
        </section>
      </>
    ),
  },
];

function getDoc(slug: string) {
  return DOCS.find((d) => d.slug === slug);
}

export default async function LegalDocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getDoc(slug);

  if (!doc) notFound();

  return (
    <div className="relative min-h-screen text-black">
      {/* Content wrapper */}
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-20">
        <div className="pt-14 pb-16 lg:pt-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Sidebar */}
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-24">
                <p className="[font-family:var(--font-quicksand)] mb-4 text-xs font-semibold tracking-widest text-black">
                  Documents
                </p>

                <nav aria-label="Legal navigation">
                  <ul className="space-y-3">
                    {DOCS.map((item) => {
                      const active = item.slug === doc.slug;
                      return (
                        <li key={item.slug}>
                          <Link
                            href={`/legal/${item.slug}`}
                            className={[
                              "group flex items-center gap-3 rounded-lg px-2 py-2 text-sm transition",
                              active ? "text-black" : "text-black/60 hover:text-black",
                            ].join(" ")}
                          >
                            <span
                              className={[
                                "h-6 w-[2px] rounded-full transition",
                                active ? "bg-black/90" : "bg-black/10 group-hover:bg-black/30",
                              ].join(" ")}
                            />
                            <span
                              className={
                                active
                                  ? "[font-family:var(--font-quicksand)] font-semibold"
                                  : "[font-family:var(--font-quicksand)] font-normal"
                              }
                            >
                              {item.label}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>
            </aside>

            {/* Main */}
            <main className="lg:col-span-9">
              <h1 className="[font-family:var(--font-jost)] text-[#000000] text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                {doc.title}
              </h1>

              <div className="mt-6 max-w-3xl space-y-10 text-base leading-7 text-black">
                {doc.content}
              </div>

              {/* Footer actions */}
              <div className="mt-14 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/store"
                  className="[font-family:var(--font-quicksand)] inline-flex items-center justify-center rounded-lg border border-black/10 bg-black/[0.02] px-5 py-3 text-sm font-semibold text-black hover:bg-black/[0.05]"
                >
                  Back to store
                </Link>
                <Link
                  href="/contact"
                  className="[font-family:var(--font-quicksand)] inline-flex items-center justify-center rounded-lg border border-black/10 bg-black/[0.02] px-5 py-3 text-sm font-semibold text-black hover:bg-black/[0.05]"
                >
                  Contact
                </Link>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
