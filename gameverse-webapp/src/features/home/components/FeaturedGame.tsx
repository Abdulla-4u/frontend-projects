import { ArrowUpRight, Star } from "lucide-react";
import { Link } from "react-router";

import type { RawgGame } from "../../../types/rawg";
import Skeleton from "../../../components/ui/Skeleton";

interface FeaturedGameProps {
  game?: RawgGame;
  isLoading: boolean;
  isError: boolean;
}

export default function FeaturedGame({
  game,
  isLoading,
  isError,
}: FeaturedGameProps) {
  if (isLoading) {
    return <Skeleton className="h-80 w-full rounded-2xl sm:h-95" />;
  }

  if (isError || !game) {
    return null;
  }

  return (
    <section className="relative isolate min-h-80 overflow-hidden rounded-2xl border border-white/5 bg-surface sm:min-h-95">
      {game.background_image && (
        <img
          src={game.background_image}
          alt=""
          className="absolute inset-0 -z-20 size-full object-cover"
        />
      )}

      <div className="absolute inset-0 -z-10 bg-linear-to-r from-black via-black/75 to-black/10" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/70 to-transparent" />

      <div className="flex min-h-80 max-w-xl flex-col justify-end p-6 sm:min-h-95 sm:p-10">
        <span className="mb-4 w-fit rounded-full border border-white/15 bg-black/30 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-md">
          Featured discovery
        </span>

        <h1 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
          {game.name}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-white/75">
          {game.rating != null && game.rating > 0 && (
            <span className="inline-flex items-center gap-1">
              <Star size={15} className="fill-amber-400 text-amber-400" />
              {game.rating.toFixed(1)}
            </span>
          )}

          {game.released && <span>{game.released}</span>}

          {game.genres?.slice(0, 2).map((genre) => (
            <span key={genre.id}>{genre.name}</span>
          ))}
        </div>

        <Link
          to={`/games/${game.slug}`}
          className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-white/85"
        >
          Explore game
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
