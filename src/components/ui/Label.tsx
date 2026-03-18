"use client";

import { theme } from "@/theme/tokens";
import { LabelHTMLAttributes, ReactNode } from "react";

const { colors } = theme;

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
  required?: boolean;
}

export function Label({ children, required, style, ...props }: LabelProps) {
  return (
    <label
      style={{
        display: "inline-block",
        fontSize: theme.typography.sizes.small.size,
        fontWeight: theme.typography.weights.medium,
        color: colors.text.muted,
        marginBottom: theme.spacing[4],
        ...style,
      }}
      {...props}
    >
      {children}
      {required && <span style={{ color: colors.semantic.danger, marginLeft: "2px" }}>*</span>}
    </label>
  );
}
