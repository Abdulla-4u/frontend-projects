export default function MovieGridSkeleton() {
  return (
    <div
      aria-label="Loading movies"
      aria-busy="true"
      className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6"
    >
      {Array.from({ length: 10 }).map((_, index) => (
        <div key={index} className="min-w-0">
          <div className="relative aspect-2/3 overflow-hidden rounded-xl border border-white/10 bg-surface-elevated">
            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/[0.07] to-transparent" />
          </div>

          <div className="relative mt-3 h-5 overflow-hidden rounded bg-surface-elevated">
            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/[0.07] to-transparent" />
          </div>

          <div className="relative mt-1.5 h-4 w-2/3 overflow-hidden rounded bg-surface-elevated">
            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/[0.07] to-transparent" />
          </div>
        </div>
      ))}
    </div>
  );
}
