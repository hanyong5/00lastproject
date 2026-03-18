"use client";

import { theme } from "@/theme/tokens";
import { HTMLAttributes, ReactNode } from "react";
import { Select } from "./Select";

const { colors } = theme;

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

interface FooterProps extends HTMLAttributes<HTMLElement> {
  /** 왼쪽 영역: 로고 등 */
  brand?: ReactNode;
  /** 언어 선택 옵션 (value, label) */
  languageOptions?: { value: string; label: string }[];
  /** 소셜 링크 (이름, href) */
  socialLinks?: { name: string; href: string }[];
  /** 오른쪽 링크 열 */
  columns?: FooterColumn[];
  /** 하단 저작권 등 */
  bottom?: ReactNode;
}

const defaultColumns: FooterColumn[] = [
  {
    title: "제품",
    links: [
      { label: "다운로드", href: "#" },
      { label: "제품 소개", href: "#" },
      { label: "상태", href: "#" },
    ],
  },
  {
    title: "회사소개",
    links: [
      { label: "소개", href: "/about" },
      { label: "채용", href: "#" },
      { label: "브랜드", href: "#" },
      { label: "뉴스", href: "#" },
    ],
  },
  {
    title: "게시판",
    links: [
      { label: "공지사항", href: "/board" },
      { label: "자유게시판", href: "#" },
      { label: "문의", href: "#" },
    ],
  },
  {
    title: "정책",
    links: [
      { label: "이용약관", href: "#" },
      { label: "개인정보처리방침", href: "#" },
      { label: "쿠키 설정", href: "#" },
    ],
  },
];

const defaultLanguageOptions = [
  { value: "ko", label: "한국어" },
  { value: "en", label: "English" },
];

const defaultSocialLinks = [
  { name: "X", href: "#" },
  { name: "인스타그램", href: "#" },
  { name: "페이스북", href: "#" },
  { name: "유튜브", href: "#" },
];

export function Footer({
  brand,
  languageOptions = defaultLanguageOptions,
  socialLinks = defaultSocialLinks,
  columns = defaultColumns,
  bottom,
  style,
  children,
  ...props
}: FooterProps) {
  return (
    <footer
      style={{
        padding: theme.spacing[48],
        paddingBottom: theme.spacing[24],
        backgroundColor: colors.background.secondary,
        borderTop: `1px solid ${colors.border.default}`,
        color: colors.text.muted,
        fontSize: theme.typography.sizes.small.size,
        ...style,
      }}
      {...props}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: theme.spacing[48],
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* 왼쪽: 로고, 언어, 소셜 */}
        <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing[24] }}>
          {brand != null && (
            <div style={{ color: colors.text.default, fontWeight: theme.typography.weights.bold, fontSize: theme.typography.sizes.body.size }}>
              {brand}
            </div>
          )}
          <div>
            <div style={{ marginBottom: theme.spacing[8], color: colors.text.muted }}>언어</div>
            <Select
              options={languageOptions}
              placeholder="언어 선택"
              defaultValue={languageOptions[0]?.value}
              style={{ width: "160px", backgroundColor: colors.background.tertiary, borderColor: colors.border.default }}
            />
          </div>
          <div>
            <div style={{ marginBottom: theme.spacing[8], color: colors.text.muted }}>소셜</div>
            <div style={{ display: "flex", gap: theme.spacing[16] }}>
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  style={{ color: colors.text.default, textDecoration: "none" }}
                  aria-label={s.name}
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* 오른쪽: 링크 열 */}
        <div style={{ display: "flex", gap: theme.spacing[48], flexWrap: "wrap" }}>
          {columns.map((col) => (
            <div key={col.title}>
              <div
                style={{
                  color: colors.text.default,
                  fontWeight: theme.typography.weights.semibold,
                  marginBottom: theme.spacing[16],
                }}
              >
                {col.title}
              </div>
              <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {col.links.map((link) => (
                  <li key={link.href} style={{ marginBottom: theme.spacing[8] }}>
                    <a href={link.href} style={{ color: colors.text.muted, textDecoration: "none" }}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {children}

      {bottom != null && (
        <div style={{ marginTop: theme.spacing[32], paddingTop: theme.spacing[24], borderTop: `1px solid ${colors.border.muted}` }}>
          {bottom}
        </div>
      )}
    </footer>
  );
}
