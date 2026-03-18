"use client";

import { theme } from "@/theme/tokens";
import { ReactNode, createContext, useCallback, useContext, useState } from "react";

const { colors, radii } = theme;

interface ToastItem {
  id: string;
  message: ReactNode;
  variant?: "default" | "success" | "danger";
}

interface ToastContextValue {
  toasts: ToastItem[];
  add: (message: ReactNode, variant?: ToastItem["variant"]) => void;
  remove: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const add = useCallback((message: ReactNode, variant: ToastItem["variant"] = "default") => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, message, variant }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  }, []);
  const remove = useCallback((id: string) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);
  return (
    <ToastContext.Provider value={{ toasts, add, remove }}>
      {children}
      <div
        style={{
          position: "fixed",
          bottom: theme.spacing[24],
          right: theme.spacing[24],
          zIndex: 1100,
          display: "flex",
          flexDirection: "column",
          gap: theme.spacing[8],
        }}
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            style={{
              padding: theme.spacing[12],
              borderRadius: radii.sm,
              backgroundColor: colors.background.tertiary,
              border: `1px solid ${colors.border.default}`,
              color: colors.text.default,
              fontSize: theme.typography.sizes.small.size,
              boxShadow: theme.shadows.medium,
            }}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
