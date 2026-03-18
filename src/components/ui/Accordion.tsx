"use client";

import { theme } from "@/theme/tokens";
import { ReactNode, createContext, useContext, useState } from "react";

const { colors } = theme;

interface AccordionContextValue {
  open: string | null;
  setOpen: (v: string | null) => void;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);
const AccordionItemContext = createContext<string>("");

interface AccordionProps {
  type?: "single" | "multiple";
  defaultValue?: string | null;
  children: ReactNode;
}

export function Accordion({ defaultValue = null, children }: AccordionProps) {
  const [open, setOpen] = useState<string | null>(defaultValue);
  return (
    <AccordionContext.Provider value={{ open, setOpen }}>
      <div style={{ border: `1px solid ${colors.border.default}`, borderRadius: theme.radii.sm, overflow: "hidden" }}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

interface AccordionItemProps {
  value: string;
  children: ReactNode;
}

export function AccordionItem({ value, children }: AccordionItemProps) {
  return (
    <AccordionItemContext.Provider value={value}>
      <div style={{ borderBottom: `1px solid ${colors.border.muted}` }}>{children}</div>
    </AccordionItemContext.Provider>
  );
}

export function AccordionTrigger({ children }: { children: ReactNode }) {
  const ctx = useContext(AccordionContext);
  const value = useContext(AccordionItemContext);
  if (!ctx) return null;
  const isOpen = ctx.open === value;
  return (
    <button
      type="button"
      onClick={() => ctx.setOpen(isOpen ? null : value)}
      style={{
        width: "100%",
        padding: theme.spacing[16],
        textAlign: "left",
        border: "none",
        background: "transparent",
        color: colors.text.default,
        fontSize: theme.typography.sizes.body.size,
        fontWeight: theme.typography.weights.medium,
        cursor: "pointer",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {children}
      <span style={{ transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▼</span>
    </button>
  );
}

export function AccordionContent({ children }: { children: ReactNode }) {
  const ctx = useContext(AccordionContext);
  const value = useContext(AccordionItemContext);
  if (!ctx || ctx.open !== value) return null;
  return (
    <div style={{ padding: theme.spacing[16], paddingTop: 0, color: colors.text.muted, fontSize: theme.typography.sizes.small.size }}>
      {children}
    </div>
  );
}
