"use client";

import { createContext, useContext, type ReactNode } from "react";

interface ThemeContextType {
  dark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  dark: false,
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  return <ThemeContext.Provider value={{ dark: false, toggleTheme: () => {} }}>{children}</ThemeContext.Provider>;
}
