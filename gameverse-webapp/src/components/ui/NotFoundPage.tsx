import { ArrowLeft, Compass, Home } from "lucide-react";
import { Link } from "react-router";

function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <div className="mb-6 flex size-16 items-center justify-center rounded-2xl border border-white/[0.07] bg-surface">
        <Compass size={28} className="text-zinc-500" />
      </div>

      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
        Error 404
      </p>

      <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Page not found
      </h1>

      <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-500">
        Looks like this page doesn't exist or may have been moved. Let's get you
        back to discovering games.
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
        >
          <Home size={16} />
          Go Home
        </Link>

        <Link
          to="/discover"
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/4 px-4 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-white/20 hover:bg-white/8 hover:text-white"
        >
          <ArrowLeft size={16} />
          Discover Games
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
