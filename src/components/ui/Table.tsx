"use client";

import { theme } from "@/theme/tokens";
import { HTMLAttributes, ReactNode } from "react";

const { colors } = theme;

interface TableProps extends HTMLAttributes<HTMLTableElement> {
  children: ReactNode;
}

export function Table({ children, style, ...props }: TableProps) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: theme.typography.sizes.body.size,
          ...style,
        }}
        {...props}
      >
        {children}
      </table>
    </div>
  );
}

export function TableHead({ children, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead style={{ backgroundColor: theme.colors.background.tertiary }} {...props}>{children}</thead>;
}

export function TableBody(props: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody {...props} />;
}

export function TableRow(props: HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      style={{
        borderBottom: `1px solid ${colors.border.muted}`,
      }}
      {...props}
    />
  );
}

export function TableHeaderCell({ children, ...props }: HTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      style={{
        padding: theme.spacing[12],
        textAlign: "left",
        fontWeight: theme.typography.weights.semibold,
        color: colors.text.muted,
      }}
      {...props}
    >
      {children}
    </th>
  );
}

export function TableCell({ children, ...props }: HTMLAttributes<HTMLTableCellElement>) {
  return (
    <td style={{ padding: theme.spacing[12], color: colors.text.default }} {...props}>
      {children}
    </td>
  );
}
