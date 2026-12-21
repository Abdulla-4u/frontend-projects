import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { format } from "date-fns";
import {
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { DayPicker, type DateRange } from "react-day-picker";

interface DateRangeCalendarProps {
  value?: DateRange;
  onApply: (range: DateRange | undefined) => void;
}

interface CalendarPosition {
  top: number;
  left: number;
  width: number;
}

export default function DateRangeCalendar({
  value,
  onApply,
}: DateRangeCalendarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState<DateRange | undefined>(value);
  const [position, setPosition] = useState<CalendarPosition | null>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const hasSelection = Boolean(value?.from);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const width = Math.min(340, window.innerWidth - 24);
    const estimatedHeight = 440;

    const left = Math.max(
      12,
      Math.min(rect.left, window.innerWidth - width - 12),
    );

    const spaceBelow = window.innerHeight - rect.bottom;
    const top =
      spaceBelow >= estimatedHeight + 10
        ? rect.bottom + 10
        : Math.max(12, rect.top - estimatedHeight - 10);

    setPosition({ top, left, width });
  }, []);

  useLayoutEffect(() => {
    if (!isOpen) {
      setPosition(null);
      return;
    }

    setDraft(value);
    updatePosition();

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;

      if (
        !triggerRef.current?.contains(target) &&
        !panelRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [isOpen, value, updatePosition]);

  const handleApply = () => {
    onApply(draft);
    setIsOpen(false);
  };

  const handleClear = () => {
    setDraft(undefined);
    onApply(undefined);
    setIsOpen(false);
  };

  const getLabel = () => {
    if (!value?.from) return "Release date";

    if (!value.to) return format(value.from, "MMM d, yyyy");

    return `${format(value.from, "MMM d")} – ${format(value.to, "MMM d, yyyy")}`;
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors ${
          hasSelection
            ? "border-white bg-white text-black"
            : "border-white/10 bg-elevated text-zinc-300 hover:border-white/20 hover:text-white"
        }`}
      >
        <CalendarDays size={15} />
        <span>{getLabel()}</span>
        <ChevronDown
          size={14}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen &&
        position &&
        createPortal(
          <div
            ref={panelRef}
            role="dialog"
            aria-label="Select release date range"
            style={{
              position: "fixed",
              top: position.top,
              left: position.left,
              width: position.width,
              maxHeight: "calc(100vh - 24px)",
              overflowY: "auto",
            }}
            className="z-200 rounded-xl border border-white/10 bg-[#17171C] p-4 shadow-2xl shadow-black/50"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Release date
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  Choose a date range
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close calendar"
                className="cursor-pointer rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <DayPicker
              mode="range"
              selected={draft}
              onSelect={setDraft}
              showOutsideDays
              className="mx-auto"
              classNames={{
                months: "flex justify-center",
                month: "w-full",
                month_caption: "mb-4 flex h-8 items-center justify-center",
                caption_label: "text-sm font-semibold text-white",
                nav: "absolute right-0 top-0 flex items-center gap-1",
                button_previous:
                  "inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-zinc-400 hover:bg-white/10 hover:text-white",
                button_next:
                  "inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-zinc-400 hover:bg-white/10 hover:text-white",
                month_grid: "w-full border-collapse",
                weekdays: "flex",
                weekday:
                  "flex-1 py-2 text-center text-xs font-medium text-zinc-500",
                week: "mt-1 flex w-full",
                day: "flex-1 p-0 text-center",
                day_button:
                  "mx-auto flex size-9 cursor-pointer items-center justify-center rounded-lg text-sm text-zinc-300 transition-colors hover:bg-white/10 hover:text-white",
                selected: "!bg-white !text-black",
                range_start: "!bg-white !text-black rounded-l-lg",
                range_end: "!bg-white !text-black rounded-r-lg",
                range_middle: "!bg-white/10 !text-white rounded-none",
                today: "font-bold text-white",
                outside: "text-zinc-700",
                disabled: "cursor-not-allowed text-zinc-700 opacity-40",
                hidden: "invisible",
              }}
              components={{
                Chevron: ({ orientation }) =>
                  orientation === "left" ? (
                    <ChevronLeft size={16} />
                  ) : (
                    <ChevronRight size={16} />
                  ),
              }}
            />

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={handleClear}
                className="cursor-pointer text-sm font-medium text-zinc-400 transition-colors hover:text-white"
              >
                Clear
              </button>

              <button
                type="button"
                onClick={handleApply}
                className="cursor-pointer rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-zinc-200"
              >
                Apply
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
