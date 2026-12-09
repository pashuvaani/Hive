import React, { useEffect, useState } from 'react';
import { ThemeContext } from './theme';

const THEME_STORAGE_KEY = 'hive-theme-mode';

export function ThemeProvider({ children }) {
  // Always start in white ('light') mode by default after the intro
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.style.colorScheme = theme;
    try {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
