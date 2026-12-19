import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TSelectData {
  id: string;
  label: string;
  value: string;
  description?: string;
  icon?: ReactNode;
  disabled?: boolean;
  custom?: ReactNode;
}

export interface SelectProps {
  data: TSelectData[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  title?: string;
  placeholder?: string;
  ariaLabel?: string;
  align?: "left" | "right";
  className?: string;
  triggerClassName?: string;
}

const SELECT_MOTION_CSS = `
@keyframes bj-select-panel-in {
  0% {
    opacity: 0;
    transform: translateY(-4px) scale(0.96);
    border-radius: 26px;
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
    border-radius: 20px;
  }
}
@keyframes bj-select-item-in {
  0% {
    opacity: 0;
    transform: translateY(8px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
.bj-select-panel-enter {
  animation: bj-select-panel-in 260ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
.bj-select-item-enter {
  opacity: 0;
  animation: bj-select-item-in 320ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
@media (prefers-reduced-motion: reduce) {
  .bj-select-panel-enter,
  .bj-select-item-enter {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
`;

export function Select({
  data,
  value,
  defaultValue,
  onChange,
  title = "Choisir une option",
  placeholder = "Sélectionner...",
  ariaLabel,
  align = "left",
  className,
  triggerClassName,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState<string>(() => {
    if (defaultValue) return defaultValue;
    return data[0]?.value ?? "";
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();
  const activeValue = value !== undefined ? value : internalValue;

  const selected =
    data.find((item) => item.value === activeValue) ??
    data[0];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleSelect = (item: TSelectData) => {
    if (item.disabled) return;
    if (value === undefined) {
      setInternalValue(item.value);
    }
    onChange?.(item.value);
    setOpen(false);
  };

  return (
    <div ref={rootRef} className={cn("relative w-full", open && "z-50", className)}>
      <style>{SELECT_MOTION_CSS}</style>

      {/* Déclencheur pilule morphing */}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel || title}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "group w-full h-11 rounded-full border border-noir/15 bg-ivory-soft hover:bg-white hover:border-noir/30 px-2.5 pr-3.5 flex items-center justify-between gap-2.5 text-left transition-all duration-200 cursor-pointer active:scale-[0.985]",
          open && "border-terracotta bg-white ring-2 ring-terracotta/20",
          triggerClassName
        )}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          {selected?.icon !== undefined && (
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-noir/10 bg-white text-[12px] font-mono font-semibold text-noir">
              {selected.icon}
            </span>
          )}
          <span className="truncate text-[13.5px] sm:text-[14px] font-medium text-noir pl-1">
            {selected?.label ?? placeholder}
          </span>
        </span>

        <svg
          viewBox="0 0 20 20"
          className={cn(
            "w-4 h-4 shrink-0 text-noir/65 transition-transform duration-200",
            open && "rotate-180 text-terracotta"
          )}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m5.5 7.5 4.5 4.5 4.5-4.5" />
        </svg>
      </button>

      {/* Panneau déplié fluide */}
      {open && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel || title}
          className={cn(
            "bj-select-panel-enter absolute top-full mt-2 z-50 w-full min-w-[260px] max-w-[min(390px,calc(100vw-32px))] overflow-hidden rounded-[20px] border border-noir/14 bg-white shadow-[0_24px_48px_-16px_rgba(32,37,34,0.28)]",
            align === "right" ? "right-0" : "left-0"
          )}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-noir/10 bg-ivory-soft/75">
            <strong className="font-display text-[13px] font-semibold tracking-[-0.01em] text-noir">
              {title}
            </strong>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer la liste"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-noir/10 hover:bg-noir hover:text-white text-noir transition-colors cursor-pointer"
            >
              <svg
                viewBox="0 0 16 16"
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 4l8 8M12 4 4 12" />
              </svg>
            </button>
          </div>

          <div className="max-h-[260px] overflow-y-auto p-1.5 space-y-0.5">
            {data.map((item, idx) => {
              const isSelected = item.value === activeValue;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  disabled={item.disabled}
                  style={{ animationDelay: `${idx * 28}ms` } as CSSProperties}
                  onClick={() => handleSelect(item)}
                  className={cn(
                    "bj-select-item-enter w-full rounded-[14px] px-3 py-2.5 flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed",
                    isSelected
                      ? "bg-noir text-white"
                      : "text-noir hover:bg-ivory-soft"
                  )}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {item.icon !== undefined && (
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[11px] font-mono font-semibold",
                          isSelected
                            ? "border-white/25 bg-white/15 text-white"
                            : "border-noir/10 bg-white text-noir"
                        )}
                      >
                        {item.icon}
                      </span>
                    )}
                    <div className="min-w-0">
                      <div className="truncate text-[13.5px] font-semibold">
                        {item.label}
                      </div>
                      {item.description && (
                        <div
                          className={cn(
                            "truncate text-[11.5px]",
                            isSelected ? "text-ivory/75" : "text-noir/55"
                          )}
                        >
                          {item.description}
                        </div>
                      )}
                    </div>
                  </div>

                  {item.custom ? (
                    <span className="shrink-0">{item.custom}</span>
                  ) : isSelected ? (
                    <span className="w-5 h-5 rounded-full bg-terracotta text-white grid place-items-center shrink-0">
                      <svg
                        viewBox="0 0 16 16"
                        className="w-3 h-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3.5 8.5 6.5 11.5 12.5 5" />
                      </svg>
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default Select;
