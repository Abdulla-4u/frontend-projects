import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Clapperboard,
  Compass,
  Film,
} from "lucide-react";

const NotFoundPage = () => {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 py-32">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 size-125 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/[0.07] blur-[130px]" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#09090b_75%)]" />
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center"
      >
        {/* Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-8 flex size-16 items-center justify-center rounded-2xl border border-brand/20 bg-brand/10 text-brand shadow-lg shadow-brand/10"
        >
          <Clapperboard size={30} strokeWidth={1.5} />
        </motion.div>

        {/* 404 */}
        <div className="relative">
          <h1 className="font-display text-[clamp(8rem,25vw,13rem)] leading-[0.8] tracking-tight text-white/[0.07]">
            404
          </h1>

          <div className="absolute inset-0 flex items-center justify-center">
            <Film
              size={55}
              strokeWidth={1.2}
              className="text-brand"
            />
          </div>
        </div>

        {/* Message */}
        <div className="mt-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand">
            Lost in the frame
          </p>

          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            This scene doesn't exist.
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-zinc-400 sm:text-base">
            Looks like you've wandered into an unknown scene.
            The page you're looking for might have been moved,
            removed, or never existed.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand/85 hover:shadow-lg hover:shadow-brand/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/4 px-5 py-3 text-sm font-semibold text-zinc-300 transition-all duration-300 hover:border-white/20 hover:bg-white/8 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <Compass size={16} />
            Explore Movies
          </Link>
        </div>

        {/* Footer text */}
        <div className="mt-14 flex items-center gap-2 text-xs text-zinc-600">
          <Clapperboard size={14} />
          <span>
            Every great story deserves a place. Find yours on{" "}
            <span className="font-semibold text-zinc-400">
              CineScope.
            </span>
          </span>
        </div>
      </motion.div>
    </main>
  );
};

export default NotFoundPage;
