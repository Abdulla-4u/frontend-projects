import GameCard from "../../../components/ui/GameCard";
import type { GameView } from "../../../types/rawg";
import type { useGames } from "../../games/hooks/useGames";

const GameGrid = ({
  games,
  view,
}: {
  games: NonNullable<ReturnType<typeof useGames>["data"]>["results"];
  view: GameView;
}) => {
  return (
    <div
      className={
        view === "grid"
          ? "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3"
          : "grid grid-cols-1 gap-4"
      }
    >
      {games.map((game) => (
        <GameCard key={game.id} game={game} variant={view} />
      ))}
    </div>
  );
};

export default GameGrid;
