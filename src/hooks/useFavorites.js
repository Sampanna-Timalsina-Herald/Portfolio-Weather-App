'use client';

import { useState, useCallback } from 'react';
import useLocalStorage from './useLocalStorage';

const useFavorites = () => {
  const [favorites, setFavorites, isLoading] = useLocalStorage('favorites', []);
  const [error, setError] = useState(null);

  const addFavorite = useCallback(
    (city) => {
      try {
        if (!favorites.includes(city)) {
          setFavorites([city, ...favorites]);
        }
      } catch (err) {
        setError(err.message);
      }
    },
    [favorites, setFavorites]
  );

  const removeFavorite = useCallback(
    (city) => {
      try {
        setFavorites(favorites.filter((fav) => fav !== city));
      } catch (err) {
        setError(err.message);
      }
    },
    [favorites, setFavorites]
  );

  const isFavorite = useCallback((city) => favorites.includes(city), [favorites]);

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    isLoading,
    error,
  };
};

export default useFavorites;
