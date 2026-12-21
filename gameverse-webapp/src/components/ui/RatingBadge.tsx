import { Star } from "lucide-react";

interface RatingBadgeProps {
  rating?: number;
}

export default function RatingBadge({ rating }: RatingBadgeProps) {
  if (!rating) return null;

  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-elevated px-2 py-1 text-xs font-semibold text-foreground">
      <Star size={13} className="fill-amber-400 text-amber-400" />
      {rating.toFixed(1)}
    </span>
  );
}
