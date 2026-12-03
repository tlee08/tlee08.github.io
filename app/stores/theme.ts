import { create } from "zustand";
import type { ThemeName } from "~/themes";

type ThemeStore = {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
};

export const useThemeStore = create<ThemeStore>()((set) => ({
  theme: "experimental",
  setTheme: (theme) => set({ theme }),
}));
