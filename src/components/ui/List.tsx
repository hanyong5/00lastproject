"use client";

import { theme } from "@/theme/tokens";
import { HTMLAttributes, ReactNode } from "react";

const { colors } = theme;

interface ListProps extends HTMLAttributes<HTMLUListElement> {
  children: ReactNode;
  dense?: boolean;
}

export function List({ children, dense, style, ...props }: ListProps) {
  return (
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        ...style,
      }}
      {...props}
    >
      {children}
    </ul>
  );
}

interface ListItemProps extends HTMLAttributes<HTMLLIElement> {
  children: ReactNode;
  disabled?: boolean;
}

export function ListItem({ children, disabled, style, ...props }: ListItemProps) {
  return (
    <li
      style={{
        padding: theme.spacing[12],
        borderBottom: `1px solid ${theme.colors.border.muted}`,
        color: disabled ? theme.colors.text.muted : theme.colors.text.default,
        opacity: disabled ? 0.6 : 1,
        ...style,
      }}
      {...props}
    >
      {children}
    </li>
  );
}
