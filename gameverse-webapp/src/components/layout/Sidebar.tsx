import {
  Gamepad2,
  Home,
  Compass,
  CalendarDays,
  Clock,
  Heart,
  GitCompareArrows,
  Tags,
  Monitor,
  X,
} from "lucide-react";
import { NavLink } from "react-router";

interface SidebarProps {
  isMobile?: boolean;
  onClose?: () => void;
}

interface NavItem {
  name: string;
  path: string;
  icon: React.ElementType;
  end?: boolean;
}

const discoverNavigation: NavItem[] = [
  { name: "Home", path: "/", icon: Home, end: true },
  { name: "Discover", path: "/discover", icon: Compass },
  { name: "Genres", path: "/genres", icon: Tags },
  { name: "Platforms", path: "/platforms", icon: Monitor },
  { name: "New Releases", path: "/new-releases", icon: CalendarDays },
  { name: "Upcoming", path: "/upcoming", icon: Clock },
];

const libraryNavigation: NavItem[] = [
  { name: "Favorites", path: "/favorites", icon: Heart },
  { name: "Compare", path: "/compare", icon: GitCompareArrows },
];

interface NavigationGroupProps {
  title: string;
  items: NavItem[];
  onNavigate?: () => void;
}

function NavigationGroup({
  title,
  items,
  onNavigate,
}: NavigationGroupProps) {
  return (
    <section className="space-y-2.5">
      <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
        {title}
      </p>

      <nav className="space-y-1" aria-label={title}>
        {items.map(({ name, path, icon: Icon, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150 ${
                isActive
                  ? "bg-white/9 text-white"
                  : "text-zinc-400 hover:bg-white/4.5 hover:text-zinc-100"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span
                    className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-white"
                    aria-hidden="true"
                  />
                )}

                <Icon
                  size={18}
                  strokeWidth={isActive ? 2 : 1.7}
                  className={
                    isActive
                      ? "text-white"
                      : "text-zinc-500 transition-colors group-hover:text-zinc-300"
                  }
                  aria-hidden="true"
                />

                <span>{name}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </section>
  );
}

export default function Sidebar({
  isMobile = false,
  onClose,
}: SidebarProps) {
  return (
    <aside className="relative z-30 flex h-full w-62.5 shrink-0 flex-col border-r border-white/6 bg-[#0C0C0E]">
      {/* Logo */}
      <div className="flex h-18 shrink-0 items-center justify-between border-b border-white/6 px-5">
        <NavLink
          to="/"
          onClick={onClose}
          aria-label="GameVerse home"
          className="group flex items-center gap-3"
        >
          <div className="flex size-9 items-center justify-center rounded-xl bg-white text-black transition-transform duration-200 group-hover:scale-[1.04]">
            <Gamepad2 size={21} strokeWidth={2.1} />
          </div>

          <span className="text-[17px] font-bold tracking-tight text-white">
            GameVerse
          </span>
        </NavLink>

        {isMobile && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="cursor-pointer rounded-lg p-2 text-zinc-400 transition-colors hover:bg-white/6 hover:text-white"
          >
            <X size={19} />
          </button>
        )}
      </div>

      {/* Navigation */}
      <div className="scrollbar-hide flex-1 space-y-8 overflow-y-auto px-3 py-7">
        <NavigationGroup
          title="Discover"
          items={discoverNavigation}
          onNavigate={onClose}
        />

        <NavigationGroup
          title="Your Library"
          items={libraryNavigation}
          onNavigate={onClose}
        />
      </div>

      {/* Footer */}
      <div className="shrink-0 border-t border-white/6 px-4 py-4">
        <p className="text-center text-[11px] font-medium tracking-wide text-zinc-600">
          GameVerse <span className="mx-1 text-zinc-700">·</span> Discover your next world.
        </p>
      </div>
    </aside>
  );
}
