import { useState } from "react";
import { Film } from "lucide-react";

type MoviePosterProps = {
  src?: string;
  alt: string;
  className?: string;
};

export default function MoviePoster({
  src,
  alt,
  className = "",
}: MoviePosterProps) {
  const [hasError, setHasError] = useState(false);

  const isValidSource =
    Boolean(src) && src !== "N/A" && !hasError;

  return (
    <div
      className={`relative isolate overflow-hidden bg-surface-elevated ${className}`}
    >
      {isValidSource ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setHasError(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={`${alt} unavailable`}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-linear-to-br from-[#202027] via-[#15151b] to-[#0c0c10] text-zinc-600"
        >
          <div className="flex size-14 items-center justify-center rounded-2xl border border-white/[0.07] bg-white/4">
            <Film size={26} strokeWidth={1.3} />
          </div>

          <div className="px-3 text-center">
            <p className="text-xs font-medium text-zinc-400">
              Poster unavailable
            </p>
            <p className="mt-1 text-[10px] text-zinc-600">
              Artwork not available
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
