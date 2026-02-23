import React from "react";
import styles from "./FancyButton.module.css";

type Props = {
  children: React.ReactNode;
  hoverIcon?: React.ReactNode;
  className?: string;
  asChild?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function FancyButton({
  children,
  hoverIcon = "»",
  className = "",
  asChild = false,
  ...props
}: Props) {
  if (asChild) {
    const child = React.Children.only(children) as React.ReactElement<any>;

    return React.cloneElement(child, {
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

  return (
    <button {...props} className={`${styles.fancyButton} ${className}`}>
      <span className={styles.inner}>
        <span>{children}</span>
        <span className={styles.icon} aria-hidden="true">
          {hoverIcon}
        </span>
      </span>
    </button>
  );
}
