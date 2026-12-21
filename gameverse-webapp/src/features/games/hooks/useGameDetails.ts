import { useQuery } from "@tanstack/react-query";

import { getGameDetails } from "../api/game.api";
import { gameKeys } from "../api/game.keys";

export function useGameDetails(slug: string) {
  return useQuery({
    queryKey: gameKeys.detail(slug),
    queryFn: ({ signal }) => getGameDetails(slug, signal),
    enabled: Boolean(slug),
  });
}
