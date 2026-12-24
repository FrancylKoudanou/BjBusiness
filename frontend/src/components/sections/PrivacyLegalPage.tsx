import { useEffect, useRef, useState } from "react";
import {
  BJ_ENTITY_INFO,
  COMMISSION_TIERS,
  ESSENTIAL_SEVEN_POINTS,
  TERMS_ARTICLES,
} from "@/data/bjBusinessPolicy";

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
    title: "Protection et usage de vos données personnelles.",
    updatedAt: BJ_ENTITY_INFO.version,
    summary:
      "Conformément à la loi béninoise n° 2017-20 portant Code du numérique et aux règles de l’APDP, BJ BUSINESS collecte uniquement les données utiles à vos devis, commandes et livraisons.",
    blocks: [
      {
        heading: "1. Données collectées",
        paragraphs: [
          "Lorsque vous remplissez un formulaire de sourcing sur mesure, de devis, de contact ou de témoignage, nous enregistrons vos coordonnées (nom ou entreprise, e-mail, numéro WhatsApp), le pays de destination et les détails techniques ou visuels de votre demande.",
        ],
      },
      {
        heading: "2. Utilisation et transmission stricte",
        paragraphs: [
          "Vos données ne sont jamais vendues. Elles ne sont transmises qu’aux prestataires indispensables à l’exécution de votre commande (fournisseurs, transitaires/transporteurs, hébergeur) ou aux autorités lorsque la loi l’exige.",
        ],
      },
      {
        heading: "3. Témoignages publiés",
        paragraphs: [
          "Lorsque vous publiez un retour d’expérience, seuls votre prénom ou nom d’entreprise, votre pays, votre activité facultative et votre avis sont affichés publiquement. Vos coordonnées privées restent confidentielles.",
        ],
      },
      {
        heading: "4. Vos droits (accès, rectification, suppression)",
        paragraphs: [
          `Vous pouvez demander à consulter, rectifier ou supprimer vos données personnelles à tout moment par e-mail à ${BJ_ENTITY_INFO.email}, et saisir l’Autorité de Protection des Données Personnelles (APDP).`,
        ],
      },
    ],
  },
  {
    id: "mentions",
    tabLabel: "Mentions légales",
    title: "Identification officielle de BJ BUSINESS.",
    updatedAt: "IFU · RCCM · République du Bénin",
    summary:
      "Informations légales d’identification de l’établissement exploitant la plateforme bj-business.vercel.app.",
    blocks: [
      {
        heading: "1. Éditeur et exploitant",
        paragraphs: [
          `${BJ_ENTITY_INFO.brand} — ${BJ_ENTITY_INFO.legalForm} exploité par ${BJ_ENTITY_INFO.owner}.`,
          `N° IFU : ${BJ_ENTITY_INFO.ifu} · N° RCCM : ${BJ_ENTITY_INFO.rccm}.`,
          `Siège : ${BJ_ENTITY_INFO.address}.`,
        ],
      },
      {
        heading: "2. Contacts officiels uniquement",
        paragraphs: [
          `E-mail officiel : ${BJ_ENTITY_INFO.email}`,
          `Téléphones / WhatsApp : ${BJ_ENTITY_INFO.phones[0]} et ${BJ_ENTITY_INFO.phones[1]}.`,
          "Seuls ces numéros sont officiels pour le suivi et la finalisation des paiements (avec délivrance systématique d’un reçu).",
        ],
      },
      {
        heading: "3. Droit applicable et litiges",
        paragraphs: [
          "Toute réclamation reçoit un accusé de réception sous 48 heures et une réponse sous 15 jours. À défaut d’accord amiable sous 30 jours, les litiges relèvent des juridictions compétentes du Bénin (Code du numérique, loi n° 2017-20).",
        ],
      },
    ],
  },
  {
    id: "conditions",
    tabLabel: "Conditions & Caution",
    title: "Barème des commissions, caution et délais d’expédition.",
    updatedAt: "Extraits officiels · Articles 01 à 20",
    summary:
      "Rien n’est engagé sans devis accepté et contrat signé électroniquement. Aucun paiement par carte bancaire n’est effectué sur le site.",
    blocks: [
      {
        heading: "1. Barème dégressif des commissions (hors transport et douane)",
        paragraphs: COMMISSION_TIERS.map((t) => `• ${t.range} : ${t.commission} — ${t.scope}`),
      },
      {
        heading: "2. Caution de 15 000 FCFA (uniquement recherche sur mesure)",
        paragraphs: [
          "Aucune caution pour les groupages, le catalogue ou le transit seul (0 FCFA). Une caution de 15 000 FCFA est demandée uniquement pour lancer une recherche sur mesure.",
          "Une fois la recherche lancée, la caution n’est pas remboursée si le Client n’achète pas, sauf deux cas : (1) le Client achète (déduite à 100 % de sa commande), ou (2) BJ BUSINESS ne trouve pas le produit demandé selon ses critères écrits (remboursée).",
        ],
      },
      {
        heading: "3. Délais indicatifs et Clause douanière",
        paragraphs: [
          "Aérien : 15 à 30 jours. Maritime : 60 à 90 jours, comptés à partir du jour d’expédition par le transitaire. Les retards dus aux contrôles sanitaires/douaniers ou encombrements portuaires ne donnent pas lieu à indemnisation ; frais de livraison locale à la charge du Client.",
          "Le Client consommateur dispose d’un délai légal de rétractation de 15 jours ouvrables (art. 348 du Code du numérique, hors biens sur mesure / OEM / ODM).",
        ],
      },
    ],
  },
  {
    id: "donnees",
    tabLabel: "Conditions complètes (20 articles)",
    title: "Intégralité des Conditions d’utilisation et de service.",
    updatedAt: BJ_ENTITY_INFO.version,
    summary:
      "Consultez ci-dessous l’essentiel en 7 points ainsi que l’ensemble des articles 01 à 20.",
    blocks: [
      {
        heading: "L’essentiel en 7 points",
        paragraphs: ESSENTIAL_SEVEN_POINTS.map((p) => `• ${p.subject} : ${p.rule}`),
      },
      ...TERMS_ARTICLES.map((art) => ({
        heading: `${art.code} · ${art.title}`,
        paragraphs: [...art.paragraphs, ...(art.bullets ? art.bullets.map((b) => `• ${b}`) : [])],
      })),
    ],
  },
];

const LEGAL_ANIM_CSS = `
.bj-legal-panel {
  transition:
    opacity 260ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
}
.bj-legal-panel[data-phase="exiting"] {
  opacity: 0;
  transform: translateY(10px);
}
.bj-legal-panel[data-phase="entering"] {
  opacity: 0;
  transform: translateY(-8px);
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
    }, 180);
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
          Retrouvez nos règles de protection des données, nos mentions légales officielles et
          l’ensemble de nos conditions de service.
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
            Contacts officiels : {BJ_ENTITY_INFO.email} · {BJ_ENTITY_INFO.phones[0]}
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
