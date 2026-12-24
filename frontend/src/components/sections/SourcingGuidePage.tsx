import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Onboarding01, type OnboardingStepItem } from "@/components/ui/onboarding-01";
import { DieCutSticker, StickerGlyph, type StickerGlyphName } from "@/components/ui/VectorStickers";

type SwapPhase = "visible" | "exiting" | "entering";

interface SourcingTrack {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  glyph: StickerGlyphName;
  tag: string;
  deliverables: string[];
  minLead: string;
  idealFor: string;
  costModel: string;
}

const SOURCING_TRACKS: SourcingTrack[] = [
  {
    id: "photo",
    code: "01",
    title: "Recherche sur photo ou référence",
    subtitle: "Vous partez d’un visuel, d’un lien ou d’un modèle existant.",
    description:
      "Transmettez une photo, une fiche technique ou un lien (1688, Alibaba, catalogue). Nous identifions les fabricants réels derrière le produit pour obtenir le tarif direct usine et gérer votre commande.",
    glyph: "search",
    tag: "DIRECT USINE",
    deliverables: [
      "Comparatif de 2 à 3 usines qualifiées et vérifiées",
      "Tarifs EXW / FOB et quantités minimales (MOQ)",
      "Délai de fabrication, poids estimé et options de colisage",
    ],
    minLead: "48h ouvrées",
    idealFor: "Commerçants, boutiques et revendeurs démarrant ou réassortissant un produit précis.",
    costModel: "Barème dégressif transparent (10 000 F forfait puis 8 %, 5 % ou 3 % selon montant).",
  },
  {
    id: "oem",
    code: "02",
    title: "Création de marque (OEM / ODM)",
    subtitle: "Adaptez un produit existant (OEM) ou créez un modèle sur cahier des charges (ODM).",
    description:
      "En OEM, vous apposez votre logo, packaging et étiquettes sur un produit d'usine ; en ODM, nous coordonnons la conception complète, le prototypage et la fabrication sur mesure.",
    glyph: "package",
    tag: "MARQUE · OEM / ODM",
    deliverables: [
      "Maquette de marquage et d’emballage validée avant série",
      "Prototype ou pré-série filmé et vérifié (réponse sous 72h)",
      "Suivi strict de vos exigences de qualité et de finition",
    ],
    minLead: "5 à 10 jours (échantillon)",
    idealFor: "Marques africaines qui souhaitent se différencier avec leur propre identité produit.",
    costModel: "Caution recherche 15 000 FCFA (déduite si achat) + barème dégressif 3 % à 8 %.",
  },
  {
    id: "industriel",
    code: "03",
    title: "Équipements & lignes de production",
    subtitle: "Machines, outillage et matériels professionnels sur cahier des charges.",
    description:
      "Pour vos ateliers, unités de transformation, agriculture ou chantiers, nous sourçons les machines adaptées à votre tension électrique, votre rendement cible et vos pièces d’usure.",
    glyph: "factory",
    tag: "INDUSTRIE & PRO",
    deliverables: [
      "Vérification technique (puissance, normes, pièces de rechange)",
      "Test vidéo en fonctionnement avant départ d’usine",
      "Emballage caisse bois renforcée et fret maritime adapté",
    ],
    minLead: "3 à 5 jours ouvrés",
    idealFor: "PME, unités agroalimentaires, ateliers de fabrication et entreprises BTP.",
    costModel: "Tarif grossiste dès 3 % au-delà de 2 000 000 FCFA (ou devis volume dédié).",
  },
  {
    id: "consolidation",
    code: "04",
    title: "Groupages & transit seul",
    subtitle: "Rejoignez nos lots groupés ou expédiez des achats déjà payés en Chine.",
    description:
      "Que vous réserviez un produit en groupage (instruments de musique, tech, mode, pro…) ou que vous ayez déjà acheté chez un fournisseur chinois, notre entrepôt réceptionne, contrôle et expédie.",
    glyph: "ship",
    tag: "GROUPAGE & TRANSIT",
    deliverables: [
      "Caution de recherche : 0 FCFA sur les groupages et le transit seul",
      "Contrôle qualité visuel, pesée / calcul CBM et reportage photo",
      "Fret aérien (15–30 j) ou maritime (60–90 j) dès départ transitaire",
    ],
    minLead: "Suivi continu",
    idealFor: "Clients profitant du catalogue groupé ou cherchant un transit fiable Chine → Bénin / Afrique.",
    costModel: "0 FCFA de caution · Facturation au poids facturable (aérien) ou volume CBM (min. 0,10).",
  },
];

