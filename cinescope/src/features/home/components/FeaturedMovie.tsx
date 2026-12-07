import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Info, Play, Star } from "lucide-react";

import type { Movie } from "../../movies/api/movieApi";

type FeaturedMovieProps = {
  movie: Movie;
};

export default function FeaturedMovie({ movie }: FeaturedMovieProps) {
  const rating = Number(movie.imdbRating);
  const hasRating = Number.isFinite(rating) && rating > 0;

  return (
    <section className="relative isolate flex min-h-170 items-center overflow-hidden bg-background pt-24 sm:min-h-185">
      {/* Cinematic hero background */}
      <div className="absolute inset-0 -z-30 overflow-hidden">
        <img
          src="/images/stranger-things.webp"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="h-full w-full scale-105 object-cover object-[60%_center] md:object-center"
        />
      </div>

      {/* Overall dark overlay */}
      <div className="absolute inset-0 -z-20 bg-black/20" />

      {/* Left-side gradient for text readability */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-background/95 via-background/65 to-background/10" />

      {/* Top gradient behind transparent navbar */}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-background/55 via-transparent to-transparent" />

      {/* Bottom gradient blending into the next se ction */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-linear-to-t from-background via-background/60 to-transparent" />

      <div className="page-container relative z-10 flex w-full items-center pb-28 pt-16 sm:pb-36">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          {/* Movie metadata */}
          <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-white/75 sm:text-sm">
            <span className="rounded-sm bg-brand px-2 py-1 text-white">
              CineScope Pick
            </span>

            <span>{movie.Year}</span>

            {movie.Runtime !== "N/A" && (
              <>
                <span className="size-1 rounded-full bg-white/50" />
                <span>{movie.Runtime}</span>
              </>
            )}
          </div>

          {/* Title */}
          <h1 className="font-display text-6xl leading-[0.9] tracking-wide text-white sm:text-7xl md:text-8xl lg:text-9xl">
            {movie.Title}
          </h1>

          {/* Genre and rating */}
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
            <span className="text-white/70">{movie.Genre}</span>

            {hasRating && (
              <span className="flex items-center gap-1.5 font-semibold text-yellow-400">
                <Star className="size-4 fill-current" />
                {movie.imdbRating}
                <span className="font-normal text-white/50">/10 IMDb</span>
              </span>
            )}
          </div>

          {/* Description */}
          <p className="mt-5 line-clamp-3 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
            {movie.Plot}
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to={`/movie/${movie.imdbID}`}
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-hover hover:shadow-lg hover:shadow-brand/20"
            >
              <Info className="size-4" />
              View Details
            </Link>

            <Link
              to="/explore"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              <Play className="size-4 fill-current" />
              Explore Movies
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom fade into the next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />
    </section>
  );
}
