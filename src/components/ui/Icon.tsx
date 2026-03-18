"use client";

import { theme } from "@/theme/tokens";
import { HTMLAttributes, ReactNode } from "react";

const { components } = theme;
const iconSizes = components.icons;

export type IconSize = "xxs" | "xs" | "sm" | "md" | "lg";

const sizeMap = {
  xxs: iconSizes.sizeXxs,
  xs: iconSizes.sizeXs,
  sm: iconSizes.sizeSm,
  md: iconSizes.sizeMd,
  lg: iconSizes.sizeLg,
};

interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  size?: IconSize;
  children: ReactNode;
}

export function Icon({ size = "md", children, style, ...props }: IconProps) {
  const s = sizeMap[size];
  return (
    <span
      role="img"
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: s,
        height: s,
        fontSize: s,
        lineHeight: 1,
        ...style,
      }}
      {...props}
    >
      {children}
    </span>
  );
}

/** 간단한 SVG 아이콘 (테마용) */
export function IconDot(props: { size?: IconSize; color?: string }) {
  const s = props.size ? sizeMap[props.size] : "8px";
  return (
    <span
      style={{
        width: s,
        height: s,
        borderRadius: "50%",
        backgroundColor: props.color ?? theme.colors.semantic.success,
      }}
    />
  );
}
