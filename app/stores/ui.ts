import { create } from "zustand";

type UIStore = {
  activeSection: string;
  setActiveSection: (id: string) => void;
};

export const useUI = create<UIStore>((set) => ({
  activeSection: "",
  setActiveSection: (id) => set({ activeSection: id }),
}));
