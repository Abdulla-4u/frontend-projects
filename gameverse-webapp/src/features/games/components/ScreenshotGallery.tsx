import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, ImageOff, X } from "lucide-react";
import { createPortal } from "react-dom";

interface Screenshot {
  id: number;
  image: string;
}

interface ScreenshotGalleryProps {
  screenshots?: Screenshot[];
  isLoading: boolean;
  gameName: string;
}

export default function ScreenshotGallery({
  screenshots = [],
  isLoading,
  gameName,
}: ScreenshotGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  const touchStartX = useRef<number | null>(null);

  const isOpen = selectedIndex !== null;
  const total = screenshots.length;

  const closeGallery = () => {
    setSelectedIndex(null);
  };

  const showPrevious = () => {
    if (total < 2) return;

    setDirection(-1);
    setSelectedIndex((current) =>
      current === null ? null : (current - 1 + total) % total,
    );
  };

  const showNext = () => {
    if (total < 2) return;

    setDirection(1);
    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % total,
    );
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeGallery();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, total]);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;

    const difference = touchStartX.current - event.changedTouches[0].clientX;

    if (Math.abs(difference) > 50) {
      difference > 0 ? showNext() : showPrevious();
    }

    touchStartX.current = null;
  };

  return (
    <section>
      <div>
        <h2 className="text-xl font-bold tracking-tight text-white">
          Screenshots
        </h2>
        <p className="mt-1 text-sm text-zinc-500">A closer look at the game.</p>
      </div>

      {isLoading ? (
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="aspect-video animate-pulse rounded-xl bg-elevated"
            />
          ))}
        </div>
      ) : screenshots.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {screenshots.slice(0, 8).map((screenshot, index) => (
            <button
              key={screenshot.id}
              type="button"
              onClick={() => {
                setDirection(1);
                setSelectedIndex(index);
              }}
              aria-label={`View screenshot ${index + 1} of ${Math.min(total, 8)}`}
              className="group relative aspect-video cursor-pointer overflow-hidden rounded-xl bg-elevated outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <img
                src={screenshot.image}
                alt={`${gameName} screenshot ${index + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-5 flex min-h-36 items-center justify-center gap-3 rounded-xl border border-white/6 bg-surface text-sm text-zinc-500">
          <ImageOff size={18} />
          No screenshots available.
        </div>
      )}

      {createPortal(
        <AnimatePresence>
          {isOpen && selectedIndex !== null && (
            <motion.div
              key="screenshot-lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              role="dialog"
              aria-modal="true"
              aria-label={`${gameName} screenshots`}
              className="fixed inset-0 z-9999 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md sm:p-8"
              onClick={closeGallery}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Close */}
              <button
                type="button"
                onClick={closeGallery}
                aria-label="Close screenshot viewer"
                className="absolute right-4 top-4 z-20 flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition hover:bg-white/20 sm:right-7 sm:top-7"
              >
                <X size={20} />
              </button>

              {/* Screenshot counter */}
              <div className="absolute left-5 top-5 z-20 text-sm font-medium text-zinc-400 sm:left-8 sm:top-8">
                <span className="text-white">{selectedIndex + 1}</span>
                {" / "}
                {Math.min(total, 8)}
              </div>

              {/* Previous */}
              {total > 1 && (
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    showPrevious();
                  }}
                  aria-label="Previous screenshot"
                  className="absolute left-2 top-1/2 z-20 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition hover:bg-white/20 sm:left-7 sm:size-12"
                >
                  <ChevronLeft size={24} />
                </button>
              )}

              {/* Image */}
              <div
                className="flex h-full w-full max-w-6xl items-center justify-center px-8 sm:px-14"
                onClick={(event) => event.stopPropagation()}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={screenshots[selectedIndex].id}
                    src={screenshots[selectedIndex].image}
                    alt={`${gameName} screenshot ${selectedIndex + 1}`}
                    draggable={false}
                    initial={{
                      opacity: 0,
                      x: direction * 45,
                      scale: 0.98,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      x: direction * -45,
                      scale: 0.98,
                    }}
                    transition={{
                      duration: 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="max-h-[82vh] max-w-full rounded-lg object-contain shadow-2xl"
                  />
                </AnimatePresence>
              </div>

              {/* Next */}
              {total > 1 && (
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    showNext();
                  }}
                  aria-label="Next screenshot"
                  className="absolute right-2 top-1/2 z-20 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition hover:bg-white/20 sm:right-7 sm:size-12"
                >
                  <ChevronRight size={24} />
                </button>
              )}

              {/* Caption */}
              <div className="absolute bottom-5 left-0 right-0 text-center">
                <p className="text-sm text-zinc-400">{gameName}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
}
