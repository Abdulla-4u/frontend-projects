import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import type { MovieSearchResult } from "../api/exploreApi";
import MoviePoster from "../../movies/components/MoviePoster";

type MovieCardProps = {
  movie: MovieSearchResult;
};

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <motion.article
      layout
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 24,
      }}
      className="group min-w-0"
    >
      <Link
        to={`/movie/${movie.imdbID}`}
        className="block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        aria-label={`View details for ${movie.Title}`}
      >
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-surface-elevated transition-[border-color,box-shadow] duration-300 group-hover:border-white/25 group-hover:shadow-xl group-hover:shadow-black/30">
          <MoviePoster
            src={movie.Poster}
            alt={`${movie.Title} poster`}
            className="aspect-2/3 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />

          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/0 to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-100" />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-between p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-white">
              View details
            </span>

            <span className="flex size-8 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md">
              <ArrowUpRight size={15} />
            </span>
          </div>
        </div>

        <div className="mt-3 min-w-0">
          <h2 className="h-5 truncate text-sm font-semibold leading-5 text-zinc-300 transition-colors duration-300 group-hover:text-white sm:text-base">
            {movie.Title}
          </h2>

          <div className="mt-1.5 flex h-4 items-center gap-2 text-xs text-zinc-500">
            <span>{movie.Year}</span>
            <span className="size-1 shrink-0 rounded-full bg-zinc-700" />
            <span className="capitalize">{movie.Type}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
