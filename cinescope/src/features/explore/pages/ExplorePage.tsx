import { AlertCircle, RotateCcw } from "lucide-react";
import { useRef } from "react";
import { AnimatePresence, motion } from "motion/react";

import ExploreSearch from "../components/ExploreSearch";
import ExploreFilters, { type MovieType } from "../components/ExploreFilters";
import PopularSearches from "../components/PopularSearches";
import MovieGrid from "../components/MovieGrid";
import MovieGridSkeleton from "../components/MovieGridSkeleton";
import ExploreEmptyState from "../components/ExploreEmptyState";

import { useDebounce } from "../hooks/useDebounce";
import { useExploreMovies } from "../hooks/useExploreMovies";
import { useSearchParams } from "react-router-dom";
import Pagination from "../components/Pagination";

export default function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const type = (searchParams.get("type") ?? "all") as MovieType;
  const year = searchParams.get("year") ?? "";

  const updateExploreParams = (
    updates: Record<string, string>,
    replace = true,
  ) => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);

        Object.entries(updates).forEach(([key, value]) => {
          if (value) {
            next.set(key, value);
          } else {
            next.delete(key);
          }
        });

        return next;
      },
      { replace },
    );
  };

  const debouncedSearch = useDebounce(search.trim(), 500);
  const hasSearched = debouncedSearch.length >= 2;
  const isSearchActive = search.trim().length > 0;
  const currentPage = Math.max(1, Number(searchParams.get("page")) || 1);
  const resultsRef = useRef<HTMLDivElement>(null);

  const {
    data,
    isLoading,
    isFetching,
    isError,
    isPlaceholderData,
    error,
    refetch,
  } = useExploreMovies({
    query: debouncedSearch,
    type: type === "all" ? undefined : type,
    year: year || undefined,
    page: currentPage,
  });

  const hasResults = Boolean(data?.movies.length);

  const handleSearchChange = (value: string) => {
    updateExploreParams({
      search: value,
      page: "",
    });
  };

  const handleTypeChange = (value: MovieType) => {
    updateExploreParams({
      type: value === "all" ? "" : value,
      page: "",
    });
  };

  const handleYearChange = (value: string) => {
    updateExploreParams({
      year: value,
      page: "",
    });
  };

  const handleResetFilters = () => {
    updateExploreParams({
      type: "",
      year: "",
      page: "",
    });
  };

  const handlePageChange = (page: number) => {
    updateExploreParams({ page: page === 1 ? "" : String(page) }, false);

    resultsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="min-h-screen pb-24 pt-28 sm:pt-32">
      <div className="page-container">
        <ExploreSearch value={search} onChange={handleSearchChange} />

        <section className="mt-14 sm:mt-16">
          {!isSearchActive && <PopularSearches />}

          {isSearchActive && !hasSearched && (
            <p className="py-16 text-center text-sm text-zinc-500">
              Enter at least 2 characters to search.
            </p>
          )}

          {hasSearched && (
            <>
              <div ref={resultsRef} className="scroll-mt-24">
                {/* Stable results toolbar */}
                <div className="mb-7 flex min-h-14 flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <h2 className="text-xl font-semibold text-white">
                      Search Results
                    </h2>

                    <p className="mt-1 min-h-5 text-sm text-zinc-500">
                      {data
                        ? `${data.totalResults.toLocaleString()} results found`
                        : " "}
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <ExploreFilters
                      type={type}
                      year={year}
                      onTypeChange={handleTypeChange}
                      onYearChange={handleYearChange}
                      onReset={handleResetFilters}
                    />
                  </div>
                </div>

                {/* Initial loading only */}
                {isLoading && <MovieGridSkeleton />}

                {/* Error state */}
                {isError && (
                  <div className="flex flex-col items-center py-20 text-center">
                    <div className="mb-5 flex size-16 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-400">
                      <AlertCircle size={28} strokeWidth={1.5} />
                    </div>

                    <h2 className="text-lg font-semibold text-white">
                      Something went wrong
                    </h2>

                    <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">
                      {error instanceof Error
                        ? error.message
                        : "We couldn't load the movies. Please try again."}
                    </p>

                    <button
                      type="button"
                      onClick={() => refetch()}
                      className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                    >
                      <RotateCcw size={16} />
                      Try again
                    </button>
                  </div>
                )}

                {/* Keep existing grid visible during filter changes */}
                {!isLoading && !isError && hasResults && (
                  <>
                    <AnimatePresence mode="wait">
                      {isFetching && isPlaceholderData && (
                        <motion.div
                          key="updating-results"
                          role="status"
                          aria-live="polite"
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="mb-5 flex items-center gap-3"
                        >
                          {/* Animated indicator */}
                          <span className="relative flex size-2 shrink-0">
                            <motion.span
                              animate={{ scale: [1, 2], opacity: [0.6, 0] }}
                              transition={{
                                duration: 1.2,
                                repeat: Infinity,
                                ease: "easeOut",
                              }}
                              className="absolute inset-0 rounded-full bg-brand"
                            />
                            <span className="relative size-2 rounded-full bg-brand" />
                          </span>

                          <span className="text-[11px] font-semibold tracking-[0.18em] text-zinc-400 uppercase">
                            Discovering
                          </span>

                          {/* Animated progress line */}
                          <div className="h-px w-16 overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              animate={{ x: ["-100%", "200%"] }}
                              transition={{
                                duration: 1.2,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                              className="h-full w-1/2 rounded-full bg-brand"
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <MovieGrid movies={data?.movies ?? []} />

                    <Pagination
                      currentPage={currentPage}
                      totalPages={Math.min(
                        100,
                        Math.ceil(Number(data?.totalResults) / 10),
                      )}
                      onPageChange={handlePageChange}
                    />
                  </>
                )}

                {/* No results */}
                {!isFetching && !isError && !hasResults && (
                  <ExploreEmptyState
                    type="no-results"
                    query={debouncedSearch}
                  />
                )}
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
