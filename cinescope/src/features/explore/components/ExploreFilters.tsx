import { ChevronDown, RotateCcw } from "lucide-react";
import { motion } from "motion/react";

export type MovieType = "all" | "movie" | "series" | "episode";

type ExploreFiltersProps = {
  type: MovieType;
  year: string;
  onTypeChange: (type: MovieType) => void;
  onYearChange: (year: string) => void;
  onReset: () => void;
};

const currentYear = new Date().getFullYear();

const years = Array.from({ length: currentYear - 1979 }, (_, index) =>
  String(currentYear - index),
);

const typeOptions: { label: string; value: MovieType }[] = [
  { label: "All", value: "all" },
  { label: "Movies", value: "movie" },
  { label: "Series", value: "series" },
  { label: "Episodes", value: "episode" },
];

export default function ExploreFilters({
  type,
  year,
  onTypeChange,
  onYearChange,
  onReset,
}: ExploreFiltersProps) {
  const hasFilters = type !== "all" || Boolean(year);

  return (
    <div className="flex flex-wrap items-center justify-end gap-3">
      {/* Movie type filters */}
      <div className="flex items-center gap-1 rounded-xl border border-white/[0.07] bg-white/[0.035] p-1">
        {typeOptions.map((option) => {
          const isActive = type === option.value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onTypeChange(option.value)}
              aria-pressed={isActive}
              className={`relative rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-200 sm:px-4 ${
                isActive ? "text-white" : "text-zinc-500 hover:text-zinc-200"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="explore-active-filter"
                  className="absolute inset-0 rounded-lg border border-brand/30 bg-brand/15 shadow-sm shadow-brand/10"
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 30,
                  }}
                />
              )}

              <span className="relative z-10">{option.label}</span>
            </button>
          );
        })}
      </div>

      {/* Year filter */}
      <div className="relative">
        <select
          value={year}
          onChange={(event) => onYearChange(event.target.value)}
          aria-label="Filter by release year"
          className={`h-10 min-w-28 cursor-pointer appearance-none rounded-xl border bg-[#151519] py-2 pl-3 pr-9 text-xs font-medium outline-none transition-colors hover:border-white/20 focus:border-brand/60 ${
            year ? "border-brand/40 text-white" : "border-white/8 text-zinc-400"
          }`}
        >
          <option value="">All years</option>

          {years.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <ChevronDown
          size={14}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500"
        />
      </div>

      {/* Reset filters */}
      <motion.button
        type="button"
        onClick={onReset}
        disabled={!hasFilters}
        title="Reset filters"
        aria-label="Reset filters"
        whileTap={hasFilters ? { scale: 0.92 } : undefined}
        animate={{
          opacity: hasFilters ? 1 : 0.4,
          scale: 1,
        }}
        transition={{
          duration: 0.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`flex size-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 ${
          hasFilters
            ? "cursor-pointer border-white/8 text-zinc-400 hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
            : "cursor-not-allowed border-white/5 text-zinc-600"
        }`}
      >
        <RotateCcw size={15} />
      </motion.button>
    </div>
  );
}
