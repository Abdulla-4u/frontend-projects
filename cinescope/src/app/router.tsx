import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";

import HomePage from "../features/home/pages/HomePage";
import ExplorePage from "../features/explore/pages/ExplorePage";
import MovieDetailsPage from "../features/movies/pages/MovieDetailsPage";
import FavoritesPage from "../features/favorites/pages/FavoritesPage";
import NotFoundPage from "../features/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "explore",
        element: <ExplorePage />,
      },
      {
        path: "movie/:imdbID",
        element: <MovieDetailsPage />,
      },
      {
        path: "favorites",
        element: <FavoritesPage />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
