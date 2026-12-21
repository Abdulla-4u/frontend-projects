import { Link } from "react-router";
import { ArrowRight, GitCompareArrows, Star, Trash2, X } from "lucide-react";

import useCompareStore from "../../../stores/compareStore";

export default function ComparePage() {
  const games = useCompareStore((state) => state.games);
  const removeGame = useCompareStore((state) => state.removeGame);
  const clearCompare = useCompareStore((state) => state.clearCompare);

  const comparisonRows = [
    {
      label: "Rating",
      render: (game: (typeof games)[number]) => (
        <span className="inline-flex items-center gap-2 font-medium text-white">
          <Star size={15} className="fill-yellow-400 text-yellow-400" />
          {game.rating ? game.rating.toFixed(1) : "N/A"}
        </span>
      ),
    },
    {
      label: "Metacritic",
      render: (game: (typeof games)[number]) => (
        <span className="font-medium tabular-nums text-white">
          {game.metacritic ?? "N/A"}
        </span>
      ),
    },
    {
      label: "Release date",
      render: (game: (typeof games)[number]) => game.released ?? "TBA",
    },
    {
      label: "Genres",
      render: (game: (typeof games)[number]) =>
        game.genres?.map((genre) => genre.name).join(", ") || "N/A",
    },
    {
      label: "Platforms",
      render: (game: (typeof games)[number]) =>
        game.platforms?.map((item) => item.platform.name).join(", ") || "N/A",
    },
    {
      label: "User ratings",
      render: (game: (typeof games)[number]) =>
        game.ratings_count?.toLocaleString() ?? "N/A",
    },
    {
      label: "Average playtime",
      render: (game: (typeof games)[number]) =>
        game.playtime ? `${game.playtime} hours` : "N/A",
    },
  ];

  if (games.length === 0) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <div className="flex size-16 items-center justify-center rounded-2xl border border-white/[0.07] bg-surface">
          <GitCompareArrows size={28} className="text-zinc-500" />
        </div>

        <h1 className="mt-6 text-2xl font-semibold text-white">
          Nothing to compare
        </h1>

        <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">
          Add games from Discover to compare their ratings, platforms, release
          dates, and other details side by side.
        </p>

        <Link
          to="/discover"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
        >
          Discover games
          <ArrowRight size={16} />
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-7 pb-12 sm:space-y-8">
      {/* Page heading */}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <GitCompareArrows size={25} className="text-white" />

            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Compare Games
            </h1>
          </div>

          <p className="mt-2 text-sm leading-6 text-zinc-400">
            Compare game details and find your next favorite.
          </p>
        </div>

        <button
          type="button"
          onClick={clearCompare}
          className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-white/8 px-3.5 text-sm font-medium text-zinc-400 transition hover:border-red-500/30 hover:bg-red-500/5 hover:text-red-400"
        >
          <Trash2 size={15} />
          Clear all
        </button>
      </header>

      {/* Comparison summary */}
      <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
        <p className="text-sm text-zinc-400">
          <span className="font-medium tabular-nums text-white">
            {games.length}
          </span>{" "}
          {games.length === 1 ? "game" : "games"} selected
        </p>

        <span className="text-xs text-zinc-500">Up to 4 games</span>
      </div>

      {/* Comparison table */}
      <div className="overflow-x-auto rounded-xl border border-white/[0.07] bg-surface">
        <table className="w-full min-w-175 border-collapse text-left">
          <thead>
            <tr className="border-b border-white/[0.07]">
              <th
                scope="col"
                className="sticky left-0 z-10 w-36 min-w-36 border-r border-white/[0.07] bg-surface p-4 text-xs font-semibold uppercase tracking-wider text-zinc-500"
              >
                Details
              </th>

              {games.map((game) => (
                <th
                  key={game.id}
                  scope="col"
                  className="min-w-47.5 p-4 align-top"
                >
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => removeGame(game.id)}
                      aria-label={`Remove ${game.name}`}
                      title="Remove game"
                      className="absolute right-0 top-0 z-10 flex size-7 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-black/60 text-zinc-400 backdrop-blur-sm transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
                    >
                      <X size={15} />
                    </button>

                    <Link to={`/games/${game.slug}`} className="group block">
                      {game.background_image ? (
                        <img
                          src={game.background_image}
                          alt={game.name}
                          loading="lazy"
                          className="mb-3 aspect-video w-full rounded-lg border border-white/6 bg-elevated object-cover transition group-hover:brightness-110"
                        />
                      ) : (
                        <div className="mb-3 flex aspect-video w-full items-center justify-center rounded-lg border border-white/6 bg-elevated text-xs text-zinc-500">
                          No artwork available
                        </div>
                      )}

                      <h3 className="pr-6 text-sm font-semibold leading-5 text-zinc-200 transition group-hover:text-white">
                        {game.name}
                      </h3>
                    </Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {comparisonRows.map((row) => (
              <tr
                key={row.label}
                className="border-b border-white/5 last:border-0"
              >
                <th
                  scope="row"
                  className="sticky left-0 z-10 border-r border-white/[0.07] bg-surface p-4 text-sm font-medium text-zinc-400"
                >
                  {row.label}
                </th>

                {games.map((game) => (
                  <td
                    key={game.id}
                    className="p-4 text-sm leading-6 text-zinc-300"
                  >
                    {row.render(game)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs leading-5 text-zinc-600">
        Game information and statistics are provided by RAWG.
      </p>
    </section>
  );
}
