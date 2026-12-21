import { useQuery } from "@tanstack/react-query";
import { getGameScreenshots } from "../api/game.api";

export default function useGameScreenshots(gameId?: number) {
  return useQuery({
    queryKey: ["games", "screenshots", gameId],
    queryFn: ({ signal }) => getGameScreenshots(gameId!, signal),
    enabled: Boolean(gameId),
    staleTime: 30 * 60 * 1000,
  });
}
