import { NavLink } from "react-router";
import { Menu, Heart, GitCompareArrows } from "lucide-react";
import GameSearch from "../ui/GameSearch";

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export default function Header({ onOpenMobileMenu }: HeaderProps) {
  const actionClass = ({ isActive }: { isActive: boolean }) =>
    `flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-all duration-200 ${
      isActive
        ? "border-white/10 bg-white/[0.09] text-white"
        : "border-transparent text-zinc-400 hover:border-white/[0.07] hover:bg-white/[0.06] hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b border-white/[0.07] bg-background/90 px-3 backdrop-blur-2xl sm:h-18 sm:gap-4 sm:px-6 lg:px-8">
      {/* Mobile menu */}
      <button
        type="button"
        onClick={onOpenMobileMenu}
        aria-label="Open navigation"
        className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-zinc-400 transition hover:bg-white/6 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 lg:hidden"
      >
        <Menu size={21} strokeWidth={1.8} />
      </button>

      {/* Game search */}
      <div className="min-w-0 flex-1">
        <GameSearch />
      </div>

      {/* Quick actions */}
      <nav
        aria-label="Quick navigation"
        className="flex shrink-0 items-center gap-1"
      >
        <NavLink
          to="/favorites"
          aria-label="Favorites"
          title="Favorites"
          className={actionClass}
        >
          <Heart size={19} strokeWidth={1.8} />
        </NavLink>

        <NavLink
          to="/compare"
          aria-label="Compare games"
          title="Compare games"
          className={actionClass}
        >
          <GitCompareArrows size={19} strokeWidth={1.8} />
        </NavLink>
      </nav>
    </header>
  );
}