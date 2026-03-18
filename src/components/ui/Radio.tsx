"use client";

import { theme } from "@/theme/tokens";
import { InputHTMLAttributes, ReactNode } from "react";

const { colors } = theme;

interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode;
}

export function Radio({ label, id, name, ...props }: RadioProps) {
  const inputId = id ?? `radio-${Math.random().toString(36).slice(2)}`;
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
        type="radio"
        id={inputId}
        name={name}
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
