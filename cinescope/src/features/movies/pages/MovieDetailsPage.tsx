import { useParams } from "react-router-dom";

import { useMovieDetails } from "../hooks/useMovieDetails";

import MovieDetailsHero from "../components/details/MovieDetailsHero";
import MovieOverview from "../components/details/MovieOverview";
import MovieCredits from "../components/details/MovieCredits";
import MovieDetailsSkeleton from "../components/details/MovieDetailsSkeleton";
import MovieDetailsError from "../components/details/MovieDetailsError";

const MovieDetailsPage = ()=> {
  const { imdbID } = useParams<{ imdbID: string }>();

  const {
    data: movie,
    isLoading,
    isError,
    error,
  } = useMovieDetails(imdbID ?? "");

  if (isLoading) {
    return <MovieDetailsSkeleton />;
  }

  if (isError || !movie) {
    return (
      <MovieDetailsError
        message={
          error instanceof Error
            ? error.message
            : "We couldn't find the movie you're looking for."
        }
      />
    );
  }

  return (
    <main className="min-h-screen pb-24">
      <MovieDetailsHero movie={movie} />

      <div className="page-container">
        <MovieOverview movie={movie} />

        <div className="border-t border-white/[0.07]" />

        <MovieCredits movie={movie} />
      </div>
    </main>
  );
}

export default MovieDetailsPage;