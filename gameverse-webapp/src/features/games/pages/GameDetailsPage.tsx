import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  ExternalLink,
  Gamepad2,
  Heart,
  Star,
  Users,
} from "lucide-react";

import { useGames } from "../hooks/useGames";
import { useGameDetails } from "../hooks/useGameDetails";
import useGameScreenshots from "../hooks/useGameScreenshots";

import useFavoritesStore from "../../../stores/favoritesStore";
import PlatformIcons from "../../../components/ui/PlatformIcons";
import GameCard from "../../../components/ui/GameCard";
import ScreenshotGallery from "../components/ScreenshotGallery";
import GameDetailsSkeleton from "../components/GameDetailsSkeleton";
import SectionHeading from "../components/SectionHeading";
import MetadataItem from "../components/MetadataItem";

const GameDetailsPage = () => {
  const { slug = "" } = useParams();
  const navigate = useNavigate();

  const { data: game, isLoading, isError } = useGameDetails(slug);
  const { data: screenshots, isLoading: screenshotsLoading } =
    useGameScreenshots(game?.id);

  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const isFavorite = useFavoritesStore((state) =>
    game ? state.isFavorite(game.id) : false,
  );

  const [expanded, setExpanded] = useState(false);

  const recommendedParams = {
    page: 1,
    page_size: 12,
    ordering: "-rating",
    ...(game?.genres?.[0] ? { genres: String(game.genres[0].id) } : {}),
  };

  const { data: recommendations } = useGames(recommendedParams);

  if (isLoading) {
    return <GameDetailsSkeleton />;
  }

  if (isError || !game) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-5 text-center">
        <div className="flex size-16 items-center justify-center rounded-2xl border border-white/[0.07] bg-surface">
          <Gamepad2 size={28} className="text-zinc-500" />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white">Game not found</h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">
            We couldn't load this game. It may be unavailable or the request may
            have failed.
          </p>
        </div>

        <Link
          to="/discover"
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
        >
          <ArrowLeft size={15} />
          Back to Discover
        </Link>
      </div>
    );
  }

  const description =
    game.description_raw ||
    game.description
      ?.replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim() ||
    "No description is available for this game yet.";

  const descriptionIsLong = description.length > 500;

  const visibleDescription =
    expanded || !descriptionIsLong
      ? description
      : `${description.slice(0, 500).trim()}...`;

  const relatedGames =
    recommendations?.results
      .filter((item) => item.id !== game.id)
      .slice(0, 6) ?? [];

  const releaseDate = game.released
    ? new Date(`${game.released}T00:00:00`).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Not announced";

  const heroImage = game.background_image_additional || game.background_image;

  const handleBack = () => {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate("/discover", { replace: true });
    }
  };

  return (
    <div className="pb-16">
      {/* Hero */}
      <section className="relative isolate -mt-6 min-h-140 overflow-hidden bg-background sm:min-h-145 lg:min-h-135 xl:min-h-145">
        {/* Background artwork */}
        {heroImage ? (
          <img
            src={heroImage}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-surface" />
        )}

        {/* Cinematic overlays */}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#09090B]/90 via-[#09090B]/45 to-transparent" />

        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#09090B] via-[#09090B]/30 to-transparent" />

        <div className="pointer-events-none absolute inset-0 bg-black/10" />

        {/* Hero content */}
        <div className="relative z-10 flex min-h-140 flex-col px-5 pb-10 pt-8 sm:min-h-145 sm:px-8 sm:pb-12 sm:pt-10 lg:min-h-135 lg:px-10 lg:pb-12 xl:min-h-145">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Go back"
            title="Go back"
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center self-start rounded-full border border-white/15 bg-black/40 text-white shadow-lg shadow-black/20 backdrop-blur-xl transition-all duration-200 hover:border-white/30 hover:bg-white/15 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          >
            <ChevronLeft size={24} strokeWidth={2} />
          </button>

          <div className="mt-auto max-w-4xl pt-16 sm:pt-20">
            {/* Genres */}
            {(game.genres?.length ?? 0) > 0 && (
              <div className="mb-4 flex max-w-full flex-wrap items-center gap-2">
                {game.genres?.slice(0, 4).map((genre) => (
                  <span
                    key={genre.id}
                    className="rounded-md border border-white/15 bg-black/30 px-3 py-1 text-xs font-medium text-zinc-200 backdrop-blur-xl"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            <h1 className="wrap-break-word text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              {game.name}
            </h1>

            {/* Game stats */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              {game.rating != null && game.rating > 0 && (
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Star size={17} className="fill-yellow-400 text-yellow-400" />
                  {game.rating.toFixed(1)}
                  <span className="font-normal text-zinc-400">/ 5</span>
                </div>
              )}

              {game.metacritic != null && (
                <div className="flex items-center gap-2 text-sm text-zinc-300">
                  <span className="rounded-md border border-white/15 bg-black/30 px-2 py-1 font-bold text-white backdrop-blur-md">
                    {game.metacritic}
                  </span>
                  Metacritic
                </div>
              )}

              <div className="flex items-center gap-2 text-sm text-zinc-300">
                <CalendarDays size={16} className="text-zinc-400" />
                {releaseDate}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
              <button
                type="button"
                onClick={() => toggleFavorite(game)}
                aria-pressed={isFavorite}
                className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition duration-200 ${
                  isFavorite
                    ? "bg-rose-500 text-white hover:bg-rose-600"
                    : "bg-white text-black hover:bg-zinc-200"
                }`}
              >
                <Heart size={17} className={isFavorite ? "fill-current" : ""} />
                {isFavorite ? "In Favorites" : "Add to Favorites"}
              </button>

              {game.website && (
                <a
                  href={game.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/20 bg-black/30 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xl transition hover:bg-white/15"
                >
                  Official Website
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <div className="mx-auto grid max-w-375 grid-cols-1 gap-12 px-5 pt-12 sm:px-8 sm:pt-14 lg:px-10 xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-14">
        <main className="min-w-0 space-y-14">
          {/* About */}
          <section>
            <SectionHeading title="About the game" />

            <div className="mt-6 max-w-4xl">
              <p className="whitespace-pre-line text-sm leading-7 text-zinc-400 sm:text-[15px] sm:leading-8">
                {visibleDescription}
              </p>

              {descriptionIsLong && (
                <button
                  type="button"
                  onClick={() => setExpanded((value) => !value)}
                  className="mt-4 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-white transition hover:text-zinc-300"
                >
                  {expanded ? "Show less" : "Read more"}
                  {expanded ? (
                    <ChevronUp size={16} />
                  ) : (
                    <ChevronDown size={16} />
                  )}
                </button>
              )}
            </div>
          </section>

          {/* Screenshots */}
          <ScreenshotGallery
            screenshots={screenshots}
            isLoading={screenshotsLoading}
            gameName={game.name}
          />

          {/* Platforms */}
          <section>
            <SectionHeading
              title="Available platforms"
              description="Choose your platform and explore more games."
            />

            {game.platforms?.length ? (
              <div className="mt-5 flex flex-wrap gap-3">
                {game.platforms.map((item) => (
                  <div
                    key={item.platform.id}
                    className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-surface px-4 py-3 transition-colors hover:border-white/15 hover:bg-elevated"
                  >
                    <PlatformIcons platforms={[item.platform.name]} max={1} />
                    <span className="text-sm font-medium text-zinc-300">
                      {item.platform.name}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-5 text-sm text-zinc-500">
                Platform information is not available.
              </p>
            )}
          </section>

          {/* Recommendations */}
          {relatedGames.length > 0 && (
            <section>
              <div className="mb-5 flex items-end justify-between gap-4">
                <SectionHeading
                  title="You might also like"
                  description="More games worth exploring."
                />

                <Link
                  to="/discover"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-sm font-medium text-zinc-300 transition hover:text-white"
                >
                  Explore
                  <ArrowUpRight size={15} />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {relatedGames.map((item) => (
                  <GameCard key={item.id} game={item} />
                ))}
              </div>
            </section>
          )}
        </main>

        {/* Sidebar metadata */}
        <aside className="space-y-5">
          <div className="rounded-2xl border border-white/[0.07] bg-surface p-5 sm:p-6">
            <SectionHeading title="Game details" />

            <div className="mt-6 space-y-5">
              <MetadataItem label="Release date" value={releaseDate} />

              <MetadataItem
                label="Developers"
                value={
                  game.developers?.map((item) => item.name).join(", ") ||
                  "Unknown"
                }
              />

              <MetadataItem
                label="Publishers"
                value={
                  game.publishers?.map((item) => item.name).join(", ") ||
                  "Unknown"
                }
              />

              <MetadataItem
                label="Genres"
                value={
                  game.genres?.map((item) => item.name).join(", ") || "Unknown"
                }
              />

              <MetadataItem
                label="Age rating"
                value={game.esrb_rating?.name || "Not rated"}
              />

              <MetadataItem
                label="Average playtime"
                value={
                  game.playtime ? `${game.playtime} hours` : "Not available"
                }
              />
            </div>
          </div>

          {/* Community */}
          <div className="rounded-2xl border border-white/[0.07] bg-surface p-5 sm:p-6">
            <SectionHeading title="Community" />

            <div className="mt-6 space-y-5">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-white/5">
                  <Users size={17} className="text-zinc-400" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    {game.ratings_count?.toLocaleString() ?? "0"}
                  </p>
                  <p className="text-xs text-zinc-500">User ratings</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-white/5">
                  <Star size={17} className="text-yellow-400" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    {game.rating != null && game.rating > 0
                      ? game.rating.toFixed(2)
                      : "N/A"}
                  </p>
                  <p className="text-xs text-zinc-500">Average rating</p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default GameDetailsPage;
