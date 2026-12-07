import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { Clapperboard, Heart, Menu, Search, X } from "lucide-react";

const navigation = [
  { name: "Home", path: "/", end: true },
  { name: "Explore", path: "/explore", end: false },
  { name: "Favorites", path: "/favorites", end: false },
];

export default function Navbar() {
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    const difference = latest - previous;

    setIsScrolled(latest > 30);

    if (latest < 80) {
      setIsHidden(false);
      return;
    }

    if (difference > 8) {
      setIsHidden(true);
      setIsMobileMenuOpen(false);
    } else if (difference < -8) {
      setIsHidden(false);
    }
  });

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: isHidden ? "-100%" : "0%" }}
      transition={{
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`fixed inset-x-0 top-0 z-50 w-full border-b backdrop-blur-xl transition-colors duration-300 ${
        isScrolled
          ? "border-white/[0.07] bg-background/90"
          : "border-transparent bg-background/30"
      }`}
    >
      <nav className="page-container flex h-18 items-center justify-between gap-4 sm:h-20">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="flex shrink-0 items-center gap-2"
          aria-label="CineScope home"
        >
          <Clapperboard className="size-6 text-brand sm:size-7" />

          <span className="font-display text-xl tracking-wide text-white sm:text-2xl">
            CINE<span className="text-brand">SCOPE</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-link"
                      className="absolute inset-0 rounded-full border border-white/8 bg-white/[0.07]"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden shrink-0 items-center md:flex">
          <Link
            to="/explore"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-all hover:border-brand/40 hover:bg-brand/10 hover:text-white"
          >
            <Search className="size-4 transition-transform group-hover:scale-110" />
            <span>Search movies</span>
          </Link>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            to="/favorites"
            onClick={closeMobileMenu}
            aria-label="Favorites"
            className="flex size-10 items-center justify-center rounded-full text-zinc-300 transition-colors hover:bg-white/[0.07] hover:text-white"
          >
            <Heart className="size-5" />
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/4 text-white transition-colors hover:bg-white/8"
          >
            {isMobileMenuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/[0.07] bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="page-container space-y-2 py-4">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                >
                  <NavLink
                    to={item.path}
                    end={item.end}
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-brand/10 text-white"
                          : "text-zinc-400 hover:bg-white/5 hover:text-white"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.name}</span>
                        {isActive && (
                          <span className="size-1.5 rounded-full bg-brand" />
                        )}
                      </>
                    )}
                  </NavLink>
                </motion.div>
              ))}

              <Link
                to="/explore"
                onClick={closeMobileMenu}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/4 px-4 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-brand/40 hover:text-white"
              >
                <Search className="size-4 text-brand" />
                Search movies
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
