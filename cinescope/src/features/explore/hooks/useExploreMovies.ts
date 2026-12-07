import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  searchMovies,
  type SearchMoviesParams,
} from "../api/exploreApi";

export function useExploreMovies(params: SearchMoviesParams) {
  return useQuery({
    queryKey: ["movies", "search", params],
    queryFn: () => searchMovies(params),
    enabled: params.query.trim().length >= 2,
    staleTime: 5 * 60 * 1000,
    placeholderData: keepPreviousData,
  });
}
