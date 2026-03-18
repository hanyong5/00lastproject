"use client";

import { theme } from "@/theme/tokens";
import { ButtonHTMLAttributes, ReactNode } from "react";

const { colors, radii, components } = theme;
const { button: btn } = components;

export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost" | "link";
export type ButtonSize = "sm" | "md";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  pill?: boolean;
  children: ReactNode;
  fullWidth?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  pill = false,
  children,
  fullWidth,
  style,
  ...props
}: ButtonProps) {
  const height = size === "sm" ? btn.heightSm : btn.heightMd;
  const baseStyle: React.CSSProperties = {
    height,
    padding: btn.padding,
    borderRadius: pill ? btn.borderRadiusPill : btn.borderRadius,
    fontSize: btn.fontSize,
    fontWeight: btn.fontWeight,
    transition: btn.transition,
    border: "none",
    cursor: props.disabled ? "not-allowed" : "pointer",
    opacity: props.disabled ? 0.5 : 1,
    width: fullWidth ? "100%" : undefined,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing[8],
  };

  const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
    primary: {
      backgroundColor: colors.button.primaryBg,
      color: colors.neutral.white,
    },
    secondary: {
      backgroundColor: colors.neutral.darkCharcoal,
      color: colors.text.default,
      border: `1px solid ${colors.border.default}`,
    },
    danger: {
      backgroundColor: colors.button.dangerBg,
      color: colors.neutral.white,
    },
    ghost: {
      backgroundColor: "transparent",
      color: colors.text.default,
    },
    link: {
      backgroundColor: "transparent",
      color: colors.text.link,
      padding: 0,
      height: "auto",
    },
  };

  return (
    <button
      style={{ ...baseStyle, ...variantStyles[variant], ...style }}
      {...props}
    >
      {children}
    </button>
  );
}
