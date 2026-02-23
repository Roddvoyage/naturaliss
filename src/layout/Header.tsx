"use client";

import { useEffect, useState } from "react";
import styles from "./Header.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

import CartSheet from "../../components/ui/cart/CartSheet";
import FancyButton from "../../src/components/FancyButton";
import FancyButton3 from "../../src/components/FancyButton3";
import { UserIcon } from "lucide-react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

/**
 * Anchor links for homepage sections:
 * - categories -> /#categories
 * - blog -> /#blog
 *
 * Keep other routes as normal pages.
 */
const navLinks = [
  { label: "categories", href: "/#categories" },
  { label: "products", href: "/#products" },
  { label: "blog", href: "/#blog" },
  { label: "reviews", href: "/#reviews" },
];

export default function Header() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false); // controls "open" styles
  const [menuVisible, setMenuVisible] = useState(false); // keeps mounted during close animation
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  function openMenu() {
    setMenuVisible(true);
    // next frame so CSS transitions apply
    requestAnimationFrame(() => setMenuOpen(true));
  }

  function closeMenu() {
    setMenuOpen(false);
    // wait for transition to finish before unmounting
    window.setTimeout(() => setMenuVisible(false), 200);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeMenu();
    }

    if (menuVisible) {
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }
  }, [menuVisible]);

  // Ensures hash links work nicely whether you're already on "/" or not.
  function resolveHref(href: string) {
    if (!href.startsWith("/#")) return href;
    // from any route, go to the homepage hash
    // (Link handles it fine; this just makes intent clear)
    return pathname === "/" ? href : href;
  }

  return (
    <>
      <header className={`${styles.header} ${styles.sectionWidth}`}>
        <div className={styles.headerUpperHalf}>
          <Link href="/" className={styles.logoLink}>
            <img src="/images/logo/logo-1.png" alt="Naturaliss logo" className={styles.logo} />
          </Link>

          {/* Search stays on desktop/tablet for now */}
          <div className={styles.search}>
            <input aria-label="Search" />
            <FancyButton3
              type="submit"
              className="bg-[#14171A] text-white px-5 py-3 rounded-md border border-white/10 text-sm hover:bg-gray-800 transition-colors"
            >
              search
            </FancyButton3>
          </div>

          <div className={styles.shoppingCartLogin}>
            {/* ✅ Hydration fix: render CartSheet only after mount */}
            {mounted ? <CartSheet /> : <div aria-hidden="true" />}

            {/* Desktop login only (hidden on mobile) */}
            <div className={styles.desktopOnly}>
              <FancyButton
                hoverIcon={<UserIcon className="h-3 w-3" />}
                className="[font-family:var(--font-quicksand)] inline-flex h-[32px] w-full items-center justify-center rounded-[200px] !p-0 !px-[16px] !pr-0 !my-[0px] text-base font-regular focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto"
              >
                <Link href="/store">login</Link>
              </FancyButton>
            </div>

            {/* Burger button (mobile only) */}
            <button
              type="button"
              className={styles.burgerButton}
              onClick={openMenu}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Bars3Icon className={styles.burgerIcon} />
            </button>
          </div>
        </div>

        {/* Desktop nav (hidden on mobile) */}
        <div className={styles.headerLowerHalf}>
          {navLinks.map((l) => (
            <Link key={l.label} className={styles.navLink} href={resolveHref(l.href)}>
              {l.label}
            </Link>
          ))}
        </div>
      </header>

      {/* Mobile menu overlay + panel (animated) */}
      {menuVisible && (
        <div
          className={`${styles.mobileMenuOverlay} ${menuOpen ? styles.menuOpen : ""}`}
          onClick={closeMenu}
          role="presentation"
        >
          <div
            id="mobile-menu"
            className={`${styles.mobileMenuPanel} ${menuOpen ? styles.menuOpen : ""}`}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <div className={styles.mobileMenuHeader}>
              <span className={styles.mobileMenuTitle}>Menu</span>
              <button type="button" className={styles.closeButton} onClick={closeMenu} aria-label="Close menu">
                <XMarkIcon className={styles.closeIcon} />
              </button>
            </div>

            <nav className={styles.mobileMenuNav}>
              {navLinks.map((l) => (
                <Link
                  key={l.label}
                  href={resolveHref(l.href)}
                  className={styles.mobileMenuLink}
                  onClick={closeMenu}
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className={styles.mobileMenuCta}>
              <FancyButton
                hoverIcon={<UserIcon className="h-4 w-4" />}
                className="[font-family:var(--font-quicksand)] inline-flex h-[40px] w-full items-center justify-center rounded-[200px] !p-0 !px-[16px]"
              >
                <Link href="/store" onClick={closeMenu}>
                  login
                </Link>
              </FancyButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
