import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router";

import MainLayout from "../components/layout/MainLayout";
import ScrollToTop from "../components/layout/ScrollToTop";
import NotFoundPage from "../components/ui/NotFoundPage";

// Lazy-loaded pages
const HomePage = lazy(() => import("../features/home/pages/HomePage"));
const DiscoverPage = lazy(
  () => import("../features/discover/pages/DiscoverPage"),
);
const GameDetailsPage = lazy(
  () => import("../features/games/pages/GameDetailsPage"),
);
const ComparePage = lazy(
  () => import("../features/compare/pages/ComparePage"),
);
const FavoritesPage = lazy(
  () => import("../features/favorites/pages/FavoritesPage"),
);
const UpcomingGamesPage = lazy(
  () => import("../features/games/pages/UpcomingGamesPage"),
);
const NewReleasesPage = lazy(
  () => import("../features/games/pages/NewReleasesPage"),
);
const GenresPage = lazy(
  () => import("../features/genres/pages/GenresPage"),
);
const PlatformsPage = lazy(
  () => import("../features/platforms/pages/PlatformsPage"),
);

function PageLoader() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <div className="size-8 animate-spin rounded-full border-2 border-white/10 border-t-white" />
      <p className="text-xs font-medium tracking-wide text-zinc-500">
        Loading...
      </p>
    </div>
  );
};

export default function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="discover" element={<DiscoverPage />} />
            <Route path="upcoming" element={<UpcomingGamesPage />} />
            <Route path="new-releases" element={<NewReleasesPage />} />
            <Route path="favorites" element={<FavoritesPage />} />
            <Route path="compare" element={<ComparePage />} />
            <Route path="genres" element={<GenresPage />} />
            <Route path="platforms" element={<PlatformsPage />} />
            <Route path="games/:slug" element={<GameDetailsPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
