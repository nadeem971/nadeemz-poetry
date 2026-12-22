import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { THEME_CONFIGS, applyThemeCssVariables } from '../data/themes';
import type { CategoryId, ThemeConfig, ThemeId } from '../types/poetry';

interface ThemeContextValue {
  activeThemeId: ThemeId;
  activeTheme: ThemeConfig;
  selectedCategory: CategoryId | null;
  setTheme: (themeId: ThemeId) => void;
  selectCategory: (categoryId: CategoryId | null) => void;
  resetToRoyal: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [activeThemeId, setActiveThemeId] = useState<ThemeId>('royal');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);

  const activeTheme = THEME_CONFIGS[activeThemeId];

  useEffect(() => {
    applyThemeCssVariables(activeTheme);
  }, [activeTheme]);

  const setTheme = useCallback((themeId: ThemeId) => {
    setActiveThemeId(themeId);
    if (themeId === 'royal') {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(themeId);
    }
  }, []);

  const selectCategory = useCallback((categoryId: CategoryId | null) => {
    setSelectedCategory(categoryId);
    setActiveThemeId(categoryId ?? 'royal');
  }, []);

  const resetToRoyal = useCallback(() => {
    setSelectedCategory(null);
    setActiveThemeId('royal');
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      activeThemeId,
      activeTheme,
      selectedCategory,
      setTheme,
      selectCategory,
      resetToRoyal,
    }),
    [activeThemeId, activeTheme, selectedCategory, setTheme, selectCategory, resetToRoyal]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function usePoetryTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('usePoetryTheme must be used inside ThemeProvider');
  }
  return ctx;
}
