"use client";

import { theme } from "@/theme/tokens";
import { HTMLAttributes, ReactNode, useState } from "react";
import { Drawer, DrawerHeader, DrawerContent } from "./Drawer";

const { colors } = theme;

/** 햄버거 아이콘 (세 줄) */
function HamburgerIcon({ open }: { open: boolean }) {
  const lineStyle: React.CSSProperties = {
    width: "20px",
    height: "2px",
    backgroundColor: colors.text.default,
    borderRadius: 1,
    transition: "transform 0.2s ease, opacity 0.2s ease",
  };
  return (
    <span style={{ display: "flex", flexDirection: "column", gap: "5px", width: 20, height: 20, justifyContent: "center" }}>
      <span style={{ ...lineStyle, transform: open ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
      <span style={{ ...lineStyle, opacity: open ? 0 : 1 }} />
      <span style={{ ...lineStyle, transform: open ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
    </span>
  );
}

export interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps extends HTMLAttributes<HTMLElement> {
  brand?: ReactNode;
  /** 중앙 메뉴 (회사소개, 제품, 게시판 등) */
  items?: NavItem[];
  /** 햄버거 메뉴 열림 시 추가로 표시할 항목 (선택) */
  drawerExtra?: ReactNode;
}

const defaultItems: NavItem[] = [
  { label: "회사소개", href: "/about" },
  { label: "제품", href: "/products" },
  { label: "게시판", href: "/board" },
];

const NAVBAR_HEIGHT = 56;

export function Navbar({ brand, items = defaultItems, drawerExtra, style, children, ...props }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          width: "100%",
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: `${theme.spacing[12]} ${theme.spacing[24]}`,
          backgroundColor: colors.background.secondary,
          borderBottom: `1px solid ${colors.border.default}`,
          ...style,
        }}
        {...props}
      >
        {/* 로고 */}
        {brand != null && (
          <div style={{ fontWeight: theme.typography.weights.bold, color: colors.text.default, fontSize: theme.typography.sizes.bodyLg.size }}>
            {brand}
          </div>
        )}

        {/* 중앙 메뉴: 회사소개, 제품, 게시판 */}
        <div style={{ display: "flex", alignItems: "center", gap: theme.spacing[32] }}>
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              style={{
                color: colors.text.default,
                textDecoration: "none",
                fontSize: theme.typography.sizes.body.size,
                fontWeight: theme.typography.weights.normal,
              }}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* 오른쪽: 햄버거 버튼 */}
        <button
          type="button"
          aria-label="메뉴 열기"
          onClick={() => setDrawerOpen(true)}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 40,
            height: 40,
            padding: 0,
            border: "none",
            borderRadius: theme.radii.xs,
            backgroundColor: "transparent",
            color: colors.text.default,
            cursor: "pointer",
          }}
        >
          <HamburgerIcon open={false} />
        </button>
      </nav>

      {/* fixed 시 본문이 헤더에 가리지 않도록 높이만큼 spacer */}
      <div style={{ height: NAVBAR_HEIGHT, flexShrink: 0 }} aria-hidden />

      {/* 햄버거 클릭 시 열리는 드로어 */}
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} side="right" width="280px">
        <DrawerHeader style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontWeight: theme.typography.weights.bold, color: colors.text.default }}>메뉴</span>
          <button
            type="button"
            aria-label="메뉴 닫기"
            onClick={() => setDrawerOpen(false)}
            style={{
              padding: theme.spacing[8],
              border: "none",
              background: "transparent",
              color: colors.text.default,
              cursor: "pointer",
            }}
          >
            <HamburgerIcon open={true} />
          </button>
        </DrawerHeader>
        <DrawerContent>
          <nav style={{ display: "flex", flexDirection: "column", gap: theme.spacing[8] }}>
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                style={{
                  color: colors.text.default,
                  textDecoration: "none",
                  fontSize: theme.typography.sizes.body.size,
                  padding: theme.spacing[12],
                  borderRadius: theme.radii.xs,
                }}
              >
                {item.label}
              </a>
            ))}
            {drawerExtra}
          </nav>
        </DrawerContent>
      </Drawer>
    </>
  );
}

export function NavbarLink({
  href,
  children,
  active,
}: { href: string; children: ReactNode; active?: boolean }) {
  return (
    <a
      href={href}
      style={{
        color: active ? colors.text.default : colors.text.muted,
        textDecoration: "none",
        fontSize: theme.typography.sizes.body.size,
        fontWeight: active ? theme.typography.weights.medium : theme.typography.weights.normal,
      }}
    >
      {children}
    </a>
  );
}
