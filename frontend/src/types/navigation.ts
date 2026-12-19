export type AppPageId =
  | "home"
  | "promesse"
  | "sourcing"
  | "parcours"
  | "devis"
  | "contact"
  | "marketplace"
  | "temoignage"
  | "confidentialite";

export interface NavItemConfig {
  index: string;
  id: string;
  label: string;
  type: "page" | "section";
  page: AppPageId;
  sectionId?: string;
}

/**
 * La navbar flottante place l'Accueil en premier, suivi des pages secondaires dédiées.
 */
export const NAV_ITEMS: NavItemConfig[] = [
  {
    index: "[01]",
    id: "accueil",
    label: "Accueil",
    type: "page",
    page: "home",
  },
  {
    index: "[02]",
    id: "la-promesse",
    label: "La Promesse",
    type: "page",
    page: "promesse",
  },
  {
    index: "[03]",
    id: "sourcing-personnalise",
    label: "Le sourcing personnalisé",
    type: "page",
    page: "sourcing",
  },
  {
    index: "[04]",
    id: "parcours-et-hubs",
    label: "Parcours & Hubs",
    type: "page",
    page: "parcours",
  },
];
