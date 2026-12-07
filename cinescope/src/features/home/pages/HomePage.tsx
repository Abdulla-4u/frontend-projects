import { useMovieDetails } from "../../movies/hooks/useMovieDetails";
import FeaturedMovie from "../components/FeaturedMovie";
import PopularMovies from "../components/PopularMovies";

const HomePage = () => {
  const {
    data: featuredMovie,
    isPending,
    isError,
    error,
  } = useMovieDetails("tt4574334");

  if (isPending) {
    return (
      <div className="page-container flex min-h-140 items-center">
        <div className="h-80 w-full animate-pulse rounded-xl bg-surface" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="page-container py-20 text-center">
        <p className="text-muted">
          {error.message || "Something went wrong loading the featured movie."}
        </p>
      </div>
    );
  }

  if (!featuredMovie) return null;

  return (
    <div>
      <FeaturedMovie movie={featuredMovie} />
      <PopularMovies />
    </div>
  );
};

export default HomePage;
