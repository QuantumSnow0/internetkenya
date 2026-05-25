export type ThemeColors = {
  background: string;
  foreground: string;
  surface: string;
  primary: string;
  muted: string;
  searchPanel: string;
  searchInput: string;
  searchButton: string;
  searchButtonText: string;
  findSection: string;
};

export type Theme = { colors: ThemeColors };

function makeTheme(colors: ThemeColors): Theme {
  return { colors };
}

export const themes = {
  blue: makeTheme({
    background: "#edf6ff",
    foreground: "#171717",
    surface: "#ffffff",
    primary: "#006aeb",
    muted: "#5c6f82",
    searchPanel: "#1a3052",
    searchInput: "#ffffff",
    searchButton: "#006aeb",
    searchButtonText: "#ffffff",
    findSection: "#f2f7f7",
  }),
  orange: makeTheme({
    background: "#fff4ed",
    foreground: "#171717",
    surface: "#ffffff",
    primary: "#ea580c",
    muted: "#5c6f82",
    searchPanel: "#7c2d12",
    searchInput: "#ffffff",
    searchButton: "#ea580c",
    searchButtonText: "#ffffff",
    findSection: "#f2f7f7",
  }),
  green: makeTheme({
    background: "#ecfdf5",
    foreground: "#171717",
    surface: "#ffffff",
    primary: "#16a34a",
    muted: "#5c7268",
    searchPanel: "#14532d",
    searchInput: "#ffffff",
    searchButton: "#16a34a",
    searchButtonText: "#ffffff",
    findSection: "#f2f7f7",
  }),
  purple: makeTheme({
    background: "#f5f3ff",
    foreground: "#171717",
    surface: "#ffffff",
    primary: "#7c3aed",
    muted: "#6b6280",
    searchPanel: "#4c1d95",
    searchInput: "#ffffff",
    searchButton: "#7c3aed",
    searchButtonText: "#ffffff",
    findSection: "#f2f7f7",
  }),
  red: makeTheme({
    background: "#fef2f2",
    foreground: "#171717",
    surface: "#ffffff",
    primary: "#dc2626",
    muted: "#7f6b6b",
    searchPanel: "#7f1d1d",
    searchInput: "#ffffff",
    searchButton: "#dc2626",
    searchButtonText: "#ffffff",
    findSection: "#f2f7f7",
  }),
  teal: makeTheme({
    background: "#f0fdfa",
    foreground: "#171717",
    surface: "#ffffff",
    primary: "#0d9488",
    muted: "#5c7a76",
    searchPanel: "#134e4a",
    searchInput: "#ffffff",
    searchButton: "#0d9488",
    searchButtonText: "#ffffff",
    findSection: "#f2f7f7",
  }),
  pink: makeTheme({
    background: "#fdf2f8",
    foreground: "#171717",
    surface: "#ffffff",
    primary: "#db2777",
    muted: "#7a6672",
    searchPanel: "#831843",
    searchInput: "#ffffff",
    searchButton: "#db2777",
    searchButtonText: "#ffffff",
    findSection: "#f2f7f7",
  }),
  amber: makeTheme({
    background: "#fffbeb",
    foreground: "#171717",
    surface: "#ffffff",
    primary: "#d97706",
    muted: "#7a7060",
    searchPanel: "#78350f",
    searchInput: "#ffffff",
    searchButton: "#d97706",
    searchButtonText: "#ffffff",
    findSection: "#f2f7f7",
  }),
  indigo: makeTheme({
    background: "#eef2ff",
    foreground: "#171717",
    surface: "#ffffff",
    primary: "#4f46e5",
    muted: "#5c6282",
    searchPanel: "#312e81",
    searchInput: "#ffffff",
    searchButton: "#4f46e5",
    searchButtonText: "#ffffff",
    findSection: "#f2f7f7",
  }),
  slate: makeTheme({
    background: "#f8fafc",
    foreground: "#0f172a",
    surface: "#ffffff",
    primary: "#475569",
    muted: "#64748b",
    searchPanel: "#1e293b",
    searchInput: "#ffffff",
    searchButton: "#334155",
    searchButtonText: "#ffffff",
    findSection: "#f1f5f9",
  }),
} as const;

export type ThemeName = keyof typeof themes;

export const themeOptions: { id: ThemeName; label: string }[] = [
  { id: "blue", label: "Blue" },
  { id: "orange", label: "Orange" },
  { id: "green", label: "Green" },
  { id: "purple", label: "Purple" },
  { id: "red", label: "Red" },
  { id: "teal", label: "Teal" },
  { id: "pink", label: "Pink" },
  { id: "amber", label: "Amber" },
  { id: "indigo", label: "Indigo" },
  { id: "slate", label: "Slate" },
];

export const defaultThemeName: ThemeName = "blue";
const STORAGE_KEY = "internet-ke-theme";

export const THEME_CHANGE_EVENT = "internet-ke-theme-change";

export function selectTheme(themeName: ThemeName): void {
  if (typeof document === "undefined") return;
  applyThemeToElement(document.documentElement, themeName);
  persistThemeName(themeName);
  window.dispatchEvent(
    new CustomEvent<ThemeName>(THEME_CHANGE_EVENT, { detail: themeName }),
  );
}

export function isThemeName(value: string): value is ThemeName {
  return value in themes;
}

export function getTheme(name?: string): Theme {
  const key = (name ?? process.env.NEXT_PUBLIC_THEME ?? defaultThemeName) as string;
  return themes[isThemeName(key) ? key : defaultThemeName];
}

export function getStoredThemeName(): ThemeName | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored && isThemeName(stored) ? stored : null;
}

export function themeCssVars({ colors }: Theme): React.CSSProperties {
  return {
    "--background": colors.background,
    "--foreground": colors.foreground,
    "--surface": colors.surface,
    "--primary": colors.primary,
    "--muted": colors.muted,
    "--search-panel": colors.searchPanel,
    "--search-input": colors.searchInput,
    "--search-button": colors.searchButton,
    "--search-button-text": colors.searchButtonText,
    "--find-section": colors.findSection,
  } as React.CSSProperties;
}

export function applyThemeToElement(
  element: HTMLElement,
  themeName: ThemeName,
): void {
  const vars = themeCssVars(themes[themeName]);
  for (const [key, value] of Object.entries(vars)) {
    if (typeof value === "string") {
      element.style.setProperty(key, value);
    }
  }
  element.dataset.theme = themeName;
}

export function persistThemeName(themeName: ThemeName): void {
  localStorage.setItem(STORAGE_KEY, themeName);
}

/** SSR / build default — override with hamburger menu at runtime */
export const theme = getTheme();
