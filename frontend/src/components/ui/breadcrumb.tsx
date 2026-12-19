import { Fragment } from "react";
import { cn } from "@/lib/utils";

export interface BreadcrumbSegment {
  label: string;
  onClick?: () => void;
  hideOnXs?: boolean;
}

export interface BreadcrumbProps {
  onHomeClick: () => void;
  items: BreadcrumbSegment[];
  className?: string;
}

/**
 * Fil d'Ariane compact intégré en haut des pages secondaires pour situer l'utilisateur en un coup d'œil.
 */
export function Breadcrumb({ onHomeClick, items, className }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Fil d'Ariane"
      className={cn(
        "flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 rounded-full border border-noir/10 bg-white/65 px-2.5 sm:px-3.5 py-1.5 text-[12px] sm:text-[13px] font-medium text-noir/60 backdrop-blur-sm",
        className
      )}
    >
      <button
        type="button"
        onClick={onHomeClick}
        aria-label="Retour à l'accueil"
        className="grid place-items-center rounded-full p-0.5 text-noir/65 hover:text-terracotta transition-colors cursor-pointer"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 7.609c.352 0 .69.122.96.343l.111.1 6.25 6.25v.001a1.5 1.5 0 0 1 .445 1.071v7.5a.89.89 0 0 1-.891.891H9.125a.89.89 0 0 1-.89-.89v-7.5l.006-.149a1.5 1.5 0 0 1 .337-.813l.1-.11 6.25-6.25c.285-.285.67-.444 1.072-.444Zm5.984 7.876L16 9.5l-5.984 5.985v6.499h11.968z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth=".12"
          />
        </svg>
      </button>

      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <Fragment key={`${item.label}-${idx}`}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              className={cn(
                "shrink-0 text-noir/30",
                item.hideOnXs && "hidden sm:block"
              )}
            >
              <path
                d="m14.413 10.663-6.25 6.25a.939.939 0 1 1-1.328-1.328L12.42 10 6.836 4.413a.939.939 0 1 1 1.328-1.328l6.25 6.25a.94.94 0 0 1-.001 1.328"
                fill="currentColor"
              />
            </svg>

            {isLast ? (
              <span
                aria-current="page"
                className="font-semibold text-terracotta truncate max-w-[165px] sm:max-w-[240px]"
              >
                {item.label}
              </span>
            ) : item.onClick ? (
              <button
                type="button"
                onClick={item.onClick}
                className={cn(
                  "text-noir/65 hover:text-noir transition-colors cursor-pointer truncate max-w-[130px]",
                  item.hideOnXs && "hidden sm:inline"
                )}
              >
                {item.label}
              </button>
            ) : (
              <span
                className={cn(
                  "text-noir/55 truncate max-w-[130px]",
                  item.hideOnXs && "hidden sm:inline"
                )}
              >
                {item.label}
              </span>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}

export default Breadcrumb;
