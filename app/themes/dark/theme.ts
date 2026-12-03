import { createTheme } from "@mantine/core";

// "Dark technical" theme — indigo on near-black, Space Grotesk / Inter / JetBrains Mono.
export const theme = createTheme({
  primaryColor: "brand",
  primaryShade: 6,
  autoContrast: true,
  respectReducedMotion: true,
  // Focus is drawn with a custom high-contrast outline in styles.css instead.
  focusRing: "never",
  defaultRadius: "sm",
  radius: {
    xs: "4px",
    sm: "6px",
    md: "8px",
    lg: "10px",
    xl: "12px",
  },
  fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
  fontFamilyMonospace: "'JetBrains Mono', ui-monospace, 'SF Mono', monospace",
  headings: {
    fontFamily: "'Space Grotesk', 'Inter', sans-serif",
    fontWeight: "600",
    sizes: {
      h1: {
        fontSize: "clamp(2.5rem, 6vw, 4rem)",
        lineHeight: "1.05",
        fontWeight: "700",
      },
      h2: {
        fontSize: "clamp(1.6rem, 3vw, 2.1rem)",
        lineHeight: "1.15",
        fontWeight: "600",
      },
      h3: {
        fontSize: "1.125rem",
        lineHeight: "1.4",
        fontWeight: "600",
      },
    },
  },
  colors: {
    brand: [
      "#eef2ff",
      "#e0e7ff",
      "#c7d2fe",
      "#a5b4fc",
      "#818cf8",
      "#6c72f4",
      "#6366f1",
      "#4f46e5",
      "#4338ca",
      "#3730a3",
    ],
  },
});
