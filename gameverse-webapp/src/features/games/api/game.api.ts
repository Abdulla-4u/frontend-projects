import api from "../../../lib/axios";
import type {
  RawgGame,
  RawgGameDetails,
  RawgGamesParams,
  RawgPaginatedResponse,
  RawgScreenshot,
} from "../../../types/rawg";

export async function getGames(
  params: RawgGamesParams = {},
  signal?: AbortSignal,
): Promise<RawgPaginatedResponse<RawgGame>> {
  
  const { data } = await api.get("/games", {
    params,
    signal,
  });

  return data;
}

export async function getGameDetails(
  slug: string,
  signal?: AbortSignal,
): Promise<RawgGameDetails> {
  const { data } = await api.get(`/games/${slug}`, {
    signal,
  });

  return data;
}

export const getGameScreenshots = async (
  gameId: number,
  signal?: AbortSignal,
): Promise<RawgScreenshot[]> => {
  const { data } = await api.get(`/games/${gameId}/screenshots`, {
    params: { page_size: 12 },
    signal,
  });

  return data.results;
};
