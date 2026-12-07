import { Search, X } from "lucide-react";

type ExploreSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function ExploreSearch({
  value,
  onChange,
}: ExploreSearchProps) {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex h-14 items-center gap-3 rounded-full border border-white/10 bg-white/8 px-5 transition-colors focus-within:border-white/20 focus-within:bg-white/10 sm:h-16 sm:px-6">
        <Search
          size={22}
          strokeWidth={1.8}
          className="shrink-0 text-zinc-400"
        />

        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search movies and series..."
          aria-label="Search movies and series"
          className="h-full min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-400 sm:text-base"
        />

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear search"
            className="rounded-full p-2 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
