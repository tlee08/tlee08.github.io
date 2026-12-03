import { createTheme } from "@mantine/core";

// Editorial / Scientific tokens.
// Scholarly navy is the primary; citation-gold is a small accent only.
export const theme = createTheme({
  primaryColor: "navy",
  defaultRadius: "sm",
  fontFamily:
    '"Atkinson Hyperlegible", "Segoe UI", system-ui, -apple-system, sans-serif',
  headings: {
    fontFamily: '"Crimson Pro", Georgia, "Times New Roman", serif',
    fontWeight: "600",
    sizes: {
      h1: { fontSize: "clamp(2.5rem, 9vw, 4.25rem)", lineHeight: "1.05" },
      h2: { fontSize: "clamp(1.875rem, 4vw, 2.75rem)", lineHeight: "1.1" },
    },
  },
  colors: {
    navy: [
      "#eef3f8",
      "#dce6f0",
      "#b6c9dd",
      "#8fa8c6",
      "#5f81a8",
      "#3f628f",
      "#1e3a5f",
      "#1a3152",
      "#152844",
      "#0f1f36",
    ],
    gold: [
      "#fdf6ec",
      "#f9ead0",
      "#f2d49d",
      "#eabd64",
      "#dfa637",
      "#c88d1a",
      "#a16207",
      "#85500a",
      "#68400c",
      "#4d310c",
    ],
  },
});
