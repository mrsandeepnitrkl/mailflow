import type { Theme } from "@/types";
import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  themes: Theme[];
}

const THEMES: Theme[] = [
  "light",
  "dark",
  "glassmorphism",
  "material",
  "minimal",
];
const STORAGE_KEY = "mailflow-theme";

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return (stored as Theme) ?? "light";
  });

  const applyTheme = useCallback((t: Theme) => {
    const html = document.documentElement;
    // Remove all theme classes
    for (const th of THEMES) {
      html.classList.remove(`theme-${th}`);
    }
    html.classList.remove("dark");
    // Apply new theme
    if (t === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.add(`theme-${t}`);
    }
    if (t === "glassmorphism") {
      html.classList.add("glass-effect");
    } else {
      html.classList.remove("glass-effect");
    }
  }, []);

  useEffect(() => {
    applyTheme(theme);
  }, [theme, applyTheme]);

  const setTheme = useCallback(
    (t: Theme) => {
      setThemeState(t);
      localStorage.setItem(STORAGE_KEY, t);
      applyTheme(t);
    },
    [applyTheme],
  );

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
