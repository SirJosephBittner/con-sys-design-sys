import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import "./Button.css";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style of the button */
  variant?: "primary" | "secondary" | "danger";
  /** Size of the button */
  size?: "sm" | "md" | "lg";
  /** Shows a loading state and disables interaction */
  isLoading?: boolean;
}

/**
 * Primary interactive control for triggering actions.
 *
 * This is the reference component for the design system: when scaffolding
 * new components, follow this file's structure (typed props, forwardRef,
 * token-based CSS, a co-located stylesheet) rather than inventing a new pattern.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = "primary", size = "md", isLoading = false, disabled, className, children, ...rest },
    ref
  ) => {
    const classes = ["ds-button", `ds-button--${variant}`, `ds-button--${size}`, className]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        {...rest}
      >
        {isLoading ? "Loading…" : children}
      </button>
    );
  }
);

Button.displayName = "Button";
