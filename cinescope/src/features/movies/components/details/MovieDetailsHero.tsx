import { motion } from "motion/react";
import { ArrowLeft, CalendarDays, Clock3, Star } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import type { Movie } from "../../api/movieApi";
import MoviePoster from "../MoviePoster";
import FavoriteButton from "../../../favorites/components/FavoriteButton";
import { useState } from "react";

type MovieDetailsHeroProps = {
  movie: Movie;
};

export default function MovieDetailsHero({ movie }: MovieDetailsHeroProps) {

  const hasPoster = movie.Poster && movie.Poster !== "N/A";
  const genres = movie.Genre && movie.Genre !== "N/A"
               ? movie.Genre.split(",").map((genre) => genre.trim()) : [];
  const [isPlotExpanded, setIsPlotExpanded] = useState(false);  

  const navigate = useNavigate();
  const location = useLocation();

  const handleGoBack = () => {
    if (location.key === "default") {
      navigate("/explore");
      return;
    }

    navigate(-1);
  };

  return (
    <section className="relative isolate overflow-hidden">
      {/* Cinematic poster artwork */}
      {hasPoster && (
        <div className="absolute inset-0 -z-30 overflow-hidden">
          <img
            src={movie.Poster}
            alt=""
            aria-hidden="true"
            className="h-full w-full scale-110 object-cover object-center opacity-60 blur-[1px]"
          />
        </div>
      )}

      {/* Dark cinematic overlays */}
      <div className="absolute inset-0 -z-20 bg-black/45" />

      {/* Left-to-right text protection */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-background/95 via-background/80 to-background/45" />

      {/* Top cinematic fade */}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-background/50 via-transparent to-transparent" />

      {/* Bottom section transition */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56 bg-linear-to-t from-background via-background/70 to-transparent" />

      <div className="page-container pb-16 pt-28 sm:pb-24 sm:pt-28">
        <button
          type="button"
          onClick={handleGoBack}
          className="mb-10 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <div className="grid items-center gap-10 md:grid-cols-[280px_minmax(0,1fr)] lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16">
          {/* Poster */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mx-auto w-full max-w-70 lg:max-w-85"
          >
            <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/50">
              <MoviePoster
                src={movie.Poster}
                alt={`${movie.Title} poster`}
                className="aspect-2/3"
              />
            </div>
          </motion.div>

          {/* Movie information */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.12,
              ease: "easeOut",
            }}
            className="min-w-0"
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand">
              CineScope Original Discovery
            </p>

            <h1 className="font-display text-5xl uppercase leading-[0.95] tracking-wide text-white sm:text-6xl lg:text-7xl">
              {movie.Title}
            </h1>

            {/* Metadata */}
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm text-zinc-400">
              {movie.Year !== "N/A" && (
                <span className="flex items-center gap-2">
                  <CalendarDays size={15} />
                  {movie.Year}
                </span>
              )}

              {movie.Runtime !== "N/A" && (
                <span className="flex items-center gap-2">
                  <Clock3 size={15} />
                  {movie.Runtime}
                </span>
              )}

              {movie.Rated !== "N/A" && (
                <span className="rounded border border-white/15 px-2 py-1 text-xs">
                  {movie.Rated}
                </span>
              )}
            </div>

            {/* IMDb rating */}
            {movie.imdbRating !== "N/A" && (
              <div className="mt-7 inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-md">
                <Star size={23} className="fill-yellow-400 text-yellow-400" />
                <div>
                  <p className="text-lg font-bold text-white">
                    {movie.imdbRating}
                    <span className="ml-1 text-xs font-normal text-zinc-500">
                      / 10
                    </span>
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                    IMDb Rating
                  </p>
                </div>
              </div>
            )}

            {/* Favorite action */}
            <div className="mt-6">
              <FavoriteButton
                movie={{
                  imdbID: movie.imdbID,
                  Title: movie.Title,
                  Year: movie.Year,
                  Poster: movie.Poster,
                  Type: movie.Type,
                }}
                className="size-11"
              />
            </div>

            {/* Genres */}
            {genres.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-2">
                {genres.map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full border border-white/10 bg-white/4 px-3 py-1.5 text-xs text-zinc-300"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            )}

           
            {/* Plot */}
            {movie.Plot !== "N/A" && (
              <div className="mt-8 max-w-2xl">
                <motion.div
                  initial={false}
                  animate={{
                    height: isPlotExpanded ? "auto" : "7rem",
                  }}
                  transition={{
                    height: {
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                  className="overflow-hidden"
                >
                  <p className="text-sm leading-7 text-zinc-400 sm:text-base">
                    {movie.Plot}
                  </p>
                </motion.div>

                <motion.button
                  type="button"
                  onClick={() => setIsPlotExpanded((prev) => !prev)}
                  whileTap={{ scale: 0.97 }}
                  className="mt-2 text-sm font-semibold text-brand transition-colors duration-200 hover:text-brand/80"
                  aria-expanded={isPlotExpanded}
                >
                  {isPlotExpanded ? "...less" : "...more"}
                </motion.button>
              </div>
            )}

          </motion.div>
        </div>
      </div>
    </section>
  );
}
