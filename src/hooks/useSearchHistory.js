'use client';

import { useState, useCallback } from 'react';
import useLocalStorage from './useLocalStorage';

const useSearchHistory = () => {
  const [history, setHistory, isLoading] = useLocalStorage('searchHistory', []);
  const [error, setError] = useState(null);

  const addToHistory = useCallback(
    (city) => {
      try {
        const filtered = history.filter((h) => h !== city);
        setHistory([city, ...filtered.slice(0, 9)]);
      } catch (err) {
        setError(err.message);
      }
    },
    [history, setHistory]
  );

  const clearHistory = useCallback(() => {
    try {
      setHistory([]);
    } catch (err) {
      setError(err.message);
    }
  }, [setHistory]);

  return { history, addToHistory, clearHistory, isLoading, error };
};

export default useSearchHistory;
