import { useState } from "react";
import { Link } from "react-router";
import {
  Star,
  CalendarDays,
  Gamepad2,
  ThumbsUp,
  Heart,
  GitCompareArrows,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import type { RawgGame } from "../../types/rawg";
import PlatformIcons from "./PlatformIcons";
import useFavoritesStore from "../../stores/favoritesStore";
import useCompareStore from "../../stores/compareStore";

interface GameCardProps {
  game: RawgGame;
  variant?: "grid" | "list";
}

export default function GameCard({ game, variant = "grid" }: GameCardProps) {
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const isFavorite = useFavoritesStore((state) => state.isFavorite(game.id));

  const toggleCompare = useCompareStore((state) => state.toggleCompare);
  const isInCompare = useCompareStore((state) => state.isInCompare(game.id));
  const compareCount = useCompareStore((state) => state.games.length);

  const isList = variant === "list";
  const isCompareDisabled = !isInCompare && compareCount >= 4;

  const releaseDate = game.released
    ? new Date(`${game.released}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Release date TBA";

  const metacriticColor =
    game.metacritic == null
      ? ""
      : game.metacritic >= 75
        ? "border-green-500/30 bg-green-500/10 text-green-400"
        : game.metacritic >= 50
          ? "border-yellow-500/30 bg-yellow-500/10 text-yellow-400"
          : "border-red-500/30 bg-red-500/10 text-red-400";

  return (
    <article
      className={`group relative overflow-hidden rounded-xl border border-white/[0.07] bg-[#141416] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/15 hover:bg-[#19191c] hover:shadow-[0_12px_35px_rgba(0,0,0,0.3)] motion-reduce:transition-none ${
        isList ? "flex flex-row" : "flex flex-col"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Artwork */}
      <div
        className={`relative shrink-0 overflow-hidden bg-[#202024] ${
          isList ? "h-37.5 w-45 sm:h-45 sm:w-65" : "aspect-16/10 w-full"
        }`}
      >
        <Link
          to={`/games/${game.slug}`}
          aria-label={`View ${game.name} details`}
          className="absolute inset-0 z-0 block"
          tabIndex={-1}
        >
          {game.background_image && !imageError ? (
            <img
              src={game.background_image}
              alt={`${game.name} cover artwork`}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-zinc-600">
              <Gamepad2 size={42} strokeWidth={1.2} />
            </div>
          )}

          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/5 to-black/10 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
        </Link>

        {/* Action buttons */}
        <AnimatePresence>
          {(isHovered || isFavorite || isInCompare) && (
            <motion.div
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="absolute right-3 top-3 z-10 flex items-center gap-2"
              variants={{
                visible: {
                  transition: { staggerChildren: 0.07 },
                },
                hidden: {
                  transition: { staggerChildren: 0.04, staggerDirection: -1 },
                },
              }}
            >
              <motion.button
                type="button"
                onClick={() => toggleCompare(game)}
                disabled={isCompareDisabled}
                aria-label={
                  isInCompare ? "Remove from compare" : "Add to compare"
                }
                aria-pressed={isInCompare}
                variants={{
                  hidden: { opacity: 0, y: -10, scale: 0.8 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                whileTap={{ scale: 0.9 }}
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/45 text-white shadow-lg backdrop-blur-xl hover:bg-black/70 disabled:cursor-not-allowed disabled:opacity-40 ${
                  isInCompare ? "border-white/50 bg-white/20" : ""
                }`}
              >
                <GitCompareArrows size={16} />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => toggleFavorite(game)}
                aria-label={
                  isFavorite ? "Remove from favorites" : "Add to favorites"
                }
                aria-pressed={isFavorite}
                variants={{
                  hidden: { opacity: 0, y: -10, scale: 0.8 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                whileTap={{ scale: 0.9 }}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/45 text-white shadow-lg backdrop-blur-xl hover:bg-black/70"
              >
                <Heart
                  size={16}
                  className={
                    isFavorite ? "fill-rose-500 text-rose-500" : "text-white"
                  }
                />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Metacritic score */}
        {game.metacritic != null && (
          <span
            className={`absolute bottom-3 left-3 z-10 rounded-md border px-2 py-1 text-xs font-bold backdrop-blur-md ${metacriticColor}`}
          >
            {game.metacritic}
          </span>
        )}
      </div>

      {/* Information */}
      <Link
        to={`/games/${game.slug}`}
        className="flex min-w-0 flex-1 flex-col gap-3 p-4"
      >
        {/* Platforms and rating */}
        <div className="flex min-h-5 items-center justify-between gap-3">
          <PlatformIcons
            platforms={game.platforms?.map((item) => item.platform.name)}
            max={5}
          />

          {game.rating != null && game.rating > 0 && (
            <div className="flex shrink-0 items-center gap-1 text-xs font-semibold text-zinc-300">
              <Star size={13} className="fill-yellow-400 text-yellow-400" />
              {game.rating.toFixed(1)}
            </div>
          )}
        </div>

        {/* Game title */}
        <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-zinc-100 transition-colors duration-200 group-hover:text-white">
          {game.name}
        </h3>

        {/* Release and ratings count */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-xs text-zinc-500">
            <CalendarDays size={13} />
            {releaseDate}
          </span>

          {game.ratings_count != null && game.ratings_count > 0 && (
            <span className="flex items-center gap-1 text-xs text-zinc-500">
              <ThumbsUp size={12} />
              {game.ratings_count.toLocaleString()}
            </span>
          )}
        </div>

        {/* Genres */}
        {game.genres && game.genres.length > 0 && (
          <div className="flex flex-wrap gap-1.5 border-t border-white/6 pt-3">
            {game.genres.slice(0, 3).map((genre) => (
              <span
                key={genre.id}
                className="rounded-md bg-white/5 px-2 py-1 text-[10px] font-medium text-zinc-400 transition-colors group-hover:bg-white/8"
              >
                {genre.name}
              </span>
            ))}
          </div>
        )}
      </Link>
    </article>
  );
}
