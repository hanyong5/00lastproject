"use client";

import { theme } from "@/theme/tokens";
import { ReactNode, useEffect } from "react";

const { colors } = theme;

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  side?: "left" | "right";
  width?: string;
}

export function Drawer({ open, onClose, children, side = "right", width = "320px" }: DrawerProps) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  const style: React.CSSProperties = {
    position: "fixed",
    top: 0,
    bottom: 0,
    [side]: 0,
    width,
    backgroundColor: colors.background.secondary,
    boxShadow: theme.shadows.high,
    zIndex: 1000,
    display: "flex",
    flexDirection: "column",
  };

  return (
    <>
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: colors.background.scrim,
          zIndex: 999,
        }}
        onClick={onClose}
      />
      <div style={style}>
        {children}
      </div>
    </>
  );
}

export function DrawerHeader({ children, style }: { children: ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ padding: theme.spacing[16], borderBottom: `1px solid ${colors.border.default}`, ...style }}>
      {children}
    </div>
  );
}

export function DrawerContent({ children, style }: { children: ReactNode; style?: React.CSSProperties }) {
  return <div style={{ flex: 1, overflow: "auto", padding: theme.spacing[16], ...style }}>{children}</div>;
}
