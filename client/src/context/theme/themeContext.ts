import { createContext } from "react";

export type Theme = "dark" | "light" | "system";

export type ThemeContext = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

export const ThemeContext = createContext<ThemeContext>({
  theme: "system",
  setTheme: () => null,
});
