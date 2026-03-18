"use client";

import { theme } from "@/theme/tokens";
import { ReactNode } from "react";

const { colors } = theme;

export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav style={{ display: "flex", alignItems: "center", gap: theme.spacing[8], flexWrap: "wrap" }}>
      {items.map((item, i) => (
        <span key={i} style={{ display: "flex", alignItems: "center", gap: theme.spacing[8] }}>
          {i > 0 && <span style={{ color: colors.text.muted }}>/</span>}
          {item.href != null ? (
            <a href={item.href} style={{ color: colors.text.link, textDecoration: "none", fontSize: theme.typography.sizes.small.size }}>
              {item.label}
            </a>
          ) : (
            <span style={{ color: colors.text.default, fontSize: theme.typography.sizes.small.size }}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