const WORKFLOW_MILESTONES = [
  {
    step: "01",
    label: "Devis & parcours clair",
    detail: "0 F sur groupage/transit, ou caution 15 000 FCFA déduite pour un sourcing sur mesure.",
  },
  {
    step: "02",
    label: "Contrat en ligne & WhatsApp",
    detail: "Signature électronique + règlement Mobile Money (MTN/Moov/Celtiis) ou espèces avec reçu.",
  },
  {
    step: "03",
    label: "Échantillon & contrôle 72h",
    detail: "Photos/vidéos en entrepôt et tracking transmis avec suivi étape par étape.",
  },
  {
    step: "04",
    label: "Acheminement 15–30 j / 60–90 j",
    detail: "Délais indicatifs à compter de l'expédition par le transitaire jusqu'au retrait.",
  },
];

interface ChinaHub {
  id: string;
  city: string;
  code: string;
  focus: string;
  detail: string;
  warehouseNote: string;
}

const CHINA_HUBS: ChinaHub[] = [
  {
    id: "guangzhou",
    city: "Guangzhou",
    code: "CAN",
    focus: "Hub central · Consolidation & contrôle qualité",
    detail: "Réception multi-fournisseurs, textile, maroquinerie, équipements et départ maritime Nansha.",
    warehouseNote: "Entrepôt principal pour les départs maritimes vers Lomé et Cotonou.",
  },
  {
    id: "yiwu",
    city: "Yiwu",
    code: "YIW",
    focus: "Petits articles, quincaillerie & emballages",
    detail: "Marché de gros international idéal pour la quincaillerie, maison, beauté et consommables pro.",
    warehouseNote: "Zone idéale pour le groupage multi-références et petits cartons variés.",
  },
  {
    id: "shenzhen",
    city: "Shenzhen",
    code: "SZX",
    focus: "Électronique, énergie solaire & high-tech",
    detail: "Usines d’onduleurs, panneaux solaires, batteries, téléphonie et accessoires certifiés.",
    warehouseNote: "Fret aérien express et départs maritimes via Shekou vers Dakar et l’Ouest africain.",
  },
  {
    id: "ningbo",
    city: "Ningbo & Foshan",
    code: "NGB",
    focus: "Machines industrielles, BTP & mobilier",
    detail: "Lignes de transformation, matériaux de construction, sanitaires et équipements lourds.",
    warehouseNote: "Manutention lourde, caisses bois renforcées et expéditions volume conteneur.",
  },
];

const AFRICA_CORRIDORS = [
  {
    code: "CN-BJ",
    hubId: "guangzhou",
    hub: "Guangzhou / Nansha",
    port: "Bénin · Cotonou / Abomey-Calavi",
    sea: "60–90 j",
    air: "15–30 j",
  },
  {
    code: "CN-TG",
    hubId: "guangzhou",
    hub: "Guangzhou / Nansha",
    port: "Togo · Port de Lomé",
    sea: "60–90 j",
    air: "15–30 j",
  },
  {
    code: "CN-CI",
    hubId: "yiwu",
    hub: "Yiwu / Ningbo",
    port: "Côte d’Ivoire · Port d’Abidjan",
    sea: "60–90 j",
    air: "15–30 j",
  },
  {
    code: "CN-SN",
    hubId: "shenzhen",
    hub: "Shenzhen / Shekou",
    port: "Sénégal · Port de Dakar",
    sea: "60–90 j",
    air: "15–30 j",
  },
  {
    code: "CN-CM",
    hubId: "ningbo",
    hub: "Ningbo / Shanghai",
    port: "Cameroun · Port de Douala",
    sea: "60–90 j",
    air: "15–30 j",
  },
];

const PAGE_SECTIONS = [
  { id: "parcours-formules", label: "01 · Formules" },
  { id: "parcours-etapes", label: "02 · Déroulement" },
  { id: "parcours-hubs", label: "03 · Hubs Chine & Afrique" },
  { id: "parcours-cta", label: "04 · Devis" },
] as const;

