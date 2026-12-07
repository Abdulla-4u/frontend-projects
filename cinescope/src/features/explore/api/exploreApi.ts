import { omdbApi } from "../../../lib/axios";
import type { Movie } from "../../movies/api/movieApi";

export type MovieSearchResult = Pick<
  Movie,
  "Title" | "Year" | "imdbID" | "Type" | "Poster"
>;

type SearchMoviesResponse = {
  Search?: MovieSearchResult[];
  totalResults?: string;
  Response: "True" | "False";
  Error?: string;
};

export type SearchMoviesParams = {
  query: string;
  type?: "movie" | "series" | "episode";
  year?: string;
  page?: number;
};

export type SearchMoviesResult = {
  movies: MovieSearchResult[];
  totalResults: number;
};

export async function searchMovies({
  query,
  type,
  year,
  page = 1,
}: SearchMoviesParams): Promise<SearchMoviesResult> {
  const { data } = await omdbApi.get<SearchMoviesResponse>("/", {
    params: {
      s: query,
      type: type || undefined,
      y: year || undefined,
      page,
    },
  });

  if (data.Response === "False") {
    if (data.Error === "Movie not found!") {
      return {
        movies: [],
        totalResults: 0,
      };
    }

    throw new Error(data.Error || "Unable to search movies.");
  }

  return {
    movies: data.Search ?? [],
    totalResults: Number(data.totalResults ?? 0),
  };
}
