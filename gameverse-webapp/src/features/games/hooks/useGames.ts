import { useQuery } from "@tanstack/react-query";

import { getGames } from "../api/game.api";
import { gameKeys } from "../api/game.keys";

import type { RawgGamesParams } from "../../../types/rawg";

interface UseGamesOptions {
  enabled?: boolean;
  staleTime?: number;
}

export function useGames(
  params: RawgGamesParams = {},
  options: UseGamesOptions = {},
) {
  return useQuery({
    queryKey: gameKeys.list(params),
    queryFn: ({ signal }) => getGames(params, signal),
    enabled: options.enabled ?? true,
    ...(options.staleTime !== undefined && {
      staleTime: options.staleTime,
    }),
  });
}