import api from "../../../lib/axios";
import type { RawgNamedEntity } from "../../../types/rawg";

export interface RawgGenre extends RawgNamedEntity {
  games_count?: number;
  image_background?: string | null;
}

interface RawgGenresResponse {
  count: number;
  results: RawgGenre[];
}

export async function getGenres(signal?: AbortSignal): Promise<RawgGenre[]> {
  const { data } = await api.get<RawgGenresResponse>("/genres", {
    params: {
      page_size: 12,
    },
    signal,
  });

  return data.results;
}