const PARCOURS_ANIM_CSS = `
.bj-pg-panel {
  transition:
    opacity 240ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
    filter 240ms ease;
}
.bj-pg-panel[data-phase="exiting"] {
  opacity: 0;
  transform: translate3d(-10px, 8px, 0) scale(0.99);
  filter: blur(5px);
}
.bj-pg-panel[data-phase="entering"] {
  opacity: 0;
  transform: translate3d(12px, -4px, 0) scale(0.99);
  filter: blur(5px);
}
.bj-pg-panel[data-phase="visible"] {
  opacity: 1;
  transform: none;
  filter: none;
}
.bj-pg-section {
  opacity: 0;
  transform: translate3d(0, 26px, 0);
  filter: blur(3px);
  transition:
    opacity 580ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 580ms cubic-bezier(0.22, 1, 0.36, 1),
    filter 520ms ease;
}
.bj-pg-section[data-visible="true"] {
  opacity: 1;
  transform: none;
  filter: none;
}
@media (prefers-reduced-motion: reduce) {
  .bj-pg-panel,
  .bj-pg-section {
    transition: none !important;
    transform: none !important;
    filter: none !important;
    opacity: 1 !important;
  }
}
`;

interface SourcingGuidePageProps {
  onRequestQuote: () => void;
  onOpenContact: () => void;
}

