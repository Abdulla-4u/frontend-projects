import { Link } from "react-router";

import useGenres from "../../genres/hooks/useGenres";
import SectionHeading from "../../../components/ui/SectionHeading";
import Skeleton from "../../../components/ui/Skeleton";

export default function GenreSection() {
  const { data, isPending, isError } = useGenres();

  return (
    <section>
      <SectionHeading
        title="Explore by genre"
        description="Find games that match your interests."
      />

      {isPending ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <Skeleton key={index} className="h-24 w-full" />
          ))}
        </div>
      ) : isError ? (
        <p className="text-sm text-muted">
          Couldn't load genres.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {data.slice(0, 8).map((genre) => (
            <Link
              key={genre.id}
              to={`/discover?genres=${genre.id}`}
              className="group relative flex min-h-24 items-end overflow-hidden rounded-xl border border-white/5 bg-elevated p-4"
            >
              {genre.image_background && (
                <img
                  src={genre.image_background}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover opacity-35 transition duration-300 group-hover:scale-105 group-hover:opacity-50"
                />
              )}

              <div className="absolute inset-0 bg-linear-to-t from-black/80 to-black/10" />

              <div className="relative">
                <h3 className="font-heading font-semibold text-white">
                  {genre.name}
                </h3>

                {genre.games_count != null && (
                  <p className="mt-1 text-xs text-white/65">
                    {genre.games_count.toLocaleString()} games
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}