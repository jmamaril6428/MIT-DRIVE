import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SITES } from '@/src/data/sites';

const STORAGE_KEY = '@pangasinan/favorites';

interface FavoritesContextValue {
  favoriteIds: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  isLoaded: boolean;
}

const FavoritesContext = createContext<FavoritesContextValue>({
  favoriteIds: [],
  isFavorite: () => false,
  toggleFavorite: () => {},
  addFavorite: () => {},
  removeFavorite: () => {},
  isLoaded: false,
});

export const useFavorites = () => useContext(FavoritesContext);

const validIds = new Set(SITES.map((s) => s.id));

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const idsRef = useRef(favoriteIds);
  idsRef.current = favoriteIds;

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed: unknown = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setFavoriteIds(parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id)));
          }
        }
      } catch {
        // ignore
      } finally {
        setIsLoaded(true);
      }
    })();
  }, []);

  const persist = useCallback((ids: string[]) => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(ids)).catch(() => {});
  }, []);

  const isFavorite = useCallback((id: string) => idsRef.current.includes(id), []);

  const addFavorite = useCallback(
    (id: string) => {
      if (!validIds.has(id)) return;
      setFavoriteIds((prev) => {
        if (prev.includes(id)) return prev;
        const next = [id, ...prev];
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const removeFavorite = useCallback(
    (id: string) => {
      setFavoriteIds((prev) => {
        const next = prev.filter((fid) => fid !== id);
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const toggleFavorite = useCallback(
    (id: string) => {
      if (idsRef.current.includes(id)) {
        removeFavorite(id);
      } else {
        addFavorite(id);
      }
    },
    [addFavorite, removeFavorite],
  );

  return (
    <FavoritesContext.Provider value={{ favoriteIds, isFavorite, toggleFavorite, addFavorite, removeFavorite, isLoaded }}>
      {children}
    </FavoritesContext.Provider>
  );
};
