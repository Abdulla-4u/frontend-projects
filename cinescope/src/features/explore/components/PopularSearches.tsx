import { useQueries } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

import { getMovieById } from "../../movies/api/movieApi";
import MoviePoster from "../../movies/components/MoviePoster";
import { popularMovies } from "../../home/data/popularMovies";

export default function PopularSearches() {
  const movieQueries = useQueries({
    queries: popularMovies.map((movie) => ({
      queryKey: ["movies", "details", movie.imdbID],
      queryFn: () => getMovieById(movie.imdbID),
      staleTime: 30 * 60 * 1000,
    })),
  });

  const isLoading = movieQueries.some((query) => query.isPending);

  return (
    <section>
      <h2 className="mb-6 text-lg font-semibold text-white sm:text-xl">
        Popular Searches
      </h2>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {popularMovies.map((movie) => (
            <div key={movie.imdbID}>
              <div className="relative aspect-2/3 overflow-hidden rounded-xl bg-surface-elevated">
                <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/[0.07] to-transparent" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
          {movieQueries.map((query) => {
            const movie = query.data;

            if (query.isError || !movie) return null;

            return (
              <motion.article
                key={movie.imdbID}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                className="group min-w-0"
              >
                <Link
                  to={`/movie/${movie.imdbID}`}
                  className="block"
                  aria-label={`View details for ${movie.Title}`}
                >
                  <MoviePoster
                    src={movie.Poster}
                    alt={`${movie.Title} poster`}
                    className="aspect-2/3 rounded-xl border border-white/10"
                  />

                  <h3 className="mt-3 truncate text-sm font-medium text-zinc-300 transition-colors group-hover:text-white">
                    {movie.Title}
                  </h3>

                  <p className="mt-1 text-xs text-zinc-500">
                    {movie.Year}
                  </p>
                </Link>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
}
