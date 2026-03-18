"use client";

import { theme } from "@/theme/tokens";
import { ReactNode, useEffect } from "react";

const { colors, components } = theme;
const modalTokens = components.modal;

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  title?: string;
}

const widthMap = { sm: modalTokens.widthSm, md: modalTokens.widthMd, lg: modalTokens.widthLg };

export function Modal({ open, onClose, children, size = "md", title }: ModalProps) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: colors.background.scrim,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: widthMap[size],
          maxWidth: "90vw",
          maxHeight: "90vh",
          overflow: "auto",
          backgroundColor: colors.background.modal,
          borderRadius: modalTokens.borderRadius,
          padding: `${modalTokens.paddingV} ${modalTokens.paddingH}`,
          boxShadow: theme.shadows.high,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <h2
            style={{
              margin: 0,
              marginBottom: theme.spacing[16],
              fontSize: theme.typography.sizes.h2.size,
              fontWeight: theme.typography.weights.bold,
              color: colors.text.default,
            }}
          >
            {title}
          </h2>
        )}
        {children}
      </div>
    </div>
  );
}
