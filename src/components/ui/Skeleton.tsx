"use client";

import { theme } from "@/theme/tokens";
import { HTMLAttributes } from "react";

const { colors, radii } = theme;

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
  variant?: "text" | "circular" | "rectangular";
}

export function Skeleton({
  width,
  height,
  variant = "rectangular",
  style,
  ...props
}: SkeletonProps) {
  const w = width ?? (variant === "text" ? "100%" : "100%");
  const h = height ?? (variant === "text" ? "1em" : variant === "circular" ? w : "120px");
  return (
    <div
      style={{
        width: typeof w === "number" ? `${w}px` : w,
        height: typeof h === "number" ? `${h}px` : h,
        borderRadius: variant === "circular" ? "50%" : radii.xs,
        backgroundColor: colors.neutral.darkCharcoal,
        animation: "skeleton-pulse 1.5s ease-in-out infinite",
        ...style,
      }}
      {...props}
    />
  );
}
