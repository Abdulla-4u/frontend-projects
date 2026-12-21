import { Link } from "react-router";
import { ArrowRight, Heart } from "lucide-react";

import useFavoritesStore from "../../../stores/favoritesStore";
import GameCard from "../../../components/ui/GameCard";

export default function FavoritesPage() {
  const favorites = useFavoritesStore((state) => state.favorites);

  return (
    <section className="space-y-7 pb-12 sm:space-y-8">
      {/* Page heading */}
      <header>
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            My Favorites
          </h1>
        </div>

        <p className="mt-2 text-sm leading-6 text-zinc-400">
          Your personal collection of games worth playing.
        </p>
      </header>

      {favorites.length === 0 ? (
        /* Empty state */
        <div className="flex min-h-95 flex-col items-center justify-center rounded-2xl border border-white/[0.07] bg-surface px-5 py-12 text-center">
          <div className="flex size-16 items-center justify-center rounded-2xl border border-white/[0.07] bg-white/3">
            <Heart size={28} className="text-zinc-500" />
          </div>

          <h2 className="mt-6 text-xl font-semibold text-white">
            No favorites yet
          </h2>

          <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">
            Discover games you love and save them here. Your collection
            will be waiting for you.
          </p>

          <Link
            to="/discover"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
          >
            Explore games
            <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <>
          {/* Collection summary */}
          <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
            <p className="text-sm text-zinc-400">
              <span className="font-medium text-white tabular-nums">
                {favorites.length}
              </span>{" "}
              saved {favorites.length === 1 ? "game" : "games"}
            </p>
          </div>

          {/* Games grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
            {favorites.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
