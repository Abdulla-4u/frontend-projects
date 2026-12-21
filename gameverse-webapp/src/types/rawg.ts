export interface RawgNamedEntity {
  id: number;
  name: string;
  slug: string;
}

export interface RawgGamePlatform {
  platform: RawgNamedEntity;
  released_at?: string | null;
  requirements?: {
    minimum?: string | null;
    recommended?: string | null;
  } | null;
}

export interface RawgGame {
  id: number;
  slug: string;
  name: string;
  released?: string | null;
  background_image?: string | null;
  rating?: number;
  rating_top?: number;
  ratings_count?: number;
  metacritic?: number | null;
  playtime?: number;
  genres?: RawgNamedEntity[];
  platforms?: RawgGamePlatform[];
}

export interface RawgGameDetails extends RawgGame {
  description?: string;
  description_raw?: string;
  website?: string;
  developers?: RawgNamedEntity[];
  publishers?: RawgNamedEntity[];
  esrb_rating?: RawgNamedEntity | null;
  background_image_additional?: string | null;
}

export interface RawgPaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface RawgGamesParams {
  page?: number;
  page_size?: number;
  search?: string;
  genres?: string;
  platforms?: string;
  dates?: string;
  metacritic?: string;
  ordering?: string;
}

export interface RawgGenre extends RawgNamedEntity {
  games_count?: number;
  image_background?: string | null;
}

export interface RawgScreenshot {
  id: number;
  image: string;
  width: number;
  height: number;
}

export type GameView = "grid" | "list";