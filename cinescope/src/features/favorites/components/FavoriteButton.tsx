import { Heart } from "lucide-react";
import { motion } from "motion/react";
import {
  useFavoritesStore,
  type FavoriteMovie,
} from "../../../stores/favoritesStore";

type FavoriteButtonProps = {
  movie: FavoriteMovie;
  className?: string;
};

export default function FavoriteButton({
  movie,
  className = "",
}: FavoriteButtonProps) {
  
  const isFavorite = useFavoritesStore((state) => state.isFavorite(movie.imdbID),);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.9 }}
      onClick={() => toggleFavorite(movie)}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={isFavorite}
      className={`inline-flex items-center justify-center rounded-full border border-white/10 bg-black/40 text-white backdrop-blur-md transition-colors hover:border-brand/50 hover:bg-brand/10 ${className}`}
    >
      <Heart
        size={20}
        className={`transition-colors ${
          isFavorite ? "fill-brand text-brand" : "text-white"
        }`}
      />
    </motion.button>
  );
}
