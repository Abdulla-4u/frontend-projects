import type { GameView } from "../../../types/rawg";

const GameCardSkeleton = ({ view }: { view: GameView }) => {
  const isList = view === "list";

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden rounded-xl border border-white/[0.07] bg-surface ${
        isList ? "flex flex-row" : "flex flex-col"
      }`}
    >
      <div
        className={`shrink-0 animate-pulse bg-white/6 ${
          isList ? "h-37.5 w-30 sm:h-45 sm:w-55 lg:w-65" : "aspect-16/10 w-full"
        }`}
      />

      <div className="flex min-w-0 flex-1 flex-col gap-4 p-3 sm:p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="h-4 w-24 animate-pulse rounded bg-white/[0.07]" />
          <div className="h-4 w-10 animate-pulse rounded bg-white/[0.07]" />
        </div>

        <div className="space-y-2">
          <div className="h-4 w-4/5 animate-pulse rounded bg-white/8" />
          <div className="h-4 w-2/5 animate-pulse rounded bg-white/6" />
        </div>

        <div className="mt-auto flex items-center justify-between gap-3">
          <div className="h-3 w-24 animate-pulse rounded bg-white/6" />
          <div className="h-3 w-12 animate-pulse rounded bg-white/6" />
        </div>

        <div className="flex gap-2 border-t border-white/6 pt-3">
          <div className="h-5 w-14 animate-pulse rounded bg-white/6" />
          <div className="h-5 w-16 animate-pulse rounded bg-white/6" />
          <div className="h-5 w-12 animate-pulse rounded bg-white/6" />
        </div>
      </div>
    </div>
  );
};
export default GameCardSkeleton;
