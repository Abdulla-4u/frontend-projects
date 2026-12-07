import { motion } from "motion/react";
import type { Movie } from "../../api/movieApi";

type MovieOverviewProps = {
  movie: Movie;
};

export default function MovieOverview({
  movie,
}: MovieOverviewProps) {
  if (movie.Plot === "N/A") return null;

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
          The Story
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-white">
          Overview
        </h2>
      </div>

      <p className="max-w-4xl text-sm leading-8 text-zinc-400 sm:text-base">
        {movie.Plot}
      </p>
    </motion.section>
  );
}
