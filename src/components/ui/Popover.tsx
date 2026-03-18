"use client";

import { theme } from "@/theme/tokens";
import { ReactNode, useState, useRef, useEffect } from "react";

const { colors, radii } = theme;

interface PopoverProps {
  trigger: ReactNode;
  content: ReactNode;
  align?: "start" | "center" | "end";
}

export function Popover({ trigger, content, align = "center" }: PopoverProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [open]);

  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
      <span onClick={() => setOpen((v) => !v)} style={{ cursor: "pointer" }}>
        {trigger}
      </span>
      {open && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: align === "start" ? 0 : align === "end" ? "auto" : "50%",
            right: align === "end" ? 0 : undefined,
            transform: align === "center" ? "translateX(-50%)" : undefined,
            marginTop: theme.spacing[4],
            padding: theme.spacing[12],
            backgroundColor: colors.background.tertiary,
            border: `1px solid ${colors.border.default}`,
            borderRadius: radii.sm,
            boxShadow: theme.shadows.medium,
            zIndex: 100,
            minWidth: "160px",
          }}
        >
          {content}
        </div>
      )}
    </div>
  );
}
