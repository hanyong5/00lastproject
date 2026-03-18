"use client";

import { theme } from "@/theme/tokens";
import { HTMLAttributes, ReactNode } from "react";

interface StackProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  direction?: "row" | "column";
  gap?: keyof typeof theme.spacing | number;
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "between" | "around";
}

export function Stack({
  children,
  direction = "column",
  gap = 16,
  align,
  justify,
  style,
  ...props
}: StackProps) {
  const gapVal =
    typeof gap === "number"
      ? `${gap}px`
      : gap in theme.spacing
        ? theme.spacing[gap as keyof typeof theme.spacing]
        : theme.spacing[16];
  return (
    <div
      style={{
        display: "flex",
        flexDirection: direction,
        gap: gapVal,
        alignItems: align,
        justifyContent: justify,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
