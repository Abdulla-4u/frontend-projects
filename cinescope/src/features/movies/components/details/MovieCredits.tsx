import { motion } from "motion/react";
import type { Movie } from "../../api/movieApi";
import MovieDetailItem from "./MovieDetailItem";

type MovieCreditsProps = {
  movie: Movie;
};

export default function MovieCredits({
  movie,
}: MovieCreditsProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="section-spacing"
    >
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
          Behind the scenes
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-white">
          Movie Details
        </h2>
      </div>

      <div className="grid gap-6 rounded-2xl border border-white/8 bg-white/2.5 p-6 sm:grid-cols-2 lg:grid-cols-3">
        <MovieDetailItem
          label="Director"
          value={movie.Director}
        />

        <MovieDetailItem
          label="Writer"
          value={movie.Writer}
        />

        <MovieDetailItem
          label="Release Date"
          value={movie.Released}
        />

        <MovieDetailItem
          label="Actors"
          value={movie.Actors}
        />

        <MovieDetailItem
          label="Language"
          value={movie.Language}
        />

        <MovieDetailItem
          label="Country"
          value={movie.Country}
        />

        <MovieDetailItem
          label="Awards"
          value={movie.Awards}
        />

        <MovieDetailItem
          label="IMDb Votes"
          value={movie.imdbVotes}
        />
      </div>
    </motion.section>
  );
}
