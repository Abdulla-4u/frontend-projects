import { useSearchParams } from "react-router";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import { type DateRange } from "react-day-picker";
import { format, isValid, parseISO } from "date-fns";
import "react-day-picker/style.css";

import { useGames } from "../../games/hooks/useGames";
import useGenres from "../../genres/hooks/useGenres";
import GameCard from "../../../components/ui/GameCard";
import PlatformDropdown from "../../home/components/PlatformDropdown";
import SortDropdown from "../../home/components/SortDropdown";
import DateRangeCalendar from "../../../components/ui/DateRangeCalendar";

const PAGE_SIZE = 18;
const DEFAULT_ORDERING = "-added";

function parseDateRange(value: string): DateRange | undefined {
  if (!value) return undefined;

  const [start, end] = value.split(",");
  const from = start ? parseISO(start) : undefined;
  const to = end ? parseISO(end) : undefined;

  if (!from || !isValid(from)) return undefined;

  return {
    from,
    to: to && isValid(to) ? to : from,
  };
}

export default function DiscoverPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const ordering = searchParams.get("ordering") ?? DEFAULT_ORDERING;
  const platform = searchParams.get("platforms") ?? "";
  const genre = searchParams.get("genres") ?? "";
  const dates = searchParams.get("dates") ?? "";
  const metacritic = searchParams.get("metacritic") ?? "";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const { data: genresData } = useGenres();

  const { data, isLoading, isError, refetch, isRefetching } = useGames({
    page,
    page_size: PAGE_SIZE,
    ordering,
    ...(search ? { search } : {}),
    ...(platform ? { platforms: platform } : {}),
    ...(genre ? { genres: genre } : {}),
    ...(dates ? { dates } : {}),
    ...(metacritic ? { metacritic } : {}),
  });
 

  function updateParams(updates: Record<string, string>) {
    const next = new URLSearchParams(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });

    setSearchParams(next);
  }

  function clearFilters() {
    const next = new URLSearchParams();

    // Keep the search submitted through the global Header.
    if (search) next.set("search", search);

    setSearchParams(next);
  }

  const totalPages = data ? Math.ceil(data.count / PAGE_SIZE) : 0;

  const hasActiveFilters = Boolean(
    ordering !== DEFAULT_ORDERING || platform || genre || dates || metacritic,
  );

  const activeFilterCount = [
    ordering !== DEFAULT_ORDERING,
    Boolean(platform),
    Boolean(genre),
    Boolean(dates),
    Boolean(metacritic),
  ].filter(Boolean).length;

  const selectClass =
    "h-11 w-full cursor-pointer appearance-none rounded-xl border border-white/[0.07] bg-elevated px-3.5 pr-9 text-sm text-zinc-200 outline-none transition hover:border-white/15 focus:border-white/30 focus:ring-2 focus:ring-white/10 sm:w-auto";

  return (
    <div className="space-y-7 sm:space-y-8">
      {/* Page heading */}
      <section>
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Discover games
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">
          Explore thousands of games and find your next adventure.
        </p>
      </section>

      {/* Filters */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center">
            <SortDropdown
              value={ordering}
              defaultValue={DEFAULT_ORDERING}
              onChange={(value) => updateParams({ ordering: value, page: "1" })}
            />

            <PlatformDropdown
              value={platform}
              onChange={(value) =>
                updateParams({ platforms: value, page: "1" })
              }
            />

            {/* Genre */}
            <div className="relative w-full sm:w-auto">
              <select
                value={genre}
                onChange={(event) =>
                  updateParams({ genres: event.target.value, page: "1" })
                }
                aria-label="Filter by genre"
                className={`${selectClass} pr-10`}
              >
                <option value="">All genres</option>
                {genresData?.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500"
              />
            </div>

            {/* Metacritic */}
            <div className="relative w-full sm:w-auto">
              <select
                value={metacritic}
                onChange={(event) =>
                  updateParams({
                    metacritic: event.target.value,
                    page: "1",
                  })
                }
                aria-label="Filter by Metacritic score"
                className={`${selectClass} pr-10`}
              >
                <option value="">Any score</option>
                <option value="90,100">90+ Excellent</option>
                <option value="75,100">75+ Great</option>
                <option value="50,74">50–74 Mixed</option>
                <option value="0,49">Below 50</option>
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500"
              />
            </div>

            <DateRangeCalendar
              value={parseDateRange(dates)}
              onApply={(range) => {
                const next = new URLSearchParams(searchParams);

                if (range?.from) {
                  const start = format(range.from, "yyyy-MM-dd");
                  const end = format(range.to ?? range.from, "yyyy-MM-dd");

                  next.set("dates", `${start},${end}`);
                } else {
                  next.delete("dates");
                }

                next.delete("page");
                setSearchParams(next);
              }}
            />

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="flex h-10 w-fit cursor-pointer items-center gap-2 rounded-lg px-2 text-sm text-zinc-400 transition hover:text-white"
              >
                <RotateCcw size={14} />
                Clear filters
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white/10 px-1.5 text-[11px] font-medium text-zinc-200">
                  {activeFilterCount}
                </span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/[0.07] pb-4">
          <div className="min-w-0">
            <h2 className="wrap-break-word text-lg font-semibold text-white">
              {search ? `Results for "${search}"` : "All games"}
            </h2>
            {search && (
              <p className="mt-1 text-xs text-zinc-500">
                Showing games matching your search
              </p>
            )}
          </div>

          {data && !isLoading && (
            <span className="shrink-0 text-xs tabular-nums text-zinc-500">
              {data.count.toLocaleString()} games found
            </span>
          )}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
            {Array.from({ length: PAGE_SIZE }).map((_, index) => (
              <div
                key={index}
                className="h-80 animate-pulse rounded-xl border border-white/4 bg-surface"
              />
            ))}
          </div>
        ) : isError ? (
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
        ) : data?.results.length ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
            {data.results.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-white/[0.07] bg-white/2 px-6 py-16 text-center">
            <h3 className="font-semibold text-white">No games found</h3>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-zinc-500">
              {search
                ? `We couldn't find any games matching "${search}". Try another title or adjust your filters.`
                : "Try adjusting your filters to discover more games."}
            </p>

            {(hasActiveFilters || search) && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 cursor-pointer rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-zinc-200"
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </section>

      {/* Pagination */}
      {totalPages > 1 && !isLoading && !isError && (
        <nav
          aria-label="Game results pagination"
          className="flex flex-wrap items-center justify-center gap-3 border-t border-white/[0.07] pt-6"
        >
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => updateParams({ page: String(page - 1) })}
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 text-sm text-zinc-300 transition hover:border-white/20 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-35 sm:px-4"
          >
            <ChevronLeft size={16} />
            Previous
          </button>

          <span className="text-sm tabular-nums text-zinc-400">
            Page <span className="font-medium text-white">{page}</span> of{" "}
            {totalPages}
          </span>

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => updateParams({ page: String(page + 1) })}
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 text-sm text-zinc-300 transition hover:border-white/20 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-35 sm:px-4"
          >
            Next
            <ChevronRight size={16} />
          </button>
        </nav>
      )}
    </div>
  );
}
