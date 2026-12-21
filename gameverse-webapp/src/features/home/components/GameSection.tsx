import type { ReactNode } from "react";

import type { RawgGame } from "../../../types/rawg";
import GameCard from "../../../components/ui/GameCard";
import SectionHeading from "../../../components/ui/SectionHeading";
import Skeleton from "../../../components/ui/Skeleton";

interface GameSectionProps {
  title: string;
  description?: string;
  games?: RawgGame[];
  isLoading: boolean;
  isError: boolean;
  action?: ReactNode;
}

export default function GameSection({
  title,
  description,
  games,
  isLoading,
  isError,
  action,
}: GameSectionProps) {
  return (
    <section>
      <SectionHeading
        title={title}
        description={description}
        action={action}
      />

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="space-y-3">
              <Skeleton className="aspect-16/11 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      ) : isError ? (
        <p className="rounded-lg border border-white/10 p-5 text-sm text-muted">
          Couldn't load {title.toLowerCase()}. Please try again later.
        </p>
      ) : games?.length ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 xl:grid-cols-4">
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted">
          No games available right now.
        </p>
      )}
    </section>
  );
}