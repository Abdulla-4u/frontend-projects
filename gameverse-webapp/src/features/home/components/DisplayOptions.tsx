import { LayoutGrid, List } from "lucide-react";
import type { GameView } from "../../../types/rawg";

const DisplayOptions = ({
  view,
  onChange,
}: {
  view: GameView;
  onChange: (view: GameView) => void;
}) => {

  const buttonClass = (active: boolean) =>
    `cursor-pointer rounded-lg border p-2.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 ${
      active
        ? "border-white/20 bg-white/10 text-white shadow-sm"
        : "border-white/[0.06] text-zinc-500 hover:border-white/15 hover:bg-white/[0.05] hover:text-white"
    }`;

  return (
    <div className="flex shrink-0 items-center gap-2">
      <span className="hidden text-xs text-zinc-500 sm:block">
        Display options:
      </span>

      <button
        type="button"
        onClick={() => onChange("grid")}
        aria-label="Grid view"
        aria-pressed={view === "grid"}
        className={buttonClass(view === "grid")}
      >
        <LayoutGrid size={19} />
      </button>

      <button
        type="button"
        onClick={() => onChange("list")}
        aria-label="List view"
        aria-pressed={view === "list"}
        className={buttonClass(view === "list")}
      >
        <List size={19} />
      </button>
    </div>
  );
};

export default DisplayOptions;
