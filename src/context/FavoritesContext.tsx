import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import type { Job } from "../types/job";

interface FavoritesContextValue {
  favorites: Job[];
  isFavorite: (guid: string) => boolean;
  toggleFavorite: (job: Job) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useLocalStorage<Job[]>("favorites", []);

  const isFavorite = (guid: string) => favorites.some((j) => j.guid === guid);

  const toggleFavorite = (job: Job) => {
    setFavorites((prev) =>
      prev.some((j) => j.guid === job.guid)
        ? prev.filter((j) => j.guid !== job.guid)
        : [job, ...prev]
    );
  };

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used inside FavoritesProvider");
  return ctx;
}