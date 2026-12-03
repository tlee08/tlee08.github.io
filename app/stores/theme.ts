import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ThemeName } from "~/themes";

type ThemeStore = {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
};

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: "experimental",
      setTheme: (theme) => set({ theme }),
    }),
    { name: "tlee08.theme" },
  ),
);
