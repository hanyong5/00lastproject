"use client";

import { theme } from "@/theme/tokens";
import { HTMLAttributes, ReactNode } from "react";

const { colors, radii } = theme;

export type AlertVariant = "info" | "success" | "warning" | "danger";

interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  title?: string;
  children: ReactNode;
}

const variantStyles: Record<AlertVariant, React.CSSProperties> = {
  info: {
    backgroundColor: "rgba(0, 176, 244, 0.15)",
    borderColor: colors.semantic.info,
    color: colors.text.default,
  },
  success: {
    backgroundColor: "rgba(67, 181, 129, 0.15)",
    borderColor: colors.semantic.mintGreen,
    color: colors.text.default,
  },
  warning: {
    backgroundColor: "rgba(254, 231, 92, 0.15)",
    borderColor: colors.semantic.warning,
    color: colors.neutral.notQuiteBlack,
  },
  danger: {
    backgroundColor: "rgba(237, 66, 69, 0.15)",
    borderColor: colors.semantic.danger,
    color: colors.text.default,
  },
};

export function Alert({ variant = "info", title, children, style, ...props }: AlertProps) {
  return (
    <div
      style={{
        padding: theme.spacing[16],
        borderRadius: radii.sm,
        border: "1px solid",
        ...variantStyles[variant],
        ...style,
      }}
      {...props}
    >
      {title && (
        <div style={{ fontWeight: theme.typography.weights.semibold, marginBottom: theme.spacing[4] }}>{title}</div>
      )}
      <div style={{ fontSize: theme.typography.sizes.small.size }}>{children}</div>
    </div>
  );
}
