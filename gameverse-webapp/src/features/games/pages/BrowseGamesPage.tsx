import { useMemo } from "react";
import { addDays, format, subDays } from "date-fns";
import { CalendarDays } from "lucide-react";

import { useGames } from "../hooks/useGames";
import GameCard from "../../../components/ui/GameCard";

interface BrowseGamesPageProps {
  type: "upcoming" | "new-releases";
}

export default function BrowseGamesPage({ type }: BrowseGamesPageProps) {
  const isUpcoming = type === "upcoming";

  const dates = useMemo(() => {
    const today = new Date();

    const start = isUpcoming ? today : subDays(today, 90);
    const end = isUpcoming ? addDays(today, 365) : today;

    return `${format(start, "yyyy-MM-dd")},${format(end, "yyyy-MM-dd")}`;
  }, [isUpcoming]);

  const { data, isLoading, isError, refetch, isRefetching } = useGames({
    page: 1,
    page_size: 24,
    dates,
    ordering: isUpcoming ? "released" : "-released",
  });

  const games = data?.results ?? [];

  return (
    <section className="space-y-7 sm:space-y-8">
      {/* Page heading */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-zinc-400">
            <CalendarDays size={16} />
            <span>Game releases</span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {isUpcoming ? "Upcoming Games" : "New Releases"}
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">
            {isUpcoming
              ? "Keep an eye on the games coming to your favorite platforms."
              : "Explore recently released games and discover something new to play."}
          </p>
        </div>

        {!isLoading && !isError && data && (
          <p className="shrink-0 text-sm tabular-nums text-zinc-500">
            {data.count.toLocaleString()} games found
          </p>
        )}
      </header>

      {/* Loading state */}
      {isLoading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
          {Array.from({ length: 12 }).map((_, index) => (
            <div
              key={index}
              className="h-80 animate-pulse rounded-xl border border-white/4 bg-surface"
            />
          ))}
        </div>
      )}

      {/* Error state */}
      {isError && (
        <div className="rounded-xl border border-red-500/10 bg-red-500/4 px-6 py-14 text-center">
          <p className="font-medium text-zinc-200">Couldn't load games</p>

          <p className="mt-2 text-sm text-zinc-500">
            Something went wrong while fetching games.
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            disabled={isRefetching}
            className="mt-5 cursor-pointer rounded-lg border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white disabled:cursor-wait disabled:opacity-50"
          >
            {isRefetching ? "Trying again..." : "Try again"}
          </button>
        </div>
      )}

      {/* Empty state */}
      {!isLoading && !isError && games.length === 0 && (
        <div className="rounded-xl border border-white/[0.07] bg-white/2 px-6 py-16 text-center">
          <h2 className="font-semibold text-white">No games found</h2>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-zinc-500">
            {isUpcoming
              ? "There are no upcoming games available for this period."
              : "No recent releases were found. Check back later for new games."}
          </p>
        </div>
      )}

      {/* Games grid */}
      {!isLoading && !isError && games.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}
    </section>
  );
}
