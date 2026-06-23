'use client';

import { useState, useEffect } from 'react';
import useLocalStorage from './useLocalStorage';

const useTheme = () => {
  const [theme, setThemeValue, isLoading] = useLocalStorage('theme', 'dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme, mounted]);

  const toggleTheme = () => {
    setThemeValue(theme === 'dark' ? 'light' : 'dark');
  };

  return { theme, toggleTheme, isLoading, mounted };
};

export default useTheme;
