import styles from "./Hero.module.css";
import FancyButton from "../../src/components/FancyButton";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export default function Hero() {
  return (
    <section>
      <div className={`section-y ${styles.heroSection}`}>
        <div className={styles.heroSectionLeft}>
          <div>
            <img src="/images/icons/price-tag (2).png" alt="" />
            <p>
              bones & joints are{" "}
              <span className={styles.yellow}>10% off</span>
            </p>
          </div>

          <h1>
            Healthy and <span className={styles.yellow}>natural</span> every single day
          </h1>

          <p>
            Food supplements with selected formulas to support your routine — with simple shopping, fast delivery and dedicated support.
          </p>

          <div className={styles.shopButton}>
              <FancyButton
                hoverIcon={<ShoppingCartIcon className="h-3 w-3" />}
                className="[font-family:var(--font-quicksand)] z-5 inline-flex h-[32px] w-full items-center justify-center rounded-[200px] !p-0 !px-[16px] !pr-0 !my-[0px] text-base font-regular focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto"
              >
                <Link href="/store">see store</Link>
              </FancyButton>
          </div>
        </div>

        <div className={styles.heroSectionRight}>
          {/* Floating pills (overlay) */}
          <div className={`${styles.floatingPill} ${styles.pillTop}`}>
            <div className={styles.ratingRow}>
              <span className={styles.ratingNumber}>4.9</span>
              <span className={styles.ratingSlash}>/5</span>

              <div className={styles.stars} aria-label="5 stars">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
            </div>
            <p className={styles.pillSub}>14.000+ reviews</p>
          </div>

          <div className={`${styles.floatingPill} ${styles.pillBottom}`}>
            <p className={styles.pillBig}>500.000+</p>
            <p className={styles.pillSub}>clientes satisfeitos</p>
          </div>

          {/* Model image */}
          <img src="/hero-section-model.png" alt="Naturaliss model" />
        </div>
      </div>
    </section>
  );
}
