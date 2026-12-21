import { useState } from "react";
import { RefreshCw } from "lucide-react";

import { useGames } from "../../games/hooks/useGames";
import SortDropdown from "../components/SortDropdown";
import PlatformDropdown from "../components/PlatformDropdown";
import type { GameView } from "../../../types/rawg";
import DisplayOptions from "../components/DisplayOptions";
import GameGridSkeleton from "../components/GameGridSkeleton";
import GameGrid from "../components/GameGrid";

export default function HomePage() {
  const [ordering, setOrdering] = useState("-added");
  const [platform, setPlatform] = useState("");
  const [view, setView] = useState<GameView>("grid");

  const { data, isLoading, isError, refetch, isRefetching } = useGames({
    page: 1,
    page_size: 18,
    ordering,
    ...(platform ? { platforms: platform } : {}),
  });

  return (
    <div className="space-y-6 sm:space-y-7">
      {/* Page Heading */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          New and trending
        </h1>

        <p className="mt-2 text-sm text-zinc-400 sm:text-base">
          Based on player counts and release date
        </p>
      </section>

      {/* Filters and Display Options */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <SortDropdown value={ordering} onChange={setOrdering} />
          <PlatformDropdown value={platform} onChange={setPlatform} />
        </div>

        <DisplayOptions view={view} onChange={setView} />
      </section>

      {/* Game Results */}
      {isLoading ? (
        <GameGridSkeleton view={view} />
      ) : isError ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.07] bg-surface px-5 py-12 text-center">
          <p className="font-medium text-white">Unable to load games.</p>

          <p className="mt-2 text-sm text-zinc-500">
            Something went wrong while fetching game data.
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            disabled={isRefetching}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/6 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={isRefetching ? "animate-spin" : ""}
            />
            Try again
          </button>
        </div>
      ) : data?.results.length ? (
        <GameGrid games={data.results} view={view} />
      ) : (
        <div className="rounded-xl border border-white/[0.07] bg-surface px-5 py-12 text-center">
          <p className="font-medium text-white">No games found.</p>

          <p className="mt-2 text-sm text-zinc-500">
            Try selecting another platform.
          </p>
        </div>
      )}
    </div>
  );
}
