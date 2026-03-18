"use client";

import { theme } from "@/theme/tokens";
import { HTMLAttributes } from "react";

const { colors, components } = theme;
const avatarTokens = components.avatar;

export type AvatarSize = "chat" | "guild" | number;

interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string | null;
  alt?: string;
  size?: AvatarSize;
  fallback?: string;
  showBorder?: boolean;
}

function getSize(size: AvatarSize): string {
  if (typeof size === "number") return `${size}px`;
  return size === "guild" ? avatarTokens.sizeGuild : avatarTokens.sizeChat;
}

export function Avatar({
  src,
  alt = "",
  size = "chat",
  fallback,
  showBorder,
  style,
  ...props
}: AvatarProps) {
  const sizeVal = getSize(size);
  const borderRadius = size === "guild" ? avatarTokens.borderRadiusGuild : avatarTokens.borderRadius;

  return (
    <div
      style={{
        width: sizeVal,
        height: sizeVal,
        borderRadius,
        overflow: "hidden",
        backgroundColor: colors.neutral.darkCharcoal,
        border: showBorder ? `2px solid ${colors.border.default}` : undefined,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color: colors.text.muted,
        fontSize: theme.typography.sizes.small.size,
        flexShrink: 0,
        ...style,
      }}
      {...props}
    >
      {src ? (
        <img src={src} alt={alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        <span>{fallback ?? (alt ? alt.slice(0, 2).toUpperCase() : "?")}</span>
      )}
    </div>
  );
}
