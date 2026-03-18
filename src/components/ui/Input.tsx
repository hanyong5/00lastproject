"use client";

import { theme } from "@/theme/tokens";
import { InputHTMLAttributes, forwardRef, CSSProperties } from "react";

const { components, colors } = theme;
const inputTokens = components.input;

export type InputSize = "sm" | "md" | "form";

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: InputSize;
  error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ size = "md", error, style, ...props }, ref) => {
    const height =
      size === "sm"
        ? inputTokens.heightSm
        : size === "form"
          ? inputTokens.heightForm
          : inputTokens.heightMd;

    const baseStyle: CSSProperties = {
      height,
      padding: `0 ${theme.spacing[12]}`,
      borderRadius: inputTokens.borderRadius,
      fontSize: inputTokens.fontSize,
      backgroundColor: inputTokens.bgDefault,
      border: `1px solid ${error ? colors.semantic.danger : inputTokens.borderDefault}`,
      color: theme.colors.text.default,
      outline: "none",
      width: "100%",
      boxSizing: "border-box",
    };
    return (
      <input
        ref={ref}
        style={style ? { ...baseStyle, ...style } : baseStyle}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = inputTokens.borderFocus;
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = error ? colors.semantic.danger : inputTokens.borderDefault;
          props.onBlur?.(e);
        }}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
