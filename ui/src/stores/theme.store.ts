import { create } from "zustand";
import { persist } from "zustand/middleware";

type State = {
  theme: "light"|"dark"
}

type Action = {
  toggleTheme : () => void,
  // setTheme: (newTheme: "light"|"dark") => void
}

const getSystemTheme = () => {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark":"light"
}

export const useThemeStore = create<State&Action>()(
  persist(
    (set) => ({
      theme: getSystemTheme(),
      toggleTheme : () => 
        set((state) =>({theme: state.theme === "light" ? "dark":"light"}))
      ,
    }),
    {
      name:"theme"
    }
  )
)