import { Link } from "react-router-dom";
import { AlertCircle, ArrowLeft } from "lucide-react";

type MovieDetailsErrorProps = {
  message: string;
};

const MovieDetailsError = ({ message }: MovieDetailsErrorProps) => {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6 pt-20">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-400">
          <AlertCircle size={28} strokeWidth={1.5} />
        </div>

        <h1 className="text-xl font-semibold text-white">
          Unable to load movie
        </h1>

        <p className="mt-3 text-sm leading-6 text-zinc-500">{message}</p>

        <Link
          to="/explore"
          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          <ArrowLeft size={16} />
          Back to Explore
        </Link>
      </div>
    </main>
  );
};

export default MovieDetailsError;
