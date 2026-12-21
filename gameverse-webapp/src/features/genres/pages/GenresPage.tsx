import { Link } from "react-router";
import { ArrowUpRight, Shapes } from "lucide-react";
import { motion } from "motion/react";
import useGenres from "../hooks/useGenres";

export default function GenresPage() {
  const { data, isLoading, isError, refetch, isRefetching } = useGenres();

  const genres = data ?? [];

  return (
    <section className="space-y-8">
      <div>
        <div className="mb-3 flex items-center gap-2 text-sm text-zinc-400">
          <Shapes size={15} />
          <span>Explore the collection</span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Game Genres
        </h1>

        <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">
          From action-packed adventures to thoughtful strategy games, explore
          the genres that define your next gaming experience.
        </p>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 9 }).map((_, index) => (
            <div
              key={index}
              className="aspect-[1.65] animate-pulse rounded-2xl border border-white/6 bg-surface"
            />
          ))}
        </div>
      )}

      {isError && (
        <div className="rounded-2xl border border-white/8 bg-surface px-5 py-14 text-center">
          <p className="text-sm text-zinc-300">
            Something went wrong while loading genres.
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            disabled={isRefetching}
            className="mt-4 cursor-pointer rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isRefetching ? "Trying again..." : "Try again"}
          </button>
        </div>
      )}

      {!isLoading && !isError && genres.length === 0 && (
        <div className="rounded-2xl border border-white/8 bg-surface px-5 py-14 text-center">
          <Shapes className="mx-auto mb-3 text-zinc-500" size={24} />
          <p className="text-sm font-medium text-white">No genres available</p>
          <p className="mt-1 text-sm text-zinc-500">
            Check back later to explore game genres.
          </p>
        </div>
      )}

      {!isLoading && !isError && genres.length > 0 && (
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.045,
              },
            },
          }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          {genres.map((genre) => (
            <motion.div
              key={genre.id}
              variants={{
                hidden: { opacity: 0, y: 12 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <Link
                to={`/discover?genres=${genre.id}`}
                aria-label={`Explore ${genre.name} games`}
                className="group relative isolate block aspect-[1.65] cursor-pointer overflow-hidden rounded-2xl border border-white/8 bg-elevated outline-none transition-colors duration-300 hover:border-white/20 focus-visible:ring-2 focus-visible:ring-white/70"
              >
                {genre.image_background && (
                  <img
                    src={genre.image_background}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                )}

                <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/35 to-black/10 transition-colors duration-300 group-hover:from-black/80" />

                <div className="flex h-full flex-col justify-end p-4 sm:p-5">
                  <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="text-lg font-semibold capitalize tracking-tight text-white sm:text-xl">
                        {genre.name}
                      </h2>

                      <p className="mt-1 text-xs text-zinc-300">
                        {genre.games_count?.toLocaleString() ?? "—"} games
                      </p>
                    </div>

                    <span className="mb-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white shadow-lg backdrop-blur-md transition duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-black">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
}
