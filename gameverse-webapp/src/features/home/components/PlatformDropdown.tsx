import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";

const platformOptions = [
  { label: "All platforms", value: "" },
  { label: "PC", value: "4" },
  { label: "PlayStation 5", value: "187" },
  { label: "Xbox Series X/S", value: "186" },
  { label: "Nintendo Switch", value: "7" },
];

interface PlatformDropdownProps {
  value: string;
  onChange: (value: string) => void;
}

interface MenuPosition {
  top: number;
  left: number;
  width: number;
}

export default function PlatformDropdown({
  value,
  onChange,
}: PlatformDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<MenuPosition | null>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const selectedOption =
    platformOptions.find((option) => option.value === value) ??
    platformOptions[0];

  const isActive = value !== "";

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const menuWidth = rect.width;

    // Keep the menu inside the viewport on smaller screens.
    const left = Math.max(
      12,
      Math.min(rect.left, window.innerWidth - menuWidth - 12),
    );

    setPosition({
      top: rect.bottom + 8,
      left,
      width: menuWidth,
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    updatePosition();

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;

      if (
        !triggerRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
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
  }, [isOpen, updatePosition]);

  function handleToggle() {
    if (!isOpen) updatePosition();
    setIsOpen((open) => !open);
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={`flex h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 sm:w-50 ${
          isActive
            ? "border-white bg-white text-black hover:bg-zinc-200"
            : "border-white/[0.07] bg-elevated text-zinc-200 hover:border-white/15 hover:bg-white/5"
        }`}
      >
        <span className="truncate">{selectedOption.label}</span>

        <ChevronDown
          size={16}
          className={`shrink-0 transition-transform ${
            isOpen ? "rotate-180" : ""
          } ${isActive ? "text-black/60" : "text-zinc-500"}`}
        />
      </button>

      {isOpen &&
        position &&
        createPortal(
          <div
            ref={menuRef}
            role="listbox"
            aria-label="Select platform"
            style={{
              position: "fixed",
              top: position.top,
              left: position.left,
              width: position.width,
            }}
            className="z-100 overflow-hidden rounded-xl border border-black/10 bg-white p-1.5 text-zinc-900 shadow-2xl shadow-black/30"
          >
            {platformOptions.map((option) => {
              const selected = option.value === value;

              return (
                <button
                  key={option.value || "all"}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${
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
        )}
    </>
  );
}
