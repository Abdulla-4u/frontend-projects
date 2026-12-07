export default function MovieDetailsSkeleton() {
  return (
    <main className="min-h-screen animate-pulse pb-24 pt-28">
      <div className="page-container">
        <div className="mb-10 h-4 w-32 rounded bg-white/10" />

        <div className="grid gap-10 md:grid-cols-[280px_minmax(0,1fr)] lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16">
          <div className="mx-auto aspect-2/3 w-full max-w-70 rounded-2xl bg-white/6 lg:max-w-85" />

          <div className="space-y-6 pt-4">
            <div className="h-3 w-40 rounded bg-white/10" />
            <div className="h-16 max-w-xl rounded bg-white/8" />
            <div className="h-5 w-64 rounded bg-white/10" />
            <div className="h-16 w-40 rounded-xl bg-white/6" />
            <div className="h-20 max-w-2xl rounded bg-white/6" />
          </div>
        </div>
      </div>
    </main>
  );
}
