"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  applyThemeToElement,
  defaultThemeName,
  getStoredThemeName,
  isThemeName,
  persistThemeName,
  THEME_CHANGE_EVENT,
  type ThemeName,
} from "@/lib/theme";

type ThemeContextValue = {
  themeName: ThemeName;
  setThemeName: (name: ThemeName) => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  themeName: defaultThemeName,
  setThemeName: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

function resolveInitialTheme(): ThemeName {
  const stored = getStoredThemeName();
  if (stored) return stored;
  const env = process.env.NEXT_PUBLIC_THEME;
  return env && isThemeName(env) ? env : defaultThemeName;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeName, setThemeNameState] = useState<ThemeName>(defaultThemeName);

  useEffect(() => {
    const initial = resolveInitialTheme();
    setThemeNameState(initial);
    applyThemeToElement(document.documentElement, initial);
  }, []);

  useEffect(() => {
    function onThemeChange(event: Event) {
      const detail = (event as CustomEvent<ThemeName>).detail;
      if (detail && isThemeName(detail)) {
        setThemeNameState(detail);
      }
    }

    window.addEventListener(THEME_CHANGE_EVENT, onThemeChange);
    return () => window.removeEventListener(THEME_CHANGE_EVENT, onThemeChange);
  }, []);

  const setThemeName = useCallback((name: ThemeName) => {
    setThemeNameState(name);
    applyThemeToElement(document.documentElement, name);
    persistThemeName(name);
  }, []);

  return (
    <ThemeContext.Provider value={{ themeName, setThemeName }}>
      {children}
    </ThemeContext.Provider>
  );
}
