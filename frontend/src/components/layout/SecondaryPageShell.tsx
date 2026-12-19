import type { ReactNode } from "react";
import { BjLogo } from "@/components/ui/BjLogo";
import { Breadcrumb, type BreadcrumbSegment } from "@/components/ui/breadcrumb";

export interface SecondaryFilterOption {
  id: string;
  label: string;
}

interface SecondaryPageShellProps {
  onBackHome: () => void;
  breadcrumbItems?: BreadcrumbSegment[];
  filters?: SecondaryFilterOption[];
  activeFilterId?: string;
  onSelectFilter?: (filterId: string) => void;
  children: ReactNode;
}

/**
 * Mise en page dédiée aux pages secondaires : bouton retour à gauche,
 * fil d'Ariane centré au milieu, favicon de la marque à droite, puis contenu.
 */
export function SecondaryPageShell({
  onBackHome,
  breadcrumbItems,
  filters,
  activeFilterId,
  onSelectFilter,
  children,
}: SecondaryPageShellProps) {
  return (
    <div className="min-h-screen bg-ivory text-noir pb-36">
      <header className="bj-container pt-7 sm:pt-10 pb-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Bouton retour vers l'accueil à gauche */}
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Retour à la page d'accueil"
            className="group shrink-0 inline-flex items-center gap-2 rounded-full border border-noir/15 bg-white/65 hover:bg-white hover:border-noir/35 h-10 sm:h-11 px-3 sm:px-4 transition-all cursor-pointer"
          >
            <svg
              viewBox="0 0 20 20"
              className="w-4 h-4 text-noir transition-transform duration-200 group-hover:-translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M16 10H4M9 5l-5 5 5 5" />
            </svg>
            <span className="hidden sm:inline font-sans text-[13.5px] font-medium text-noir">
              Retour
            </span>
          </button>

          {/* Fil d'Ariane centré pour situer la page active en un coup d'œil */}
          {breadcrumbItems && breadcrumbItems.length > 0 && (
            <div className="min-w-0 flex justify-center">
              <Breadcrumb onHomeClick={onBackHome} items={breadcrumbItems} />
            </div>
          )}

          {/* Favicon de marque à droite (équilibre + lien accueil) */}
          <button
            type="button"
            onClick={onBackHome}
            aria-label="BJ Business — Accueil"
            className="shrink-0 rounded-xl transition-opacity hover:opacity-85 cursor-pointer"
          >
            <BjLogo size={36} />
          </button>
        </div>

        {/* Barre de filtres pilules en haut sur desktop uniquement (sur mobile/tablette, les boutons suivent le titre) */}
        {filters && filters.length > 0 && onSelectFilter && (
          <div className="hidden lg:flex mt-9 flex-wrap items-start justify-center gap-2.5">
            {filters.map((filter) => {
              const isActive = activeFilterId === filter.id;
              return (
                <div key={filter.id} className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => onSelectFilter(filter.id)}
                    aria-pressed={isActive}
                    className={isActive ? "bj-pill bj-pill-active" : "bj-pill"}
                  >
                    {filter.label}
                  </button>
                  <span
                    aria-hidden="true"
                    className={`mt-1.5 text-noir transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <svg
                      viewBox="0 0 12 8"
                      className="w-2.5 h-2"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1.5 6.5 6 2l4.5 4.5" />
                    </svg>
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </header>

      <main className="bj-container">{children}</main>
    </div>
  );
}
