import type { RawgGamesParams } from "../../../types/rawg";

export const gameKeys = {
  all: ["games"] as const,

  lists: () => [...gameKeys.all, "list"] as const,

  list: (params: RawgGamesParams) => [...gameKeys.lists(), params] as const,

  details: () => [...gameKeys.all, "detail"] as const,

  detail: (slug: string) => [...gameKeys.details(), slug] as const,
};
