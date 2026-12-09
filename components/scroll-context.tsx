"use client";

import { createContext, useContext, type ReactNode } from "react";

const ScrollContext = createContext({ scrolledPast: false });

export function useScrollState() {
  return useContext(ScrollContext);
}

export function ScrollProvider({ children }: { children: ReactNode }) {
  return <ScrollContext.Provider value={{ scrolledPast: false }}>{children}</ScrollContext.Provider>;
}
