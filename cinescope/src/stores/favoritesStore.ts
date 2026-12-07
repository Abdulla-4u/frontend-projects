import { create } from "zustand";
import { persist } from "zustand/middleware";

export type FavoriteMovie = {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type: string;
};

type FavoritesState = {
  favorites: FavoriteMovie[];
  addFavorite: (movie: FavoriteMovie) => void;
  removeFavorite: (imdbID: string) => void;
  toggleFavorite: (movie: FavoriteMovie) => void;
  isFavorite: (imdbID: string) => boolean;
};

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (movie) =>
        set((state) => ({
          favorites: state.favorites.some(
            (item) => item.imdbID === movie.imdbID,
          )
            ? state.favorites
            : [...state.favorites, movie],
        })),

      removeFavorite: (imdbID) =>
        set((state) => ({
          favorites: state.favorites.filter(
            (movie) => movie.imdbID !== imdbID,
          ),
        })),

      toggleFavorite: (movie) => {
        const exists = get().isFavorite(movie.imdbID);

        if (exists) {
          get().removeFavorite(movie.imdbID);
        } else {
          get().addFavorite(movie);
        }
      },

      isFavorite: (imdbID) =>
        get().favorites.some((movie) => movie.imdbID === imdbID),
    }),
    {
      name: "cinescope-favorites",
    },
  ),
);
