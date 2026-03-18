"use client";

import { theme } from "@/theme/tokens";
import { HTMLAttributes, ReactNode } from "react";

const { colors, radii } = theme;

export type BadgeVariant = "default" | "primary" | "success" | "danger" | "warning" | "info";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: ReactNode;
}

const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
  default: { backgroundColor: colors.neutral.darkCharcoal, color: colors.text.muted },
  primary: { backgroundColor: colors.brand.blurple, color: colors.neutral.white },
  success: { backgroundColor: colors.semantic.mintGreen, color: colors.neutral.white },
  danger: { backgroundColor: colors.semantic.danger, color: colors.neutral.white },
  warning: { backgroundColor: colors.semantic.warning, color: colors.neutral.notQuiteBlack },
  info: { backgroundColor: colors.semantic.info, color: colors.neutral.white },
};

export function Badge({ variant = "default", children, style, ...props }: BadgeProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: `${theme.spacing[4]} ${theme.spacing[8]}`,
        borderRadius: radii.xs,
        fontSize: theme.typography.sizes.xs.size,
        fontWeight: theme.typography.weights.semibold,
        ...variantStyles[variant],
        ...style,
      }}
      {...props}
    >
      {children}
    </span>
  );
}
