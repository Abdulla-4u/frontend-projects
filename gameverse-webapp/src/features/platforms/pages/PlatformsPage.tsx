import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const platforms = [
  {
    name: "PC",
    description: "Explore the world of PC gaming.",
    id: 4,
    label: "Windows",
    icon: "/icons/pc.svg",
  },
  {
    name: "PlayStation 5",
    description: "Discover games for the latest PlayStation.",
    id: 187,
    label: "Sony",
    icon: "/icons/playstation.svg",
  },
  {
    name: "PlayStation 4",
    description: "Explore the PlayStation 4 library.",
    id: 18,
    label: "Sony",
    icon: "/icons/playstation.svg",
  },
  {
    name: "Xbox Series X/S",
    description: "Find your next Xbox experience.",
    id: 186,
    label: "Microsoft",
    icon: "/icons/xbox.svg",
  },
  {
    name: "Xbox One",
    description: "Explore the Xbox One collection.",
    id: 1,
    label: "Microsoft",
    icon: "/icons/xbox.svg",
  },
  {
    name: "Nintendo Switch",
    description: "Discover games to play anywhere.",
    id: 7,
    label: "Nintendo",
    icon: "/icons/nintendo.svg",
  },
  {
    name: "macOS",
    description: "Games available on Mac.",
    id: 5,
    label: "Apple",
    icon: "/icons/mac.svg",
  },
  {
    name: "Linux",
    description: "Explore games available on Linux.",
    id: 6,
    label: "Open source",
    icon: "/icons/linux.svg",
  },
];

export default function PlatformsPage() {
  return (
    <section className="space-y-8">
      <div>
        <p className="mb-3 text-sm text-zinc-400">Browse your way</p>

        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Gaming Platforms
        </h1>

        <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">
          Explore games across your favorite platforms and discover what to play
          next.
        </p>
      </div>

      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: 0.05,
            },
          },
        }}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3"
      >
        {platforms.map((platform) => (
          <motion.div
            key={platform.id}
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <Link
              to={`/discover?platforms=${platform.id}`}
              className="group relative flex min-h-33 cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-2xl border border-white/[0.07] bg-surface p-5 transition-all duration-300 hover:border-white/20 hover:bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.035] transition-colors duration-300 group-hover:border-white/15 group-hover:bg-white/[0.07]">
                  <img
                    src={platform.icon}
                    alt=""
                    aria-hidden="true"
                    className="size-7 object-contain opacity-75 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100"
                  />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-500">
                    {platform.label}
                  </p>

                  <h2 className="mt-1 truncate text-base font-semibold tracking-tight text-white">
                    {platform.name}
                  </h2>

                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-zinc-500">
                    {platform.description}
                  </p>
                </div>
              </div>

              <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/8 text-zinc-500 transition-all duration-300 group-hover:rotate-45 group-hover:border-white/20 group-hover:bg-white group-hover:text-black">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
