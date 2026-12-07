export default function PopularMoviesSkeleton() {
    return (
      <div className="page-container pb-12">
        <h2 className="mb-5 font-display text-3xl tracking-wide text-white sm:text-4xl">
          Popular Movies
        </h2>
  
        <div className="rounded-2xl border border-white/10 bg-white/6 p-3 shadow-2xl backdrop-blur-2xl sm:p-5">
          <div className="flex gap-4 overflow-hidden">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="w-[42%] shrink-0 animate-pulse sm:w-[28%] lg:w-[19%]"
              >
                <div className="aspect-2/3 rounded-xl bg-white/10" />
  
                <div className="mt-3 h-3 w-3/4 rounded bg-white/10" />
                <div className="mt-2 h-3 w-1/3 rounded bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  