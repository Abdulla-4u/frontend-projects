import { Link } from "react-router-dom";
import { Heart, Search } from "lucide-react";
import { motion } from "motion/react";

import { useFavoritesStore } from "../../../stores/favoritesStore";
import FavoriteMovieCard from "../components/FavoriteMovieCard";

export default function FavoritesPage() {
  const favorites = useFavoritesStore((state) => state.favorites);

  return (
    <main className="min-h-screen pb-24 pt-32">
      <div className="page-container">
        {/* Page heading */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="mb-3 flex items-center gap-2 text-brand">
            <Heart size={17} className="fill-current" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              Your collection
            </span>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                My Favorites
              </h1>

              <p className="mt-2 text-sm text-zinc-400">
                Your personal collection of movies you love.
              </p>
            </div>

            <span className="text-sm text-zinc-500">
              {favorites.length} {favorites.length === 1 ? "movie" : "movies"}
            </span>
          </div>
        </motion.div>

        {/* Empty state */}
        {favorites.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex min-h-100 flex-col items-center justify-center rounded-2xl border border-white/[0.07] bg-surface/50 px-6 text-center"
          >
            <div className="mb-6 flex size-16 items-center justify-center rounded-2xl border border-brand/20 bg-brand/10 text-brand">
              <Heart size={28} />
            </div>

            <h2 className="text-xl font-semibold text-white">
              Your collection is empty
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-400">
              You haven't added any favorites yet. Explore movies and save the
              ones you love.
            </p>

            <Link
              to="/explore"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand/85"
            >
              <Search size={16} />
              Explore Movies
            </Link>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6"
          >
            {favorites.map((movie) => (
              <FavoriteMovieCard key={movie.imdbID} movie={movie} />
            ))}
          </motion.div>
        )}
      </div>
    </main>
  );
}
