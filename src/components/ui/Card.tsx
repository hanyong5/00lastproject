"use client";

import { theme } from "@/theme/tokens";
import { HTMLAttributes, ReactNode } from "react";

const { colors, radii, shadows } = theme;

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "elevated" | "outlined" | "filled";
}

export function Card({ children, variant = "outlined", style, ...props }: CardProps) {
  const baseStyle: React.CSSProperties = {
    borderRadius: radii.md,
    padding: theme.spacing[16],
    backgroundColor: variant === "filled" ? colors.background.tertiary : colors.background.secondary,
    border: variant !== "filled" ? `1px solid ${colors.border.default}` : undefined,
    boxShadow: variant === "elevated" ? shadows.medium : undefined,
  };
  return (
    <div style={{ ...baseStyle, ...style }} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ children, style, ...props }: { children: ReactNode } & HTMLAttributes<HTMLDivElement>) {
  return (
    <div style={{ marginBottom: theme.spacing[12], ...style }} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ children, style, ...props }: { children: ReactNode } & HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      style={{
        fontSize: theme.typography.sizes.h2.size,
        fontWeight: theme.typography.weights.bold,
        color: colors.text.default,
        margin: 0,
        ...style,
      }}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardContent({ children, style, ...props }: { children: ReactNode } & HTMLAttributes<HTMLDivElement>) {
  return (
    <div style={{ color: colors.text.muted, fontSize: theme.typography.sizes.body.size, ...style }} {...props}>
      {children}
    </div>
  );
}
