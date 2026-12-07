import { AnimatePresence } from "motion/react";
import type { MovieSearchResult } from "../api/exploreApi";
import MovieCard from "./MovieCard";

type MovieGridProps = {
  movies: MovieSearchResult[];
};

export default function MovieGrid({ movies }: MovieGridProps) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
      <AnimatePresence mode="popLayout">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </AnimatePresence>
    </div>
  );
}
