/**
 * 디자인 시스템 토큰 (hancom.com 스타일 추출)
 * 컴포넌트에서 일관된 스타일 적용용
 */
export const theme = {
  colors: {
    brand: {
      blurple: "#5865F2",
      blurpleDark: "#3442D9",
      blurpleHover: "#8891F2",
      blurple50: "hsl(234.9, 85.6%, 64.7%)",
      blurple60: "hsl(232.9, 46.7%, 50%)",
      blurple65: "hsl(232.0, 47.5%, 43.3%)",
    },
    neutral: {
      white: "#FFFFFF",
      notQuiteBlack: "#23272A",
      darkCharcoal: "#2C2F33",
      greyple: "#99AAB5",
      offWhite: "#F6F6F6",
      dimGrey: "#50555F",
    },
    semantic: {
      success: "#57F287",
      mintGreen: "#43B581",
      danger: "#ED4245",
      warning: "#FEE75C",
      info: "#00B0F4",
      orange: "#FDA220",
      fuchsia: "#EB459E",
    },
    status: {
      online: "#43B581",
      idle: "hsl(38.5, 100%, 71.6%)",
      dnd: "hsl(358.1, 68.8%, 56.1%)",
      offline: "hsl(232.5, 4.3%, 63.1%)",
    },
    background: {
      primary: "hsl(240, 6.7%, 15.1%)",
      secondary: "hsl(240, 7.1%, 11%)",
      tertiary: "hsl(240, 6.5%, 15.1%)",
      chat: "hsl(232.5, 3.96%, 60.4%)",
      modal: "hsl(240, 6.5%, 15.1%)",
      scrim: "rgba(0,0,0,0.72)",
    },
    text: {
      default: "hsl(0, 0%, 100%)",
      muted: "hsl(230, 4.5%, 74.1%)",
      subtle: "hsl(240, 4.5%, 86.9%)",
      link: "#00B0F4",
      brand: "hsl(228.3, 100%, 81.9%)",
      danger: "hsl(2.6, 100%, 81.9%)",
      positive: "hsl(137.4, 44.7%, 66.7%)",
      warning: "hsl(38.5, 100%, 62.5%)",
    },
    border: {
      default: "hsl(232.5, 3.96%, 60.4%)",
      muted: "hsl(233.3, 4%, 56.3%)",
      subtle: "hsl(230, 4.5%, 74.1%)",
      strong: "hsl(240, 6.7%, 94.1%)",
      focus: "hsl(213.3, 91.5%, 76.9%)",
    },
    button: {
      primaryBg: "#5865F2",
      primaryHover: "#8891F2",
      primaryActive: "hsl(232, 47.5%, 43.3%)",
      dangerBg: "hsl(355.6, 64.7%, 50%)",
      successBg: "hsl(151.1, 100%, 26.1%)",
    },
  },
  typography: {
    fonts: {
      primary: '"gg sans", "Microsoft JhengHei", sans-serif',
      display: '"gg sans", sans-serif',
      code: '"gg mono", "Source Code Pro", Consolas, monospace',
    },
    weights: { light: 300, normal: 400, medium: 500, semibold: 600, bold: 700, extraBold: 800 },
    sizes: {
      h1: { size: "56px", lineHeight: "67.2px", letterSpacing: "-0.56px", weight: 700 },
      h2: { size: "22px", lineHeight: "17.6px", letterSpacing: "-0.66px", weight: 700 },
      body: { size: "16px", lineHeight: "24px", weight: 400 },
      bodyLg: { size: "20px", lineHeight: "26px", letterSpacing: "0.32px", weight: 400 },
      small: { size: "12px", lineHeight: "16px", weight: 400 },
      xs: { size: "10px", lineHeight: "13px", weight: 400 },
      button: { size: "16px", lineHeight: "19.2px", letterSpacing: "0.25px", weight: 500 },
    },
  },
  spacing: {
    0: "0px", 4: "4px", 6: "6px", 8: "8px", 10: "10px", 12: "12px", 16: "16px",
    20: "20px", 24: "24px", 26: "26px", 30: "30px", 32: "32px", 40: "40px",
    48: "48px", 64: "64px", 80: "80px", 96: "96px", 128: "128px",
    xxs: "4px", xs: "8px", sm: "12px", md: "16px", lg: "20px", xl: "24px", xxl: "32px",
  },
  radii: {
    none: "0px", xs: "4px", sm: "8px", md: "12px", lg: "16px", xl: "24px", xxl: "32px",
    round: "2147483647px", button: "8px", buttonPill: "16px", avatar: "50%",
  },
  shadows: {
    border: "0 0 0 1px rgba(255,255,255,0.08)",
    low: "0 1px 4px 0 rgba(0,0,0,0.14)",
    lowHover: "0 4px 10px 0 rgba(0,0,0,0.14)",
    medium: "0 4px 8px 0 rgba(0,0,0,0.16)",
    high: "0 12px 24px 0 rgba(0,0,0,0.24)",
    elevationLow: "0 1px 0 rgba(0,0,0,0.1), 0 1.5px 0 rgba(0,0,0,0.025), 0 2px 0 rgba(0,0,0,0.025)",
    elevationMedium: "0 4px 4px rgba(0,0,0,0.08)",
    elevationHigh: "0 8px 16px rgba(0,0,0,0.16)",
  },
  components: {
    button: {
      heightSm: "32px", heightMd: "40px", padding: "2px 16px",
      borderRadius: "8px", borderRadiusPill: "16px", fontSize: "14px", fontWeight: 500,
      transition: "background-color 0.17s ease, color 0.17s ease",
    },
    input: {
      heightSm: "32px", heightMd: "40px", heightForm: "44px", borderRadius: "4px", fontSize: "16px",
      bgDefault: "rgba(0,0,0,0.16)", borderDefault: "hsl(232.5, 3.96%, 60.4%)", borderFocus: "#5865F2",
    },
    modal: { widthSm: "442px", widthMd: "602px", widthLg: "800px", paddingH: "24px", paddingV: "16px", borderRadius: "8px" },
    avatar: { sizeChat: "40px", sizeGuild: "44px", borderRadius: "50%", borderRadiusGuild: "16px" },
    icons: { sizeXxs: "12px", sizeXs: "16px", sizeSm: "18px", sizeMd: "24px", sizeLg: "32px" },
  },
  breakpoints: { xxs: "480px", xs: "640px", sm: "768px", md: "1024px", lg: "1280px", xl: "1536px", xxl: "1800px", max: "2500px" },
} as const;

export type Theme = typeof theme;
