import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { useNavigate } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { Search, X, LoaderCircle } from "lucide-react";

import { useGames } from "../../features/games/hooks/useGames";
import PlatformIcons from "../ui/PlatformIcons";

import type { RawgGame } from "../../types/rawg";

interface GameSearchProps {
  onClose?: () => void;
}

export default function GameSearch({ onClose }: GameSearchProps) {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const navigate = useNavigate();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const query = search.trim();
  const canSearch = query.length >= 2;
  const isOpen = isFocused && canSearch;

  // Debounce search input.
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedSearch(query);
      setActiveIndex(-1);
    }, 250);

    return () => window.clearTimeout(timeout);
  }, [query]);

  // Fetch suggestions through the existing query system.
  const { data, isFetching, isError } = useGames(
    {
      search: debouncedSearch,
      page: 1,
      page_size: 7,
    },
    {
      enabled:
        isOpen && debouncedSearch === query && debouncedSearch.length >= 2,
      staleTime: 60_000,
    },
  );

  const games = data?.results ?? [];
  const isDebouncing = debouncedSearch !== query;

  const showLoading = isOpen && (isDebouncing || (isFetching && !data));

  // Close suggestions when clicking outside.
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsFocused(false);
        setActiveIndex(-1);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  // Keep the active keyboard selection visible.
  useEffect(() => {
    if (activeIndex >= 0) {
      resultRefs.current[activeIndex]?.scrollIntoView({
        block: "nearest",
      });
    }
  }, [activeIndex]);

  const selectGame = (game: RawgGame) => {
    setSearch("");
    setDebouncedSearch("");
    setActiveIndex(-1);
    setIsFocused(false);

    inputRef.current?.blur();

    navigate(`/games/${game.slug}`);
    onClose?.();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (activeIndex >= 0 && games[activeIndex]) {
      selectGame(games[activeIndex]);
      return;
    }

    if (!query) return;

    setIsFocused(false);
    setActiveIndex(-1);

    navigate(`/discover?search=${encodeURIComponent(query)}`);
    onClose?.();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      if (!games.length) return;

      event.preventDefault();
      setActiveIndex((current) =>
        current >= games.length - 1 ? 0 : current + 1,
      );
    }

    if (event.key === "ArrowUp") {
      if (!games.length) return;

      event.preventDefault();
      setActiveIndex((current) =>
        current <= 0 ? games.length - 1 : current - 1,
      );
    }

    if (event.key === "Escape") {
      setIsFocused(false);
      setActiveIndex(-1);
      inputRef.current?.blur();
    }
  };

  const handleClear = () => {
    setSearch("");
    setDebouncedSearch("");
    setActiveIndex(-1);
    inputRef.current?.focus();
  };

  return (
    <div ref={wrapperRef} className="relative mx-auto w-full max-w-170 min-w-0">
      {/* Search input */}
      <form
        role="search"
        onSubmit={handleSubmit}
        className={`flex h-10 items-center gap-3 rounded-xl border px-3.5 transition-all duration-200 sm:h-11 sm:px-4 ${
          isFocused
            ? "border-white/20 bg-elevated ring-2 ring-white/5"
            : "border-white/[0.07] bg-surface hover:border-white/12"
        }`}
      >
        <Search
          size={18}
          strokeWidth={1.8}
          className="shrink-0 text-zinc-400 transition-colors"
        />

        <input
          ref={inputRef}
          type="text"
          role="combobox"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setActiveIndex(-1);
          }}
          onFocus={() => setIsFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search games..."
          aria-label="Search games"
          aria-autocomplete="list"
          aria-expanded={isOpen}
          aria-controls="game-search-results"
          aria-activedescendant={
            activeIndex >= 0 ? `game-search-option-${activeIndex}` : undefined
          }
          autoComplete="off"
          spellCheck={false}
          className="h-full min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
        />

        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={17} />
          </button>
        )}

        {!query && (
          <kbd
            className={`hidden shrink-0 rounded-md border px-2 py-1 text-[10px] font-medium tracking-wide sm:block ${
              isFocused
                ? "border-black/10 bg-black/5 text-zinc-500"
                : "border-white/8 bg-white/2 text-zinc-500"
            }`}
          >
            ENTER
          </kbd>
        )}
      </form>

      {/* Suggestions dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="game-search-results"
            role="listbox"
            aria-label="Game suggestions"
            initial={{ opacity: 0, y: -7, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.99 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="absolute left-0 top-[calc(100%+10px)] z-50 w-full overflow-hidden rounded-2xl border border-white/8 bg-[#0B0B0D] shadow-2xl shadow-black/50"
          >
            <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-white">Games</span>

                {!showLoading && data && (
                  <span className="text-sm tabular-nums text-zinc-500">
                    {data.count.toLocaleString()}
                  </span>
                )}
              </div>

              {isFetching && (
                <LoaderCircle
                  size={15}
                  className="animate-spin text-zinc-500"
                />
              )}
            </div>

            <div className="search-suggestions-scrollbar max-h-[min(440px,65vh)] overflow-y-auto overscroll-contain p-2">
              {/* Loading state */}
              {showLoading && (
                <div className="space-y-1.5 p-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 rounded-xl p-2"
                    >
                      <div className="size-14 shrink-0 animate-pulse rounded-lg bg-white/[0.07]" />

                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="h-2.5 w-24 animate-pulse rounded bg-white/[0.07]" />
                        <div className="h-3.5 w-36 animate-pulse rounded bg-white/[0.07]" />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Results */}
              {!showLoading &&
                games.map((game, index) => {
                  const platforms =
                    game.platforms?.map(({ platform }) => platform.name) ?? [];

                  const isActive = activeIndex === index;

                  return (
                    <motion.button
                      key={game.id}
                      id={`game-search-option-${index}`}
                      ref={(element) => {
                        resultRefs.current[index] = element;
                      }}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => selectGame(game)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl p-2 text-left transition-colors ${
                        isActive ? "bg-white/9" : "hover:bg-white/6"
                      }`}
                    >
                      <div className="size-14 shrink-0 overflow-hidden rounded-lg bg-white/5 sm:size-16">
                        {game.background_image ? (
                          <img
                            src={game.background_image}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="size-full object-cover"
                          />
                        ) : (
                          <div className="flex size-full items-center justify-center text-xs text-zinc-600">
                            N/A
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1 py-1">
                        {platforms.length > 0 && (
                          <div className="mb-1.5">
                            <PlatformIcons platforms={platforms} max={5} />
                          </div>
                        )}

                        <p className="truncate text-sm font-semibold text-zinc-100 sm:text-[15px]">
                          {game.name}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}

              {/* Empty state */}
              {!showLoading &&
                !isFetching &&
                !isError &&
                debouncedSearch === query &&
                games.length === 0 && (
                  <div className="px-4 py-10 text-center">
                    <Search size={22} className="mx-auto mb-3 text-zinc-600" />
                    <p className="text-sm font-medium text-zinc-300">
                      No games found
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      Try another game title.
                    </p>
                  </div>
                )}

              {/* Error state */}
              {!showLoading && isError && (
                <div className="px-4 py-8 text-center">
                  <p className="text-sm text-zinc-300">
                    Couldn't load game suggestions.
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Press Enter to search all games instead.
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2.5 text-[10px] text-zinc-500 sm:px-5">
              <span>Choose a game to view details</span>
              <span className="hidden sm:block">
                ↑ ↓ Navigate · ENTER Select · ESC Close
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
