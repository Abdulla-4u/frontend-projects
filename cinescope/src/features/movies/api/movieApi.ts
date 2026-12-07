import { omdbApi } from "../../../lib/axios";

export type Movie = {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Actors: string;
  Plot: string;
  Poster: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  Writer: string;
  Language: string;
  Country: string;
  Awards: string;
  Response: "True" | "False";
  Error?: string;
};

export async function getMovieById(imdbID: string): Promise<Movie> {
  const { data } = await omdbApi.get<Movie>("/", {
    params: {
      i: imdbID,
      plot: "full",
    },
  });

  if (data.Response === "False") {
    throw new Error(data.Error || "Unable to fetch movie details.");
  }

  return data;
}
