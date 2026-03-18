"use client";

import { theme } from "@/theme/tokens";

const { colors, radii } = theme;

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showPrevNext?: boolean;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  showPrevNext = true,
}: PaginationProps) {
  const pages: number[] = [];
  const show = 5;
  let start = Math.max(1, page - Math.floor(show / 2));
  let end = Math.min(totalPages, start + show - 1);
  if (end - start + 1 < show) start = Math.max(1, end - show + 1);
  for (let i = start; i <= end; i++) pages.push(i);

  const btnStyle = (active: boolean): React.CSSProperties => ({
    minWidth: "32px",
    height: "32px",
    padding: "0 8px",
    borderRadius: radii.xs,
    border: "none",
    backgroundColor: active ? colors.brand.blurple : "transparent",
    color: active ? colors.neutral.white : colors.text.default,
    cursor: "pointer",
    fontSize: theme.typography.sizes.small.size,
  });

  return (
    <nav style={{ display: "flex", alignItems: "center", gap: theme.spacing[4] }}>
      {showPrevNext && (
        <button
          type="button"
          style={btnStyle(false)}
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
        >
          이전
        </button>
      )}
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          style={btnStyle(p === page)}
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}
      {showPrevNext && (
        <button
          type="button"
          style={btnStyle(false)}
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
        >
          다음
        </button>
      )}
    </nav>
  );
}
