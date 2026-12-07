import { useQuery } from "@tanstack/react-query";
import { getMovieById } from "../api/movieApi";

export function useMovieDetails(imdbID: string) {
  return useQuery({
    queryKey: ["movies", "details", imdbID],
    queryFn: () => getMovieById(imdbID),
    enabled: Boolean(imdbID),
  });
}
