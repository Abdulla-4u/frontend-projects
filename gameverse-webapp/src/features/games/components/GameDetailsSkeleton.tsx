const GameDetailsSkeleton = () => {
  return (
    <div className="animate-pulse space-y-9">
      <div className="-mt-6 flex min-h-115 flex-col justify-end bg-elevated px-5 pb-12 pt-16 sm:min-h-130 sm:px-8 lg:px-10">
        <div className="mb-auto h-9 w-36 rounded-lg bg-white/5" />

        <div className="space-y-5">
          <div className="h-5 w-44 rounded bg-white/6" />
          <div className="h-12 max-w-xl rounded-lg bg-white/6 sm:h-16" />
          <div className="h-5 w-64 rounded bg-white/6" />
          <div className="h-11 w-48 rounded-lg bg-white/6" />
        </div>
      </div>

      <div className="mx-auto grid max-w-375 grid-cols-1 gap-10 px-5 sm:px-8 lg:px-10 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-12">
          <div className="space-y-4">
            <div className="h-7 w-48 rounded bg-elevated" />
            <div className="h-28 rounded-lg bg-elevated" />
          </div>

          <div className="space-y-4">
            <div className="h-7 w-40 rounded bg-elevated" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="aspect-video rounded-xl bg-elevated"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="h-80 rounded-2xl bg-elevated" />
      </div>
    </div>
  );
};

export default GameDetailsSkeleton;
