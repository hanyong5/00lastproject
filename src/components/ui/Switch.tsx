"use client";

import { theme } from "@/theme/tokens";
import { ReactNode } from "react";

const { colors, radii } = theme;

interface SwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: ReactNode;
}

export function Switch({ checked = false, onChange, disabled, label }: SwitchProps) {
  return (
    <label
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: theme.spacing[8],
        cursor: disabled ? "not-allowed" : "pointer",
        color: colors.text.default,
        fontSize: theme.typography.sizes.body.size,
        opacity: disabled ? 0.6 : 1,
      }}
    >
      <span
        role="switch"
        aria-checked={checked}
        tabIndex={0}
        onClick={() => !disabled && onChange?.(!checked)}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && !disabled) {
            e.preventDefault();
            onChange?.(!checked);
          }
        }}
        style={{
          width: "44px",
          height: "24px",
          borderRadius: radii.round,
          backgroundColor: checked ? colors.brand.blurple : colors.neutral.dimGrey,
          position: "relative",
          transition: "background-color 0.2s ease",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: "2px",
            left: checked ? "22px" : "2px",
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            backgroundColor: colors.neutral.white,
            transition: "left 0.2s ease",
            boxShadow: theme.shadows.low,
          }}
        />
      </span>
      {label != null && <span>{label}</span>}
    </label>
  );
}
