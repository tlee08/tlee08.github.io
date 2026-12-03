import { colorsTuple, createTheme } from "@mantine/core";

const SANS = "'IBM Plex Sans', system-ui, sans-serif";
const MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";

export const theme = createTheme({
  primaryColor: "brand",
  colors: {
    brand: colorsTuple("#22C55E"),
  },
  white: "#F8FAFC",
  black: "#0F172A",
  fontFamily: SANS,
  fontFamilyMonospace: MONO,
  headings: {
    fontFamily: SANS,
    fontWeight: "700",
    sizes: {
      h1: {
        fontSize: "clamp(2.5rem, 8vw, 5rem)",
        lineHeight: "1.04",
        fontWeight: "700",
      },
      h2: {
        fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
        lineHeight: "1.1",
        fontWeight: "700",
      },
      h3: { fontSize: "1.375rem", lineHeight: "1.25", fontWeight: "700" },
      h4: { fontSize: "1.125rem", lineHeight: "1.3", fontWeight: "700" },
      h5: { fontSize: "1rem", lineHeight: "1.4", fontWeight: "700" },
      h6: { fontSize: "0.875rem", lineHeight: "1.4", fontWeight: "700" },
    },
  },
  defaultRadius: "md",
  radius: {
    md: "12px",
    lg: "16px",
    xl: "20px",
  },
  respectReducedMotion: true,
  cursorType: "pointer",
});
