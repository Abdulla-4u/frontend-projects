import { Gamepad2 } from "lucide-react";
import { useState } from "react";

interface GameImageProps {
  src?: string | null;
  alt: string;
  className?: string;
}

export default function GameImage({
  src,
  alt,
  className = "",
}: GameImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex items-center justify-center bg-elevated text-muted ${className}`}
      >
        <Gamepad2 size={32} strokeWidth={1.4} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}
