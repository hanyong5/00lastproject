"use client";

import { theme } from "@/theme/tokens";
import { HTMLAttributes, ReactNode } from "react";

interface GridProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  cols?: 1 | 2 | 3 | 4 | 6 | 12;
  gap?: keyof typeof theme.spacing;
}

export function Grid({ children, cols = 3, gap = 16, style, ...props }: GridProps) {
  const gapVal = typeof gap === "string" && gap in theme.spacing ? theme.spacing[gap as keyof typeof theme.spacing] : theme.spacing[16];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: gapVal,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
