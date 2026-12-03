import BoldHome from "./bold/Home";
import BoldLayout from "./bold/Layout";
import { theme as boldTheme } from "./bold/theme";
import DarkHome from "./dark/Home";
import DarkLayout from "./dark/Layout";
import { theme as darkTheme } from "./dark/theme";
import EditorialHome from "./editorial/Home";
import EditorialLayout from "./editorial/Layout";
import { theme as editorialTheme } from "./editorial/theme";
import ExperimentalHome from "./experimental/Home";
import ExperimentalLayout from "./experimental/Layout";
import { theme as experimentalTheme } from "./experimental/theme";

export const themes = {
  dark: {
    theme: darkTheme,
    colorScheme: "dark",
    Layout: DarkLayout,
    Home: DarkHome,
  },
  editorial: {
    theme: editorialTheme,
    colorScheme: "light",
    Layout: EditorialLayout,
    Home: EditorialHome,
  },
  bold: {
    theme: boldTheme,
    colorScheme: "dark",
    Layout: BoldLayout,
    Home: BoldHome,
  },
  experimental: {
    theme: experimentalTheme,
    colorScheme: "dark",
    Layout: ExperimentalLayout,
    Home: ExperimentalHome,
  },
} as const;

export type ThemeName = keyof typeof themes;
