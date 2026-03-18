"use client";

import { theme } from "@/theme/tokens";
import { HTMLAttributes, ReactNode } from "react";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
}

const maxWidthMap = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  full: "100%",
};

export function Container({ children, maxWidth = "xl", style, ...props }: ContainerProps) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: maxWidthMap[maxWidth],
        marginLeft: "auto",
        marginRight: "auto",
        paddingLeft: theme.spacing[16],
        paddingRight: theme.spacing[16],
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
