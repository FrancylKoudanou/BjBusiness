import { useEffect, useId, useRef, useState } from "react";
import { NAV_ITEMS, type NavItemConfig } from "@/types/navigation";

interface FloatingNavbarProps {
  activeNavId: string;
  onSelectItem: (item: NavItemConfig) => void;
  onOpenContact: () => void;
}

export function FloatingNavbar({
  activeNavId,
  onSelectItem,
  onOpenContact,
}: FloatingNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleItemClick = (item: NavItemConfig) => {
    setIsOpen(false);
    onSelectItem(item);
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center pointer-events-none"
    >
      {/* Menu Popover au-dessus du dock */}
      <nav
        id={menuId}
        aria-label="Navigation des pages dédiées"
        aria-hidden={!isOpen}
        {...(!isOpen ? ({ inert: "" } as Record<string, string>) : {})}
        className={`pointer-events-auto mb-3 w-[min(460px,calc(100vw-28px))] rounded-[22px] overflow-hidden transition-all duration-300 origin-bottom ${
          isScrolled ? "bj-dock-glass bj-dock-glass-scrolled" : "bj-dock-glass"
        } ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100 visible"
            : "opacity-0 translate-y-3 scale-[0.97] invisible pointer-events-none"
        }`}
      >
        {/* Reflet lumineux subtil en haut du menu (capture 2) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/[0.11] to-transparent"
        />

        <ul className="relative z-10 px-4 sm:px-5 py-2" role="menu">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeNavId === item.id;
            const isHighlighted = hoveredId === item.id || (hoveredId === null && isActive);
            const isLast = idx === NAV_ITEMS.length - 1;

            return (
              <li
                key={item.id}
                className={!isLast ? "border-b border-dashed border-white/[0.14]" : ""}
                role="none"
              >
                <button
                  type="button"
                  role="menuitem"
                  tabIndex={isOpen ? 0 : -1}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => handleItemClick(item)}
                  className="relative w-full py-4 px-3 flex items-center text-left rounded-xl transition-all duration-200 group"
                >
                  {/* Barre verticale gauche au survol / actif (capture 3) */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-1 top-3 bottom-3 w-[2.5px] rounded-full transition-all duration-200 ${
                      isHighlighted
                        ? isActive
                          ? "bg-terracotta opacity-100 scale-y-100"
                          : "bg-white opacity-100 scale-y-100"
                        : "bg-white opacity-0 scale-y-50"
                    }`}
                  />

                  <span
                    className={`flex items-baseline gap-3.5 transition-transform duration-200 ${
                      isHighlighted ? "translate-x-2.5" : "translate-x-0"
                    }`}
                  >
                    <span
                      className={`font-mono text-[12px] tracking-[0.04em] transition-colors ${
                        isActive
                          ? "text-terracotta font-medium"
                          : isHighlighted
                          ? "text-white/90"
                          : "text-white/45"
                      }`}
                    >
                      {item.index}
                    </span>
                    <span
                      className={`font-display text-[17px] sm:text-[18.5px] font-semibold tracking-[-0.02em] transition-colors ${
                        isHighlighted ? "text-white" : "text-white/75"
                      }`}
                    >
                      {item.label}
                    </span>
                  </span>

                  {/* Repère visuel discret au survol / actif */}
                  <span
                    className={`ml-auto font-mono text-[11px] tracking-[0.08em] transition-opacity duration-200 ${
                      isHighlighted ? "opacity-80 text-ivory/85" : "opacity-0"
                    }`}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Dock flottant centré en bas (capture 1) */}
      <div
        className={`pointer-events-auto rounded-[16px] p-1.5 flex items-center gap-1.5 transition-all duration-300 ${
          isScrolled ? "bj-dock-glass bj-dock-glass-scrolled" : "bj-dock-glass"
        }`}
      >
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={menuId}
          aria-label={isOpen ? "Fermer le menu de navigation" : "Ouvrir le menu de navigation"}
          onClick={() => setIsOpen((prev) => !prev)}
          className="w-11 h-11 rounded-[11px] grid place-items-center text-white/90 hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
        >
          {isOpen ? (
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            setIsOpen(false);
            onOpenContact();
          }}
          className={`h-11 px-5 rounded-[11px] text-white text-[14px] font-medium tracking-[-0.01em] transition-colors cursor-pointer whitespace-nowrap ${
            activeNavId === "contact"
              ? "bg-terracotta"
              : "bg-white/[0.09] hover:bg-terracotta"
          }`}
        >
          Nous contacter
        </button>
      </div>
    </div>
  );
}
