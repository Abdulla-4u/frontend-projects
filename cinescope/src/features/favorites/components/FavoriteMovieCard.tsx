import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import MoviePoster from "../../movies/components/MoviePoster";
import FavoriteButton from "./FavoriteButton";
import type { FavoriteMovie } from "../../../stores/favoritesStore";

type FavoriteMovieCardProps = {
  movie: FavoriteMovie;
};

export default function FavoriteMovieCard({
  movie,
}: FavoriteMovieCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group relative min-w-0"
    >
      <Link
        to={`/movie/${movie.imdbID}`}
        aria-label={`View details for ${movie.Title}`}
        className="block"
      >
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-surface-elevated transition-colors duration-300 group-hover:border-white/25">
          <MoviePoster
            src={movie.Poster}
            alt={`${movie.Title} poster`}
            className="aspect-2/3 transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />

          <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-linear-to-t from-black/70 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="flex size-8 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md">
              <ArrowUpRight size={16} />
            </span>
          </div>
        </div>

        <h3 className="mt-3 truncate text-sm font-semibold text-zinc-300 transition-colors group-hover:text-white">
          {movie.Title}
        </h3>

        <p className="mt-1 text-xs text-zinc-500">
          {movie.Year}
        </p>
      </Link>

      <FavoriteButton
        movie={movie}
        className="absolute right-2 top-2 size-9"
      />
    </motion.article>
  );
}
