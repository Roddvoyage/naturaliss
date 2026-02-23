"use client";

import Link from "next/link";
import styles from "./featuredProducts.module.css";

import { getAllProducts } from "../lib/products/service";
import type { Product, ProductCategory } from "../lib/types";
import { useCart } from "../lib/cart/cart-context";
import FancyButton from "../../src/components/FancyButton";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";

function formatMoneyEUR(amount: number) {
  const hasDecimals = amount % 1 !== 0;
  const formatted = hasDecimals ? amount.toFixed(2).replace(".", ",") : amount.toString();
  return `${formatted}€`;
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

export default function FeaturedProducts() {
  const { addItem } = useCart();

  const allProducts = getAllProducts();

  const topProducts: Product[] = [...allProducts]
    .sort((a, b) => (b.salesCount ?? 0) - (a.salesCount ?? 0))
    .slice(0, 5);

  const cardClasses = [
    styles.productCard1,
    styles.productCard2,
    styles.productCard3,
    styles.productCard4,
    styles.productCard5,
  ];

  return (
    <section className={`section-y ${styles.sectionWidth} ${styles.productsSection}`} aria-label="Featured products">
      <div>
        <div className={styles.productsAndFeatures}>
          <div className={styles.titleButton}>
            <h1>Products</h1>

            <FancyButton
              hoverIcon={<ShoppingCartIcon className="h-3 w-3" />}
              className="[font-family:var(--font-quicksand)] inline-flex h-[32px] w-full items-center justify-center rounded-[200px] !p-0 !px-[16px] !pr-0 !my-[0px] text-base font-regular focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto"
            >
              <Link href="/store" aria-label="Go to store">
                see store
              </Link>
            </FancyButton>
          </div>

          <div className={styles.products}>
            {topProducts.map((product, idx) => {
              const imgSrc = product.cardImage?.src ?? product.images?.[0]?.src ?? "/vivapulse.png";
              const imgAlt = product.cardImage?.alt ?? product.images?.[0]?.alt ?? product.name;

              return (
                <div key={product.id} className={`${cardClasses[idx] ?? ""} ${styles.productCard}`}>
                  <div className={styles.productImage}>
                    <Link href={`/store/${product.slug}`} aria-label={`View ${product.name}`}>
                      <img src={imgSrc} alt={imgAlt} loading="lazy" decoding="async" />
                    </Link>
                  </div>

                  <div className={styles.productCardBottomHalf}>
                    <div>
                      <h1>{product.name}</h1>
                      <p>{categoryLabel(product.category)}</p>
                    </div>

                    <div className={styles.price}>
                      <h2>{formatMoneyEUR(product.price.amount)}</h2>

                      <button
                        className={styles.addToCart}
                        type="button"
                        aria-label={`Add ${product.name} to cart`}
                        onClick={() => addItem(product, 1)}
                      >
                        <ShoppingCartIcon className="h-5 w-5 text-[#0F6D40]" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.features} aria-label="Store highlights">
            <div className={styles.featuresCard}>
              <img
                src="/images/icons/delivery-truck (4).png"
                alt="Delivery truck icon"
                loading="lazy"
                decoding="async"
              />
              <h1>Free shipping</h1>
              <p>Mainland Portugal & islands</p>
            </div>

            <div className={styles.featuresCard}>
              <img
                src="/images/icons/reforestation.png"
                alt="Hand holding a plant icon"
                loading="lazy"
                decoding="async"
              />
              <h1>Guarantee</h1>
              <p>100% natural products</p>
            </div>

            <div className={styles.featuresCard}>
              <img
                src="/images/icons/credit-card.png"
                alt="Credit card icon"
                loading="lazy"
                decoding="async"
              />
              <h1>Secure checkout</h1>
              <p>PayPal, MB & MB Way</p>
            </div>

            <div className={styles.featuresCard}>
              <img
                src="/images/icons/customer-service (1).png"
                alt="Customer support icon"
                loading="lazy"
                decoding="async"
              />
              <h1>Customer support</h1>
              <p>
                <Link href="/contact" aria-label="Go to contact page">
                  Contact us
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
