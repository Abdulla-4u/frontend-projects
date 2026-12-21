import type { GameView } from '../../../types/rawg';
import GameCardSkeleton from './GameCardSkeleton';

const GameGridSkeleton = ({ view }: { view: GameView })=> {
    return (
      <div
        className={
          view === "grid"
            ? "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3"
            : "grid grid-cols-1 gap-4"
        }
      >
        {Array.from({ length: 9 }, (_, index) => (
          <GameCardSkeleton key={index} view={view} />
        ))}
      </div>
    );
  }

export default GameGridSkeleton
