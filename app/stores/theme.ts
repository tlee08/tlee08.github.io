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
      theme: "editorial",
      setTheme: (theme) => set({ theme }),
    }),
    { name: "tlee.theme" },
  ),
);
