"use client";

import { theme } from "@/theme/tokens";
import { HTMLAttributes } from "react";

const { colors } = theme;

interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  orientation?: "horizontal" | "vertical";
}

export function Divider({ orientation = "horizontal", style, ...props }: DividerProps) {
  return (
    <hr
      style={{
        border: "none",
        borderTop: orientation === "horizontal" ? `1px solid ${colors.border.muted}` : undefined,
        borderLeft: orientation === "vertical" ? `1px solid ${colors.border.muted}` : undefined,
        margin: orientation === "horizontal" ? `${theme.spacing[16]} 0` : `0 ${theme.spacing[16]}`,
        width: orientation === "vertical" ? 0 : undefined,
        height: orientation === "horizontal" ? 0 : "auto",
        alignSelf: orientation === "vertical" ? "stretch" : undefined,
        ...style,
      }}
      {...props}
    />
  );
}
