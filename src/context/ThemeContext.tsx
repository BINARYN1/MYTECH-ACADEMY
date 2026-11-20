import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'dark' | 'light';
type PerformanceMode = 'high' | 'eco';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  performanceMode: PerformanceMode;
  togglePerformanceMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('mytech_theme') as Theme) || 'dark';
  });

  const [performanceMode, setPerformanceMode] = useState<PerformanceMode>(() => {
    return (localStorage.getItem('mytech_perf') as PerformanceMode) || 'high';
  });

  useEffect(() => {
    localStorage.setItem('mytech_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('mytech_perf', performanceMode);
  }, [performanceMode]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const togglePerformanceMode = () => {
    setPerformanceMode(prev => (prev === 'high' ? 'eco' : 'high'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, performanceMode, togglePerformanceMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};