export function SourcingGuidePage({
  onRequestQuote,
  onOpenContact,
}: SourcingGuidePageProps) {
  // Formules 01-04 avec animation disparition -> apparition
  const [selectedTrackId, setSelectedTrackId] = useState<string>(SOURCING_TRACKS[0].id);
  const [trackPhase, setTrackPhase] = useState<SwapPhase>("visible");
  const trackTimerRef = useRef<number | null>(null);
  const trackRafRef = useRef<number | null>(null);

  // Filtre interactif des Hubs Chine -> Corridors avec transition douce
  const [selectedHubId, setSelectedHubId] = useState<string>("all");
  const [hubPhase, setHubPhase] = useState<SwapPhase>("visible");
  const hubTimerRef = useRef<number | null>(null);
  const hubRafRef = useRef<number | null>(null);

  // Suivi de section visible sur desktop + onglet actif unique sur mobile/tablette (< 1024px)
  const [activeSectionId, setActiveSectionId] = useState<string>(PAGE_SECTIONS[0].id);
  const [mobileTabId, setMobileTabId] = useState<string>(PAGE_SECTIONS[0].id);
  const [mobilePhase, setMobilePhase] = useState<SwapPhase>("visible");
  const mobileTimerRef = useRef<number | null>(null);
  const mobileRafRef = useRef<number | null>(null);

  const [revealedSections, setRevealedSections] = useState<Record<string, boolean>>({
    "parcours-formules": true,
  });

  useEffect(() => {
    return () => {
      if (trackTimerRef.current) window.clearTimeout(trackTimerRef.current);
      if (trackRafRef.current) cancelAnimationFrame(trackRafRef.current);
      if (hubTimerRef.current) window.clearTimeout(hubTimerRef.current);
      if (hubRafRef.current) cancelAnimationFrame(hubRafRef.current);
      if (mobileTimerRef.current) window.clearTimeout(mobileTimerRef.current);
      if (mobileRafRef.current) cancelAnimationFrame(mobileRafRef.current);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setRevealedSections({
        "parcours-formules": true,
        "parcours-etapes": true,
        "parcours-hubs": true,
        "parcours-cta": true,
      });
      return;
    }

    const elements = PAGE_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealedSections((prev) =>
              prev[entry.target.id] ? prev : { ...prev, [entry.target.id]: true }
            );
            setActiveSectionId(entry.target.id);
          }
        });
      },
      { threshold: 0.16, rootMargin: "-10% 0px -25% 0px" }
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const selectTrack = (nextId: string) => {
    if (nextId === selectedTrackId) return;
    if (trackTimerRef.current) window.clearTimeout(trackTimerRef.current);
    if (trackRafRef.current) cancelAnimationFrame(trackRafRef.current);

    setTrackPhase("exiting");
    trackTimerRef.current = window.setTimeout(() => {
      setSelectedTrackId(nextId);
      setTrackPhase("entering");
      trackRafRef.current = requestAnimationFrame(() => {
        trackRafRef.current = requestAnimationFrame(() => {
          setTrackPhase("visible");
        });
      });
    }, 175);
  };

  const selectHub = (nextHubId: string) => {
    const resolved = nextHubId === selectedHubId ? "all" : nextHubId;
    if (resolved === selectedHubId) return;
    if (hubTimerRef.current) window.clearTimeout(hubTimerRef.current);
    if (hubRafRef.current) cancelAnimationFrame(hubRafRef.current);

    setHubPhase("exiting");
    hubTimerRef.current = window.setTimeout(() => {
      setSelectedHubId(resolved);
      setHubPhase("entering");
      hubRafRef.current = requestAnimationFrame(() => {
        hubRafRef.current = requestAnimationFrame(() => {
          setHubPhase("visible");
        });
      });
    }, 160);
  };

  const jumpToSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    const isDesktop =
      typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;

    if (!isDesktop) {
      if (sectionId === mobileTabId) return;
      if (mobileTimerRef.current) window.clearTimeout(mobileTimerRef.current);
      if (mobileRafRef.current) cancelAnimationFrame(mobileRafRef.current);

      setMobilePhase("exiting");
      mobileTimerRef.current = window.setTimeout(() => {
        setMobileTabId(sectionId);
        setMobilePhase("entering");
        mobileRafRef.current = requestAnimationFrame(() => {
          mobileRafRef.current = requestAnimationFrame(() => {
            setMobilePhase("visible");
          });
        });
      }, 170);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeTrack =
    SOURCING_TRACKS.find((t) => t.id === selectedTrackId) || SOURCING_TRACKS[0];

  const activeHubObj = CHINA_HUBS.find((h) => h.id === selectedHubId) || null;
  const visibleCorridors =
    selectedHubId === "all"
      ? AFRICA_CORRIDORS
      : AFRICA_CORRIDORS.filter((row) => row.hubId === selectedHubId);

  const mobileOnboardingSteps: OnboardingStepItem[] = SOURCING_TRACKS.map((track) => ({
    id: track.id,
    code: track.code,
    title: `${track.code} ${track.tag} · ${track.title}`,
    badge: `Délai : ${track.minLead}`,
    description: track.description,
    actionLabel: "Demander un devis",
    detailContent: (
      <div className="space-y-3">
        <ul className="space-y-1.5 text-[13px] text-noir/85">
          {track.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-terracotta shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="rounded-xl border border-noir/10 bg-white px-3.5 py-2.5 text-[12.5px] text-noir/75">
          <strong className="text-noir">Tarification :</strong> {track.costModel}
        </div>
      </div>
    ),
  }));

  return (
    <section aria-labelledby="sourcing-guide-heading" className="space-y-16 sm:space-y-20">
      <style>{PARCOURS_ANIM_CSS}</style>

      {/* En-tête éditorial directement avec le grand titre */}
      <div className="max-w-[920px] mx-auto text-center space-y-6">
        <h1 id="sourcing-guide-heading" className="bj-display-xl">
          Comment nous structurons votre commande, de l&apos;usine jusqu&apos;à votre hub.
        </h1>

        <p className="mx-auto max-w-[740px] bj-body-muted text-[16.5px] sm:text-[18px]">
          De la recherche fournisseur sur photo à la réception dans votre pays, découvrez nos
          formules d&apos;accompagnement, nos étapes de validation et nos hubs opérationnels
          entre la Chine et l&apos;Afrique.
        </p>

        {/* Barre de repérage & navigation par onglets (< lg) ou défilement (>= lg) */}
        <nav
          aria-label="Sections de la page Parcours et Hubs"
          className="lg:hidden pt-2 flex flex-wrap items-center justify-center gap-2"
        >
          {PAGE_SECTIONS.map((sec) => {
            const isActive = mobileTabId === sec.id;
            return (
              <button
                key={`mob-${sec.id}`}
                type="button"
                onClick={() => jumpToSection(sec.id)}
                className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-noir text-white shadow-sm"
                    : "border border-noir/12 bg-white/70 text-noir/70 hover:bg-white hover:text-noir"
                }`}
              >
                {sec.label}
              </button>
            );
          })}
        </nav>

        <nav
          aria-label="Sections de la page Parcours et Hubs"
          className="hidden lg:flex pt-2 flex-wrap items-center justify-center gap-2"
        >
          {PAGE_SECTIONS.map((sec) => {
            const isCurrent = activeSectionId === sec.id;
            return (
              <button
                key={`desk-${sec.id}`}
                type="button"
                onClick={() => jumpToSection(sec.id)}
                className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-all duration-200 cursor-pointer ${
                  isCurrent
                    ? "bg-noir text-white shadow-sm"
                    : "border border-noir/12 bg-white/70 text-noir/70 hover:bg-white hover:text-noir"
                }`}
              >
                {sec.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* =================================================================== */}
      {/* VUE MOBILE & TABLETTE (< lg) : Navigation par onglet unique + Onboarding01 dropdown */}
      {/* =================================================================== */}
      <div
        data-phase={mobilePhase}
        className="lg:hidden bj-pg-panel space-y-6"
      >
        {mobileTabId === "parcours-formules" && (
          <Onboarding01
            heading="Formules d'accompagnement"
            steps={mobileOnboardingSteps}
            defaultOpenId={SOURCING_TRACKS[0].id}
            onActionClick={onRequestQuote}
          />
        )}

        {mobileTabId === "parcours-etapes" && (
          <div className="space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-noir">
              Déroulement d&apos;une commande et d&apos;un devis
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WORKFLOW_MILESTONES.map((m) => (
                <div
                  key={m.step}
                  className="rounded-2xl bg-white border border-noir/10 p-5 space-y-2 shadow-[0_12px_28px_-24px_rgba(32,37,34,0.22)]"
                >
                  <span className="font-mono text-[12px] font-semibold text-terracotta">
                    [{m.step}]
                  </span>
                  <h3 className="font-display text-[17px] font-semibold text-noir">{m.label}</h3>
                  <p className="text-[13.5px] leading-[1.55] text-noir/65">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {mobileTabId === "parcours-hubs" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-2">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-noir">
                  Nos hubs en Chine et liaisons Afrique.
                </h2>
                <p className="bj-body-muted text-[14.5px]">
                  Touchez un hub pour filtrer les liaisons maritimes et aériennes correspondantes.
                </p>
              </div>
              {selectedHubId !== "all" && (
                <button
                  type="button"
                  onClick={() => selectHub(selectedHubId)}
                  className="bj-pill self-start sm:self-auto"
                >
                  Tout afficher
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {CHINA_HUBS.map((hub) => {
                const isPicked = selectedHubId === hub.id;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => selectHub(hub.id)}
                    aria-pressed={isPicked}
                    className={`text-left rounded-2xl p-4 sm:p-5 space-y-2.5 border transition-all duration-300 cursor-pointer ${
                      isPicked
                        ? "bg-noir text-ivory border-noir shadow-card"
                        : "bg-white text-noir border-noir/12 hover:border-terracotta/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-terracotta">
                        HUB · {hub.code}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-terracotta" aria-hidden="true" />
                    </div>
                    <h3
                      className={`font-display text-[18px] font-semibold ${
                        isPicked ? "text-white" : "text-noir"
                      }`}
                    >
                      {hub.city}
                    </h3>
                    <p className={`text-[13px] ${isPicked ? "text-ivory/80" : "text-noir/75"}`}>
                      {hub.focus}
                    </p>
                  </button>
                );
              })}
            </div>

            <div
              data-phase={hubPhase}
              className="bj-pg-panel bj-card overflow-hidden border border-noir/10"
            >
              <div className="px-5 py-4 border-b border-noir/10 bg-ivory-soft">
                <div className="font-display text-[16px] font-semibold text-noir">
                  {activeHubObj
                    ? `Liaisons depuis ${activeHubObj.city} (${activeHubObj.code})`
                    : "Liaisons maritimes & aériennes actives"}
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-noir/10 font-mono text-[10.5px] uppercase tracking-[0.1em] text-noir/55">
                      <th className="py-3 px-4">Ligne</th>
                      <th className="py-3 px-4">Origine</th>
                      <th className="py-3 px-4">Destination</th>
                      <th className="py-3 px-4">Mer</th>
                      <th className="py-3 px-4">Air</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-noir/10 text-[13.5px]">
                    {visibleCorridors.map((row) => (
                      <tr key={row.code}>
                        <td className="py-3 px-4 font-mono text-[12px] font-semibold text-terracotta">
                          {row.code}
                        </td>
                        <td className="py-3 px-4 font-medium text-noir">{row.hub}</td>
                        <td className="py-3 px-4 text-noir/80">{row.port}</td>
                        <td className="py-3 px-4 font-mono text-[12.5px] text-noir">{row.sea}</td>
                        <td className="py-3 px-4 font-mono text-[12.5px] text-noir/75">{row.air}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {mobileTabId === "parcours-cta" && (
          <div className="rounded-[26px] bg-noir text-ivory p-6 sm:p-9 space-y-6">
            <div className="space-y-2.5 max-w-[600px]">
              <h2 className="font-display text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] text-white leading-tight">
                Prêt à chiffrer votre commande ou votre expédition ?
              </h2>
              <p className="text-[14.5px] text-ivory/75 leading-[1.6]">
                Accédez au formulaire dédié pour recevoir un devis complet usine + fret sous 24 à
                48h ouvrées, ou discutez directement avec notre équipe.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onRequestQuote}
                className="bj-btn bj-btn-accent justify-center"
              >
                Accéder à la demande de devis
                <svg
                  viewBox="0 0 16 16"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="bj-btn border border-white/25 text-white hover:bg-white/10 justify-center"
              >
                Nous contacter
              </button>
            </div>
          </div>
        )}
      </div>

      {/* =================================================================== */}
      {/* VUE DESKTOP (>= lg) : Disposition web complète inchangée            */}
      {/* =================================================================== */}
      <div className="hidden lg:block space-y-20">
      {/* SECTION 1 : 4 formules interactives (la colonne gauche reste fixe tant que vous lisez la fiche détaillée) */}
      <div
        id="parcours-formules"
        data-visible={revealedSections["parcours-formules"] ?? true}
        className="bj-pg-section scroll-mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6"
      >
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-6 space-y-3">
            {SOURCING_TRACKS.map((track) => {
              const isSelected = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => selectTrack(track.id)}
                  aria-pressed={isSelected}
                  className={`group w-full text-left rounded-[22px] p-5 border transition-all duration-300 cursor-pointer flex items-start gap-4 ${
                    isSelected
                      ? "bg-noir text-ivory border-noir shadow-card translate-x-1"
                      : "bg-white/85 text-noir border-noir/10 hover:bg-white hover:border-noir/25 hover:translate-x-0.5"
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 border transition-colors duration-200 ${
                      isSelected
                        ? "bg-terracotta text-white border-terracotta"
                        : "bg-ivory text-noir border-noir/10 group-hover:border-terracotta/40"
                    }`}
                  >
                    <StickerGlyph name={track.glyph} className="w-5 h-5" />
                  </span>

                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-[11px] font-semibold ${
                          isSelected ? "text-terracotta" : "text-noir/50"
                        }`}
                      >
                        [{track.code}]
                      </span>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                          isSelected ? "text-ivory/65" : "text-noir/45"
                        }`}
                      >
                        {track.tag}
                      </span>
                    </div>
                    <h2
                      className={`font-display text-[17px] font-semibold tracking-[-0.02em] ${
                        isSelected ? "text-white" : "text-noir"
                      }`}
                    >
                      {track.title}
                    </h2>
                    <p
                      className={`text-[13.5px] leading-[1.45] ${
                        isSelected ? "text-ivory/75" : "text-noir/60"
                      }`}
                    >
                      {track.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Panneau détaillé droit animé en disparition / apparition */}
        <div className="lg:col-span-7">
          <div
            data-phase={trackPhase}
            className="bj-pg-panel rounded-[28px] bg-white border border-noir/12 p-7 sm:p-10 shadow-card flex flex-col justify-between gap-8 h-full"
          >
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <DieCutSticker
                  glyph={activeTrack.glyph}
                  label={activeTrack.tag}
                  tone="terracotta"
                  rotate="-1deg"
                />
                <span className="bj-mono-tag">Délai estimé : {activeTrack.minLead}</span>
              </div>

              <div className="space-y-3">
                <div className="font-mono text-[12px] font-semibold tracking-[0.1em] text-terracotta">
                  OPTION [{activeTrack.code}]
                </div>
                <h3 className="bj-display-lg">{activeTrack.title}</h3>
                <p className="bj-body-muted">{activeTrack.description}</p>
              </div>

              <div className="rounded-2xl bg-ivory-soft border border-noir/10 p-5 sm:p-6 space-y-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-noir/60">
                  CE QUE VOUS RECEVEZ CONCRÈTEMENT
                </div>
                <ul className="space-y-2.5">
                  {activeTrack.deliverables.map((item, idx) => (
                    <li
                      key={item}
                      style={{ transitionDelay: `${idx * 45}ms` } as CSSProperties}
                      className="flex items-start gap-3 text-[14.5px] text-noir"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-terracotta/15 text-terracotta grid place-items-center shrink-0">
                        <svg
                          viewBox="0 0 16 16"
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M3.5 8.5 6.5 11.5 12.5 5" />
                        </svg>
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Encart complémentaire pour donner de l'amplitude et justifier le scroll fluide */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-2xl border border-noir/10 bg-white p-4 space-y-1">
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-noir/50">
                    POUR QUI ?
                  </div>
                  <p className="text-[13.5px] leading-[1.5] text-noir/80">
                    {activeTrack.idealFor}
                  </p>
                </div>
                <div className="rounded-2xl border border-noir/10 bg-white p-4 space-y-1">
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-terracotta">
                    MODÈLE TARIFAIRE
                  </div>
                  <p className="text-[13.5px] leading-[1.5] text-noir/80">
                    {activeTrack.costModel}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-dashed border-noir/15 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-[12px] text-noir/65">
                Tarification transparente : <strong className="text-noir">barème dégressif (3 % – 8 %)</strong> · 0 FCFA de caution sur groupage &amp; transit.
              </span>

              <button type="button" onClick={onRequestQuote} className="bj-btn bj-btn-accent">
                Demander un devis
                <svg
                  viewBox="0 0 16 16"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2 : Déroulement d'un projet en 4 jalons avec apparition échelonnée */}
      <div
        id="parcours-etapes"
        data-visible={Boolean(revealedSections["parcours-etapes"])}
        className="bj-pg-section scroll-mt-10 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-noir">
            Déroulement d&apos;une commande et d&apos;un devis
          </h2>
          <button
            type="button"
            onClick={() => jumpToSection("parcours-hubs")}
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-terracotta hover:underline self-start sm:self-auto cursor-pointer"
          >
            Voir nos hubs Chine →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORKFLOW_MILESTONES.map((m, idx) => (
            <div
              key={m.step}
              style={{ transitionDelay: `${idx * 70}ms` } as CSSProperties}
              className="rounded-2xl bg-white border border-noir/10 p-5 space-y-2.5 shadow-[0_12px_28px_-24px_rgba(32,37,34,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/35"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px] font-semibold text-terracotta">
                  [{m.step}]
                </span>
                <span className="w-6 h-px bg-noir/15" aria-hidden="true" />
              </div>
              <h3 className="font-display text-[17px] font-semibold text-noir">{m.label}</h3>
              <p className="text-[13.5px] leading-[1.55] text-noir/65">{m.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3 : Hubs opérationnels Chine & Liaisons Afrique interactifs */}
      <div
        id="parcours-hubs"
        data-visible={Boolean(revealedSections["parcours-hubs"])}
        className="bj-pg-section scroll-mt-10 space-y-8 pt-2"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-noir">
              Nos hubs opérationnels en Chine et liaisons vers l&apos;Afrique.
            </h2>
            <p className="bj-body-muted">
              Sélectionnez un bassin industriel ci-dessous pour filtrer les liaisons maritimes et
              aériennes associées avec transition fluide.
            </p>
          </div>

          {selectedHubId !== "all" && (
            <button
              type="button"
              onClick={() => selectHub(selectedHubId)}
              className="bj-pill shrink-0 self-start md:self-auto"
            >
              Afficher tous les hubs
            </button>
          )}
        </div>

        {/* Grille des 4 hubs Chine cliquables */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CHINA_HUBS.map((hub) => {
            const isPicked = selectedHubId === hub.id;
            return (
              <button
                key={hub.id}
                type="button"
                onClick={() => selectHub(hub.id)}
                aria-pressed={isPicked}
                className={`text-left rounded-2xl p-5 space-y-3 flex flex-col justify-between border transition-all duration-300 cursor-pointer ${
                  isPicked
                    ? "bg-noir text-ivory border-noir shadow-card -translate-y-1"
                    : "bg-white text-noir border-noir/12 hover:border-terracotta/50 hover:-translate-y-0.5"
                }`}
              >
                <div className="space-y-2 w-full">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[11px] font-semibold tracking-[0.12em] ${
                        isPicked ? "text-terracotta" : "text-terracotta"
                      }`}
                    >
                      HUB · {hub.code}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full transition-transform duration-300 ${
                        isPicked ? "bg-terracotta scale-125" : "bg-terracotta/70"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3
                    className={`font-display text-[20px] font-semibold tracking-[-0.02em] ${
                      isPicked ? "text-white" : "text-noir"
                    }`}
                  >
                    {hub.city}
                  </h3>
                  <p
                    className={`text-[13.5px] font-medium ${
                      isPicked ? "text-ivory/85" : "text-noir/85"
                    }`}
                  >
                    {hub.focus}
                  </p>
                </div>
                <p
                  className={`text-[13px] leading-[1.55] pt-2 border-t w-full ${
                    isPicked
                      ? "text-ivory/70 border-white/15"
                      : "text-noir/62 border-noir/10"
                  }`}
                >
                  {hub.detail}
                </p>
              </button>
            );
          })}
        </div>

        {/* Tableau des corridors Chine–Afrique animé en disparition / apparition lors du filtre */}
        <div
          data-phase={hubPhase}
          className="bj-pg-panel bj-card overflow-hidden border border-noir/10"
        >
          <div className="px-6 py-5 border-b border-noir/10 flex flex-wrap items-center justify-between gap-4 bg-ivory-soft">
            <div className="space-y-0.5">
              <div className="font-display text-[17px] font-semibold text-noir">
                {activeHubObj
                  ? `Liaisons depuis le hub ${activeHubObj.city} (${activeHubObj.code})`
                  : "Liaisons maritimes & aériennes actives"}
              </div>
              {activeHubObj && (
                <div className="text-[13px] text-noir/60">
                  {activeHubObj.warehouseNote}
                </div>
              )}
            </div>
            <DieCutSticker
              glyph="ship"
              label={activeHubObj ? `HUB ${activeHubObj.code}` : "CORRIDORS VÉRIFIÉS"}
              tone="noir"
              rotate="0deg"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-noir/10 font-mono text-[11px] uppercase tracking-[0.12em] text-noir/55">
                  <th className="py-4 px-6">Ligne</th>
                  <th className="py-4 px-6">Origine Chine</th>
                  <th className="py-4 px-6">Destination Afrique</th>
                  <th className="py-4 px-6">Fret Maritime</th>
                  <th className="py-4 px-6">Fret Aérien</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-noir/10 text-[14.5px]">
                {visibleCorridors.map((row) => (
                  <tr key={row.code} className="hover:bg-ivory-soft/75 transition-colors">
                    <td className="py-4 px-6 font-mono text-[12.5px] font-semibold text-terracotta">
                      {row.code}
                    </td>
                    <td className="py-4 px-6 font-medium text-noir">{row.hub}</td>
                    <td className="py-4 px-6 text-noir/80">{row.port}</td>
                    <td className="py-4 px-6 font-mono text-[13px] text-noir">{row.sea}</td>
                    <td className="py-4 px-6 font-mono text-[13px] text-noir/75">{row.air}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* SECTION 4 : Bloc final avec transition au scroll vers la demande de devis */}
      <div
        id="parcours-cta"
        data-visible={Boolean(revealedSections["parcours-cta"])}
        className="bj-pg-section scroll-mt-10 rounded-[26px] bg-noir text-ivory px-6 py-8 sm:px-10 sm:py-9 flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div className="space-y-2 max-w-[640px]">
          <h2 className="font-display text-[22px] sm:text-[28px] font-semibold tracking-[-0.025em] text-white">
            Prêt à chiffrer votre commande ou votre expédition ?
          </h2>
          <p className="text-[14.5px] text-ivory/72 leading-[1.6]">
            Accédez au formulaire dédié pour recevoir un devis complet usine + fret sous 24 à 48h
            ouvrées, ou discutez directement avec notre équipe.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button type="button" onClick={onRequestQuote} className="bj-btn bj-btn-accent">
            Accéder à la demande de devis
            <svg
              viewBox="0 0 16 16"
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="bj-btn border border-white/20 text-white hover:bg-white/10"
          >
            Nous contacter
          </button>
        </div>
      </div>
      </div>
    </section>
  );
}

export default SourcingGuidePage;
