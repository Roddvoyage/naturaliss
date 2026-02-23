// src/layout/footer.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import FancyButton3 from "../../src/components/FancyButton3";
import styles from "./Footer.module.css"
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";

export default function Footer() {
  return (
    <footer
      style={{ background: "linear-gradient(180deg, #0F6D40 0%, #074628 100%)" }}
      className="text-white py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-20"
    >
      <div className="w-full mx-auto grid grid-cols-1 lg:grid-cols-6 gap-8 md:gap-16">
        {/* LEFT */}
        <div className="lg:col-span-3 space-y-6">
          {/* ✅ Single Link only (no nested <a>) */}
          <Link href="/" className="block" aria-label="Naturaliss home">
            <Image
              src="/images/logo/logo-2.png"
              alt="Naturaliss logo"
              width={40}
              height={40}
              priority
            />
          </Link>

          <p className="[font-family:var(--font-quicksand)] text-sm md:text-base text-white/80">
            Join our newsletter for regular updates.
          </p>

          <form
            className={`flex flex-col sm:flex-row gap-3 sm:gap-4 ${styles.subscribe}`}
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="example@email.com"
              className="bg-[#14171A] text-white/70 border border-white/10 px-3 py-3 rounded-md w-full sm:flex-1 sm:max-w-xs placeholder:text-sm placeholder:font-light focus:outline-none focus:ring-1 focus:ring-gray-600"
            />
<FancyButton3 hoverIcon={<PaperAirplaneIcon className="h-[18px] w-[18px]" />}>
  subscribe
</FancyButton3>

          </form>
        </div>

        {/* RIGHT */}
        <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 lg:gap-28 items-start">
          {/* Products */}
          <div>
            <h3 className="[font-family:var(--font-quicksand)] font-medium text-sm mb-4 md:mb-6">
              Products
            </h3>
            <ul className="[font-family:var(--font-quicksand)] space-y-3 md:space-y-4 text-sm text-white/70">
              <li>
                <Link href="/store" className="hover:text-white">
                  Store
                </Link>
              </li>
              <li>
                <Link href="/store" className="hover:text-white">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/store" className="hover:text-white">
                  Best sellers
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="[font-family:var(--font-quicksand)] font-medium text-sm mb-4 md:mb-6">
              Resources
            </h3>
            <ul className="[font-family:var(--font-quicksand)] space-y-3 md:space-y-4 text-sm text-white/70">
              <li>
                <Link href="/faq" className="hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/legal" className="hover:text-white">
                  Legal
                </Link>
              </li>
              <li>
                <Link href="/store" className="hover:text-white">
                  Store
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="[font-family:var(--font-quicksand)] font-medium text-sm mb-4 md:mb-6">
              Company
            </h3>
            <ul className="[font-family:var(--font-quicksand)] space-y-3 md:space-y-4 text-sm text-white/70">
              <li>
                <Link href="/about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
  <Link href="/docs" className="hover:text-white">
    Docs
  </Link>
              </li>
              <li className="flex items-center gap-2">
                <Link href="/careers" className="hover:text-white">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/legal" className="hover:text-white">
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="w-full mx-auto mt-12 md:mt-16 pt-6 border-t border-white/15 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="[font-family:var(--font-quicksand)] text-white/70 text-xs sm:text-sm order-2 md:order-1">
          © {new Date().getFullYear()} Naturaliss
        </p>

        <div className="flex gap-5 md:gap-6 order-1 md:order-2">
          {/* X */}
          <a href="#" className="text-white hover:text-gray-200" aria-label="X">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
            </svg>
          </a>

          {/* GitHub */}
          <a href="#" className="text-white hover:text-gray-200" aria-label="GitHub">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a href="#" className="text-white hover:text-gray-200" aria-label="LinkedIn">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>

          {/* YouTube */}
          <a href="#" className="text-white hover:text-gray-200" aria-label="YouTube">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
              <path d="m10 15 5-3-5-3z" />
            </svg>
          </a>

          {/* Instagram */}
          <a href="#" className="text-white hover:text-gray-200" aria-label="Instagram">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
