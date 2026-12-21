import { useQuery } from "@tanstack/react-query";
import { getGenres } from "../api/genre.api";

export default function useGenres() {
  return useQuery({
    queryKey: ["genres"],
    queryFn: ({ signal }) => getGenres(signal),
    staleTime: 30 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
    retry: 1,
  });
}
