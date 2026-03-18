"use client";

import { theme } from "@/theme/tokens";
import { SelectHTMLAttributes, forwardRef } from "react";

const { components } = theme;
const inputTokens = components.input;

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[];
  placeholder?: string;
  error?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ options, placeholder, error, style, ...props }, ref) => {
    return (
      <select
        ref={ref}
        style={{
          height: inputTokens.heightForm,
          padding: `0 ${theme.spacing[12]}`,
          borderRadius: inputTokens.borderRadius,
          fontSize: inputTokens.fontSize,
          backgroundColor: inputTokens.bgDefault,
          border: `1px solid ${error ? theme.colors.semantic.danger : inputTokens.borderDefault}`,
          color: theme.colors.text.default,
          outline: "none",
          width: "100%",
          cursor: "pointer",
          appearance: "none",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2399AAB5' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 12px center",
          paddingRight: theme.spacing[32],
          ...style,
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = inputTokens.borderFocus;
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = error ? theme.colors.semantic.danger : inputTokens.borderDefault;
          props.onBlur?.(e);
        }}
        {...props}
      >
        {placeholder && (
          <option value="">{placeholder}</option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    );
  }
);

Select.displayName = "Select";
