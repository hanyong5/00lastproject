"use client";

import { theme } from "@/theme/tokens";
import { ReactNode, createContext, useContext, useState } from "react";

const { colors } = theme;

interface TabsContextValue {
  value: string;
  onChange: (v: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

interface TabsProps {
  defaultValue: string;
  value?: string;
  onValueChange?: (v: string) => void;
  children: ReactNode;
}

export function Tabs({ defaultValue, value: controlledValue, onValueChange, children }: TabsProps) {
  const [internal, setInternal] = useState(defaultValue);
  const value = controlledValue ?? internal;
  const onChange = (v: string) => {
    if (controlledValue === undefined) setInternal(v);
    onValueChange?.(v);
  };
  return (
    <TabsContext.Provider value={{ value, onChange }}>
      <div style={{ width: "100%" }}>{children}</div>
    </TabsContext.Provider>
  );
}

interface TabsListProps {
  children: ReactNode;
  style?: React.CSSProperties;
}

export function TabsList({ children, style }: TabsListProps) {
  return (
    <div
      style={{
        display: "flex",
        gap: theme.spacing[4],
        borderBottom: `1px solid ${colors.border.default}`,
        marginBottom: theme.spacing[16],
        ...style,
      }}
    >
      {children}
    </div>
  );
}

interface TabsTriggerProps {
  value: string;
  children: ReactNode;
}

export function TabsTrigger({ value, children }: TabsTriggerProps) {
  const ctx = useContext(TabsContext);
  if (!ctx) return null;
  const active = ctx.value === value;
  return (
    <button
      type="button"
      onClick={() => ctx.onChange(value)}
      style={{
        padding: `${theme.spacing[8]} ${theme.spacing[16]}`,
        border: "none",
        background: "none",
        color: active ? colors.text.default : colors.text.muted,
        fontWeight: active ? theme.typography.weights.semibold : theme.typography.weights.normal,
        cursor: "pointer",
        borderBottom: active ? `2px solid ${colors.brand.blurple}` : "2px solid transparent",
        marginBottom: "-1px",
      }}
    >
      {children}
    </button>
  );
}

interface TabsContentProps {
  value: string;
  children: ReactNode;
}

export function TabsContent({ value, children }: TabsContentProps) {
  const ctx = useContext(TabsContext);
  if (!ctx || ctx.value !== value) return null;
  return <div>{children}</div>;
}
