import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";

export const sortOptions = [
  { label: "Relevance", value: "-relevance" },
  { label: "Date added", value: "-created" },
  { label: "Name", value: "name" },
  { label: "Release date", value: "-released" },
  { label: "Popularity", value: "-added" },
  { label: "Average rating", value: "-rating" },
];

interface SortDropdownProps {
  value: string;
  onChange: (value: string) => void;
  defaultValue?: string;
}

export default function SortDropdown({
  value,
  onChange,
  defaultValue = "-added",
}: SortDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<{
    top: number;
    left: number;
    width: number;
  } | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const selectedOption =
    sortOptions.find((option) => option.value === value) ??
    sortOptions.find((option) => option.value === defaultValue) ??
    sortOptions[0];

  const isActive = value !== defaultValue;

  useLayoutEffect(() => {
    if (!isOpen) return;

    const updatePosition = () => {
      const trigger = dropdownRef.current;

      if (!trigger) return;

      const rect = trigger.getBoundingClientRect();

      setPosition({
        top: rect.bottom + 8,
        left: rect.left,
        width: rect.width,
      });
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;

      if (
        !dropdownRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    updatePosition();

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const menu =
    isOpen && position
      ? createPortal(
          <div
            ref={menuRef}
            role="listbox"
            aria-label="Sort games"
            style={{
              position: "fixed",
              top: position.top,
              left: position.left,
              width: position.width,
            }}
            className="z-100 overflow-hidden rounded-xl border border-black/10 bg-white p-1.5 text-zinc-900 shadow-2xl shadow-black/40"
          >
            {sortOptions.map((option) => {
              const selected = option.value === value;

              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                    selected
                      ? "bg-zinc-100 font-medium text-black"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-black"
                  }`}
                >
                  {option.label}
                  {selected && <Check size={15} className="text-black" />}
                </button>
              );
            })}
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <div ref={dropdownRef} className="relative w-full sm:w-56.25">
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          className={`flex h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 ${
            isActive
              ? "border-white bg-white text-black hover:bg-zinc-200"
              : "border-white/[0.07] bg-elevated text-zinc-200 hover:border-white/15 hover:bg-white/5"
          }`}
        >
          <span className="min-w-0 truncate">
            <span className={isActive ? "text-black/60" : "text-zinc-500"}>
              Order by:
            </span>{" "}
            <span className="font-medium">{selectedOption.label}</span>
          </span>

          <ChevronDown
            size={16}
            className={`shrink-0 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            } ${isActive ? "text-black/60" : "text-zinc-500"}`}
          />
        </button>
      </div>
      {menu}
    </>
  );
}
