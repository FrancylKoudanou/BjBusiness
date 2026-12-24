import type { ReactNode } from "react";
import { BjLogo } from "@/components/ui/BjLogo";
import { Breadcrumb, type BreadcrumbSegment } from "@/components/ui/breadcrumb";

interface SecondaryPageShellProps {
  onBackHome: () => void;
  breadcrumbItems?: BreadcrumbSegment[];
  children: ReactNode;
}

/**
 * Mise en page dédiée aux pages secondaires : bouton retour à gauche,
 * fil d'Ariane centré au milieu, favicon de la marque à droite, puis contenu.
 */
export function SecondaryPageShell({
  onBackHome,
  breadcrumbItems,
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
      </header>

      <main className="bj-container">{children}</main>
    </div>
  );
}
