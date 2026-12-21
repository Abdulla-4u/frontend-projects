import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { RawgGame } from "../types/rawg";

interface FavoritesState {
  favorites: RawgGame[];
  addFavorite: (game: RawgGame) => void;
  removeFavorite: (gameId: number) => void;
  isFavorite: (gameId: number) => boolean;
  toggleFavorite: (game: RawgGame) => void;
}

const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (game) =>
        set((state) => ({
          favorites: state.favorites.some(
            (item) => item.id === game.id,
          )
            ? state.favorites
            : [...state.favorites, game],
        })),

      removeFavorite: (gameId) =>
        set((state) => ({
          favorites: state.favorites.filter(
            (game) => game.id !== gameId,
          ),
        })),

      isFavorite: (gameId) =>
        get().favorites.some((game) => game.id === gameId),

      toggleFavorite: (game) => {
        const exists = get().favorites.some(
          (item) => item.id === game.id,
        );

        if (exists) {
          get().removeFavorite(game.id);
        } else {
          get().addFavorite(game);
        }
      },
    }),
    {
      name: "gameverse-favorites",
    },
  ),
);

export default useFavoritesStore;
