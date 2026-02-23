"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import styles from "./categorias.module.css";
import type { ProductCategory } from "../lib/types";
import FancyButton from "../../src/components/FancyButton";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";

const CARD = 200;
const GAP = 16;

function IconChevronLeft() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.arrowIcon} focusable="false">
      <path
        d="M15 6l-6 6 6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconChevronRight() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.arrowIcon} focusable="false">
      <path
        d="M9 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Categories() {
  const total = 6;

  const [visibleCount, setVisibleCount] = useState(6);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    function onResize() {
      const root = getComputedStyle(document.documentElement);

      const containerMax = parseFloat(root.getPropertyValue("--container-max")) || Infinity;
      const padDesktop = parseFloat(root.getPropertyValue("--container-pad-desktop")) || 80;
      const padMobile = parseFloat(root.getPropertyValue("--container-pad-mobile")) || 16;

      const w = window.innerWidth;
      const pad = w <= 700 ? padMobile : padDesktop;

      const containerWidth = Math.min(w - pad * 2, containerMax);

      const fit = Math.floor((containerWidth + GAP) / (CARD + GAP));
      const clamped = Math.max(1, Math.min(total, fit));

      if (clamped >= 6) setVisibleCount(6);
      else if (clamped >= 4) setVisibleCount(clamped);
      else setVisibleCount(6);
    }

    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const maxIndex = useMemo(() => Math.max(0, total - visibleCount), [total, visibleCount]);

  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  function prev() {
    setIndex((i) => Math.max(0, i - 1));
  }

  function next() {
    setIndex((i) => Math.min(maxIndex, i + 1));
  }

  const showArrows = total > visibleCount;
  const step = CARD + GAP;
  const translateX = -(index * step);

  const categoryCards: Array<{
    key: ProductCategory;
    label: string;
    cardClass: string;
    imgSrc: string;
    imgAlt: string;
    ariaLabel: string;
  }> = [
    {
      key: "bone-health",
      label: "bone health",
      cardClass: `${styles.categoriesCard} ${styles.ossosEArticulacoes}`,
      imgSrc: "/images/categories/bone-health.png",
      imgAlt: "Woman holding her knee, representing bone and joint support",
      ariaLabel: "Open Bone Health category",
    },
    {
      key: "immune",
      label: "immune",
      cardClass: `${styles.categoriesCard} ${styles.imunidade}`,
      imgSrc: "/images/categories/imune.png",
      imgAlt: "Man sneezing into a tissue, representing immune support",
      ariaLabel: "Open Immune category",
    },
    {
      key: "sexual-wellness",
      label: "sexual wellness",
      cardClass: `${styles.categoriesCard} ${styles.saudeSexual}`,
      imgSrc: "/images/categories/sexual-wellness.png",
      imgAlt: "Smiling couple hugging, representing sexual wellness",
      ariaLabel: "Open Sexual Wellness category",
    },
    {
      key: "sleep-brain",
      label: "sleep brain",
      cardClass: `${styles.categoriesCard} ${styles.sonoECerebro}`,
      imgSrc: "/images/categories/sleep-brain.png",
      imgAlt: "Woman resting with a pillow and sleep mask, representing sleep support",
      ariaLabel: "Open Sleep & Brain category",
    },
    {
      key: "blood-sugar",
      label: "blood sugar",
      cardClass: `${styles.categoriesCard} ${styles.prevencaoDiabetes}`,
      imgSrc: "/images/categories/blood-sugar.png",
      imgAlt: "Woman holding a glucose meter, representing blood sugar support",
      ariaLabel: "Open Blood Sugar category",
    },
    {
      key: "digestive",
      label: "digestive",
      cardClass: `${styles.categoriesCard} ${styles.alivioDeDesconforto}`,
      imgSrc: "/images/categories/digestive.png",
      imgAlt: "Man holding his stomach, representing digestive support",
      ariaLabel: "Open Digestive category",
    },
  ];

  return (
    <section className={`section-y ${styles.sectionWidth}`} aria-label="Product categories">
      <div className={styles.titleButton}>
        <h1>Categories</h1>

        <FancyButton
          hoverIcon={<ShoppingCartIcon className="h-3 w-3" />}
          className="[font-family:var(--font-quicksand)] inline-flex h-[32px] w-full items-center justify-center rounded-[200px] !p-0 !px-[16px] !pr-0 !my-[0px] text-base font-regular focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto"
        >
          <Link href="/store" aria-label="Go to store">
            see store
          </Link>
        </FancyButton>
      </div>

      <div className={styles.carouselWrap}>
        {showArrows && (
          <button
            type="button"
            className={styles.arrow}
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous categories"
          >
            <IconChevronLeft />
          </button>
        )}

        <div
          className={styles.viewport}
          style={{
            width:
              visibleCount >= 4
                ? `calc(${visibleCount} * ${CARD}px + ${visibleCount - 1} * ${GAP}px)`
                : undefined,
          }}
          aria-label="Categories carousel"
        >
          <div className={styles.track} style={{ transform: `translateX(${translateX}px)` }}>
            {categoryCards.map((c) => (
              <Link
                key={c.key}
                href={`/store?category=${c.key}`}
                className={styles.item}
                aria-label={c.ariaLabel}
              >
                <div className={c.cardClass}>
                  <img src={c.imgSrc} alt={c.imgAlt} loading="lazy" decoding="async" />
                </div>
                <p>{c.label}</p>
              </Link>
            ))}
          </div>
        </div>

        {showArrows && (
          <button
            type="button"
            className={styles.arrow}
            onClick={next}
            disabled={index === maxIndex}
            aria-label="Next categories"
          >
            <IconChevronRight />
          </button>
        )}
      </div>
    </section>
  );
}
