"use client";

import { theme } from "@/theme/tokens";
import { ReactNode, useState } from "react";

const { colors, radii } = theme;

interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  position?: "top" | "bottom" | "left" | "right";
}

export function Tooltip({ content, children, position = "top" }: TooltipProps) {
  const [show, setShow] = useState(false);

  const positionStyles: React.CSSProperties =
    position === "top"
      ? { bottom: "100%", left: "50%", transform: "translateX(-50%)", marginBottom: theme.spacing[8] }
      : position === "bottom"
        ? { top: "100%", left: "50%", transform: "translateX(-50%)", marginTop: theme.spacing[8] }
        : position === "left"
          ? { right: "100%", top: "50%", transform: "translateY(-50%)", marginRight: theme.spacing[8] }
          : { left: "100%", top: "50%", transform: "translateY(-50%)", marginLeft: theme.spacing[8] };

  return (
    <span
      style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      {show && (
        <span
          role="tooltip"
          style={{
            position: "absolute",
            ...positionStyles,
            padding: `${theme.spacing[4]} ${theme.spacing[8]}`,
            backgroundColor: colors.neutral.notQuiteBlack,
            color: colors.text.default,
            fontSize: theme.typography.sizes.xs.size,
            borderRadius: radii.xs,
            whiteSpace: "nowrap",
            zIndex: 100,
            boxShadow: theme.shadows.medium,
          }}
        >
          {content}
        </span>
      )}
    </span>
  );
}
