import { colorsTuple, createTheme } from "@mantine/core";

const MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";
const SANS = "'Inter', system-ui, -apple-system, sans-serif";

// Terminal / kinetic lab — amber-on-black CRT, monospace-forward.
export const theme = createTheme({
  primaryColor: "amber",
  colors: {
    amber: colorsTuple("#FFB454"),
  },
  white: "#E6EDF3",
  black: "#05070D",
  fontFamily: SANS,
  fontFamilyMonospace: MONO,
  headings: {
    fontFamily: MONO,
    fontWeight: "700",
    sizes: {
      h1: {
        fontSize: "clamp(2.25rem, 6vw, 4.25rem)",
        lineHeight: "1.04",
        fontWeight: "800",
      },
      h2: {
        fontSize: "clamp(1.6rem, 3.6vw, 2.4rem)",
        lineHeight: "1.1",
        fontWeight: "700",
      },
      h3: { fontSize: "1.25rem", lineHeight: "1.25", fontWeight: "700" },
      h4: { fontSize: "1.0625rem", lineHeight: "1.3", fontWeight: "700" },
      h5: { fontSize: "0.9375rem", lineHeight: "1.4", fontWeight: "700" },
      h6: { fontSize: "0.875rem", lineHeight: "1.4", fontWeight: "700" },
    },
  },
  defaultRadius: "sm",
  respectReducedMotion: true,
  cursorType: "pointer",
});
