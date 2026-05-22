import { useEffect, useState } from 'react';
import { ThemeContext, type ThemeMode } from '../ThemeContext';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const savedTheme = localStorage.getItem('app-theme') as ThemeMode;
    console.info('theme/useState/savedTheme', savedTheme);

    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)',
    ).matches;
    console.info('theme/useState/prefersDark', prefersDark);

    return prefersDark ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute('data-theme', theme);
    localStorage.setItem('app-theme', theme);
  }, [theme]);
  const toggleTheme = () => {
    setTheme((prev) => {
      console.info('theme/toggleTheme/prev: ', prev);
      return prev === 'dark' ? 'light' : 'dark';
    });
  };
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
