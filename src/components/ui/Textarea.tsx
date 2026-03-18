"use client";

import { theme } from "@/theme/tokens";
import { TextareaHTMLAttributes, forwardRef } from "react";

const { components } = theme;
const inputTokens = components.input;

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ error, style, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        style={{
          minHeight: "80px",
          padding: theme.spacing[12],
          borderRadius: inputTokens.borderRadius,
          fontSize: inputTokens.fontSize,
          backgroundColor: inputTokens.bgDefault,
          border: `1px solid ${error ? theme.colors.semantic.danger : inputTokens.borderDefault}`,
          color: theme.colors.text.default,
          outline: "none",
          width: "100%",
          boxSizing: "border-box",
          resize: "vertical",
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
      />
    );
  }
);

Textarea.displayName = "Textarea";
