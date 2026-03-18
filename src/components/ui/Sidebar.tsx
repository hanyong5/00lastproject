"use client";

import { theme } from "@/theme/tokens";
import { HTMLAttributes, ReactNode } from "react";

const { colors } = theme;

interface SidebarProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  width?: string;
}

export function Sidebar({ children, width = "240px", style, ...props }: SidebarProps) {
  return (
    <aside
      style={{
        width,
        flexShrink: 0,
        backgroundColor: colors.background.secondary,
        borderRight: `1px solid ${colors.border.default}`,
        padding: theme.spacing[16],
        ...style,
      }}
      {...props}
    >
      {children}
    </aside>
  );
}

export function SidebarItem({
  href,
  children,
  active,
}: { href: string; children: ReactNode; active?: boolean }) {
  return (
    <a
      href={href}
      style={{
        display: "block",
        padding: theme.spacing[8],
        color: active ? colors.text.default : colors.text.muted,
        textDecoration: "none",
        borderRadius: theme.radii.xs,
        marginBottom: theme.spacing[4],
        backgroundColor: active ? "rgba(88, 101, 242, 0.2)" : "transparent",
      }}
    >
      {children}
    </a>
  );
}
