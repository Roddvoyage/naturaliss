"use client";

import React from "react";
import Link from "next/link";
import styles from "./FancyButton2.module.css";

type BaseProps = {
  children: React.ReactNode;
  hoverIcon?: React.ReactNode;
  className?: string;
  asChild?: boolean;
  href?: string;
};

type Props = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "href">;

export default function FancyButton2({
  children,
  hoverIcon = "»",
  className = "",
  asChild = false,
  href,
  ...props
}: Props) {
  if (asChild) {
    const child = React.Children.only(children) as React.ReactElement<any>;

    return React.cloneElement(child, {
      ...props,
      className: `${styles.fancyButton} ${child.props.className ?? ""} ${className}`,
      children: (
        <span className={styles.inner}>
          <span>{child.props.children}</span>
          <span className={styles.icon} aria-hidden="true">
            {hoverIcon}
          </span>
        </span>
      ),
    });
  }

  if (href) {
    return (
      <Link href={href} className={`${styles.fancyButton} ${className}`} {...props}>
        <span className={styles.inner}>
          <span>{children}</span>
          <span className={styles.icon} aria-hidden="true">
            {hoverIcon}
          </span>
        </span>
      </Link>
    );
  }

  return (
    <button {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)} className={`${styles.fancyButton} ${className}`}>
      <span className={styles.inner}>
        <span>{children}</span>
        <span className={styles.icon} aria-hidden="true">
          {hoverIcon}
        </span>
      </span>
    </button>
  );
}
