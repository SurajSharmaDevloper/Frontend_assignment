import { useContext } from "react";
import { ThemeContext } from "@/context/ThemeContextValue";
import type { ThemeContextType } from "@/context/ThemeContextValue";

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};
