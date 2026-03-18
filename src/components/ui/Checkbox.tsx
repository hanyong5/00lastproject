"use client";

import { theme } from "@/theme/tokens";
import { InputHTMLAttributes, ReactNode } from "react";

const { colors, radii } = theme;

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode;
}

export function Checkbox({ label, id, style, ...props }: CheckboxProps) {
  const inputId = id ?? `checkbox-${Math.random().toString(36).slice(2)}`;
  return (
    <label
      htmlFor={inputId}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: theme.spacing[8],
        cursor: "pointer",
        color: colors.text.default,
        fontSize: theme.typography.sizes.body.size,
      }}
    >
      <input
        type="checkbox"
        id={inputId}
        style={{
          width: "18px",
          height: "18px",
          accentColor: colors.brand.blurple,
          cursor: "pointer",
        }}
        {...props}
      />
      {label != null && <span>{label}</span>}
    </label>
  );
}
