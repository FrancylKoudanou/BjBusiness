import { useEffect, useRef, useState } from "react";

export type LegalTabId = "confidentialite" | "mentions" | "conditions" | "donnees";

interface LegalSectionContent {
  id: LegalTabId;
  tabLabel: string;
  title: string;
  updatedAt: string;
  summary: string;
  blocks: Array<{
    heading: string;
    paragraphs: string[];
  }>;
}

const LEGAL_TABS: LegalSectionContent[] = [
  {
    id: "confidentialite",
    tabLabel: "Politique de confidentialité",
    title: "Vos données sont traitées uniquement pour gérer vos demandes.",
    updatedAt: "Mise à jour : Décembre 2026",
    summary:
      "BJ Business collecte le strict minimum d’informations pour étudier vos besoins de sourcing, chiffrer vos expéditions et assurer le suivi avec vous.",
    blocks: [
      {
        heading: "1. Données collectées",
        paragraphs: [
          "Lorsque vous remplissez un formulaire de sourcing personnalisé, de devis, de contact ou de témoignage, nous enregistrons uniquement les informations que vous saisissez : nom ou entreprise, e-mail ou numéro WhatsApp, pays de destination, description de votre produit et éventuelles références ou photos jointes.",
        ],
      },
      {
        heading: "2. Utilisation des informations",
        paragraphs: [
          "Vos coordonnées servent exclusivement à rechercher des fournisseurs adaptés en Chine, préparer vos cotations usine et transport, et vous communiquer l’avancement de votre dossier.",
          "Vos données ne sont jamais vendues, louées ni partagées à des tiers à des fins publicitaires.",
        ],
      },
      {
        heading: "3. Témoignages publiés",
        paragraphs: [
          "Lorsque vous publiez un retour d’expérience, seuls votre prénom ou nom d’entreprise, votre pays, votre activité facultative et votre message apparaissent publiquement. Vos coordonnées privées ne sont jamais affichées sur le site.",
        ],
      },
      {
        heading: "4. Conservation et suppression",
        paragraphs: [
          "Vous pouvez demander à consulter, rectifier ou supprimer vos informations personnelles à tout moment en nous écrivant directement à contact@bjbusiness.com.",
        ],
      },
    ],
  },
  {
    id: "mentions",
    tabLabel: "Mentions légales",
    title: "Informations légales de la plateforme BJ Business.",
    updatedAt: "Éditeur · BJ Business",
    summary:
      "Plateforme d’accompagnement au sourcing produit, vérification fournisseur et logistique internationale entre la Chine et l’Afrique.",
    blocks: [
      {
        heading: "1. Éditeur du site",
        paragraphs: [
          "BJ Business — Service d’approvisionnement, contrôle et fret Chine → Afrique de l’Ouest et Centrale (Togo, Bénin, Côte d’Ivoire, Sénégal, Cameroun).",
          "Contact officiel : contact@bjbusiness.com",
        ],
      },
      {
        heading: "2. Nature de l’activité",
        paragraphs: [
          "BJ Business accompagne les entreprises, commerçants et particuliers dans l’identification d’usines en Chine, le suivi de commande avec commission transparente de 1 %, la réception en entrepôt et l’expédition maritime ou aérienne.",
        ],
      },
      {
        heading: "3. Propriété intellectuelle",
        paragraphs: [
          "Tous les textes, visuels, composants d’interface et éléments graphiques présentés sur cette plateforme appartiennent à BJ Business. Toute reproduction sans autorisation écrite est interdite.",
        ],
      },
    ],
  },
  {
    id: "conditions",
    tabLabel: "Conditions & Caution",
    title: "Règles de fonctionnement, commission et caution sourcing.",
    updatedAt: "Transparence tarifaire",
    summary:
      "Chaque demande suit un cadre clair avant tout engagement financier : vous validez toujours le devis final avant le lancement.",
    blocks: [
      {
        heading: "1. Commission de 1 %",
        paragraphs: [
          "Pour le sourcing et la gestion complète d’achat auprès des fournisseurs en Chine, BJ Business applique une commission transparente fixe de 1 % par article commandé, affichée dès la proposition.",
        ],
      },
      {
        heading: "2. Caution de 10 000 F CFA (sourcing personnalisé)",
        paragraphs: [
          "Le lancement d’une recherche sourcing personnalisée requiert une caution unique de 10 000 F CFA. Cette somme garantit le sérieux de la demande et est intégralement déduite de votre facture finale dès validation de commande.",
          "En cas d’annulation de votre part après le démarrage des recherches, cette caution reste non remboursable.",
        ],
      },
      {
        heading: "3. Expédition seule (mode Logistique)",
        paragraphs: [
          "Si vous avez déjà acheté votre marchandise et souhaitez uniquement la faire réceptionner, contrôler et expédier depuis nos entrepôts chinois, aucune caution de recherche n’est facturée.",
        ],
      },
    ],
  },
  {
    id: "donnees",
    tabLabel: "Cookies & Sécurité",
    title: "Navigation sobre et protection de vos échanges.",
    updatedAt: "Zéro pistage publicitaire",
    summary:
      "Notre site privilégie la simplicité : aucune régie publicitaire tierce ne suit votre navigation sur BJ Business.",
    blocks: [
      {
        heading: "1. Fonctionnement technique uniquement",
        paragraphs: [
          "Seules les informations techniques strictement nécessaires au chargement des pages, à l’affichage fluide et à la mémorisation temporaire de votre navigation sont utilisées.",
        ],
      },
      {
        heading: "2. Liens externes",
        paragraphs: [
          "Lorsque vous ouvrez une plateforme partenaire (Alibaba, 1688, Made-in-China ou AliExpress) pour repérer un article, vous consultez ces sites selon leurs propres règles de confidentialité.",
        ],
      },
    ],
  },
];

