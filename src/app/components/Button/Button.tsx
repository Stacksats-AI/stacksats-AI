"use client";

import React, { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
  {
    children,
    variant = "primary",
    size = "md",
    isLoading = false,
    leftIcon,
    rightIcon,
    fullWidth = false,
    className = "",
    disabled,
    ...props
  },
  ref) =>
  {
    const getVariantClasses = () => {
      switch (variant) {
        case "primary":
          return "bg-secondary text-white hover:bg-secondary/90 focus:ring-secondary/50";
        case "secondary":
          return "bg-white/10 text-white hover:bg-white/20 focus:ring-white/50";
        case "outline":
          return "border-2 border-current bg-transparent hover:bg-current/10 focus:ring-current/50";
        case "ghost":
          return "bg-transparent hover:bg-white/10 focus:ring-white/50";
        default:
          return "bg-secondary text-white hover:bg-secondary/90 focus:ring-secondary/50";
      }
    };

    const getSizeClasses = () => {
      switch (size) {
        case "sm":
          return "px-3 py-1.5 text-sm";
        case "md":
          return "px-4 py-2 text-base";
        case "lg":
          return "px-6 py-3 text-lg";
        default:
          return "px-4 py-2 text-base";
      }
    };

    const baseClasses = [
    "btn btn-ripple touch-target",
    "inline-flex items-center justify-center",
    "rounded-lg font-medium transition-all duration-200",
    "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background-secondary",
    "disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none",
    "active:scale-95",
    getVariantClasses(),
    getSizeClasses(),
    fullWidth ? "w-full" : "",
    className].

    filter(Boolean).
    join(" ");

    return (
      <button
        ref={ref}
        className={baseClasses}
        disabled={disabled || isLoading}
        {...props}>

        {isLoading ?
        <>
            <svg
            className="mr-2 h-4 w-4 animate-spin"
            fill="none"
            viewBox="0 0 24 24">

              <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4" />

              <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />

            </svg>
            Loading...
          </> :

        <>
            {leftIcon && <span className="mr-2">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="ml-2">{rightIcon}</span>}
          </>
        }
      </button>);

  }
);

Button.displayName = "Button";

export default Button;