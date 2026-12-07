import { Film, SearchX } from "lucide-react";

type ExploreEmptyStateProps = {
  type: "initial" | "no-results";
  query?: string;
};

export default function ExploreEmptyState({
  type,
  query,
}: ExploreEmptyStateProps) {
  if (type === "initial") {
    return (
      <div className="flex flex-col items-center py-20 text-center">
        <div className="mb-5 flex size-16 items-center justify-center rounded-2xl border border-white/10 bg-white/4 text-zinc-500">
          <Film size={28} strokeWidth={1.4} />
        </div>

        <h2 className="text-lg font-semibold text-white">
          Ready to discover?
        </h2>

        <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">
          Search for a movie or series by title and we'll find it for you.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center py-20 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-2xl border border-white/10 bg-white/4 text-zinc-500">
        <SearchX size={28} strokeWidth={1.4} />
      </div>

      <h2 className="text-lg font-semibold text-white">
        No movies found
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">
        We couldn't find anything matching{" "}
        <span className="font-medium text-zinc-300">"{query}"</span>.
        Try another title or check your spelling.
      </p>
    </div>
  );
}
