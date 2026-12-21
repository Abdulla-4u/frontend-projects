import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { RawgGame } from "../types/rawg";

interface CompareState {
  games: RawgGame[];
  addGame: (game: RawgGame) => void;
  removeGame: (gameId: number) => void;
  isInCompare: (gameId: number) => boolean;
  toggleCompare: (game: RawgGame) => void;
  clearCompare: () => void;
}

const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      games: [],

      addGame: (game) =>
        set((state) => {
          if (
            state.games.length >= 4 ||
            state.games.some((item) => item.id === game.id)
          ) {
            return state;
          }

          return { games: [...state.games, game] };
        }),

      removeGame: (gameId) =>
        set((state) => ({
          games: state.games.filter((game) => game.id !== gameId),
        })),

      isInCompare: (gameId) =>
        get().games.some((game) => game.id === gameId),

      toggleCompare: (game) => {
        const exists = get().isInCompare(game.id);

        if (exists) {
          get().removeGame(game.id);
        } else {
          get().addGame(game);
        }
      },

      clearCompare: () => set({ games: [] }),
    }),
    {
      name: "gameverse-compare",
    },
  ),
);

export default useCompareStore;