const LEGAL_ANIM_CSS = `
.bj-legal-panel {
  transition:
    opacity 220ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 260ms cubic-bezier(0.22, 1, 0.36, 1);
}
.bj-legal-panel[data-phase="exiting"] {
  opacity: 0;
  transform: translateY(8px);
}
.bj-legal-panel[data-phase="entering"] {
  opacity: 0;
  transform: translateY(-6px);
}
.bj-legal-panel[data-phase="visible"] {
  opacity: 1;
  transform: none;
}
@media (prefers-reduced-motion: reduce) {
  .bj-legal-panel {
    transition: none !important;
    transform: none !important;
    opacity: 1 !important;
  }
}
`;

interface PrivacyLegalPageProps {
  onOpenContact: () => void;
  onRequestQuote: () => void;
}

export function PrivacyLegalPage({
  onOpenContact,
  onRequestQuote,
}: PrivacyLegalPageProps) {
  const [activeTabId, setActiveTabId] = useState<LegalTabId>("confidentialite");
  const [phase, setPhase] = useState<"visible" | "exiting" | "entering">("visible");
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const switchTab = (nextId: LegalTabId) => {
    if (nextId === activeTabId) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    setPhase("exiting");
    timerRef.current = window.setTimeout(() => {
      setActiveTabId(nextId);
      setPhase("entering");
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = requestAnimationFrame(() => {
          setPhase("visible");
        });
      });
    }, 150);
  };

  const current = LEGAL_TABS.find((t) => t.id === activeTabId) ?? LEGAL_TABS[0];

  return (
    <section aria-labelledby="legal-heading" className="space-y-10 sm:space-y-12 max-w-[960px] mx-auto">
      <style>{LEGAL_ANIM_CSS}</style>

      {/* En-tête simple directement avec le grand titre */}
      <div className="text-center space-y-4 max-w-[780px] mx-auto">
        <h1 id="legal-heading" className="bj-display-xl">
          Confidentialité &amp; informations légales.
        </h1>
        <p className="bj-body-muted text-[16px] sm:text-[17.5px]">
          Retrouvez en toute simplicité nos règles sur vos données, nos mentions légales et les
          conditions transparentes qui encadrent nos services.
        </p>
      </div>

      {/* Boutons pour basculer simplement d'une clause à l'autre */}
      <div
        role="tablist"
        aria-label="Rubriques juridiques et confidentialité"
        className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
      >
        {LEGAL_TABS.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => switchTab(tab.id)}
              className={isActive ? "bj-pill bj-pill-active" : "bj-pill"}
            >
              {tab.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Contenu clair et minimaliste */}
      <article
        data-phase={phase}
        className="bj-legal-panel rounded-[26px] border border-noir/10 bg-white p-6 sm:p-10 shadow-card space-y-8"
      >
        <div className="space-y-2.5 pb-6 border-b border-noir/10">
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-noir/50">
            {current.updatedAt}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-noir">
            {current.title}
          </h2>
          <p className="bj-body-muted text-[15px]">{current.summary}</p>
        </div>

        <div className="space-y-6">
          {current.blocks.map((block) => (
            <div key={block.heading} className="space-y-2">
              <h3 className="font-display text-[17.5px] font-semibold tracking-[-0.015em] text-noir">
                {block.heading}
              </h3>
              <div className="space-y-2 text-[14.5px] sm:text-[15px] leading-[1.7] text-noir/72">
                {block.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-noir/10 flex flex-wrap items-center justify-between gap-4">
          <span className="text-[13.5px] text-noir/60">
            Une question sur vos données ou nos conditions ?
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={onOpenContact} className="bj-btn bj-btn-outline h-10 px-5 text-[13.5px]">
              Nous contacter
            </button>
            <button type="button" onClick={onRequestQuote} className="bj-btn bj-btn-dark h-10 px-5 text-[13.5px]">
              Demander un devis
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}

export default PrivacyLegalPage;
