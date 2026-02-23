"use client";

import * as React from "react";
import styles from "./FancyButton3.module.css";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
  hoverIcon?: React.ReactNode;
  ariaLabel?: string;
};

const DefaultSearchIcon = (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16.5 16.5 21 21"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function FancyButton3({
  children,
  hoverIcon,
  className = "",
  ariaLabel,
  type = "button",
  ...rest
}: Props) {
  return (
    <button
      type={type}
      aria-label={ariaLabel}
      className={`${styles.fancyButton} ${className}`}
      {...rest}
    >
      <span className={styles.inner}>
        <span className={styles.label}>{children}</span>

        <span className={styles.icon} aria-hidden="true">
          {hoverIcon ?? DefaultSearchIcon}
        </span>
      </span>
    </button>
  );
}
