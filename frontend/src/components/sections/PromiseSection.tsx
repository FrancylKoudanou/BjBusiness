import { useEffect, useRef, useState } from "react";
import { DieCutSticker, type StickerGlyphName } from "@/components/ui/VectorStickers";

export type PromisePillarId = "tout" | "trouver" | "verifier" | "approvisionner";

interface PillarSpec {
  id: Exclude<PromisePillarId, "tout">;
  index: string;
  title: string;
  summary: string;
  detail: string;
  stickerLabel: string;
  glyph: StickerGlyphName;
  imageSrc: string;
  imageAlt: string;
  metrics: { label: string; value: string }[];
  checkpoints: string[];
}

export const PROMISE_PILLARS: PillarSpec[] = [
  {
    id: "trouver",
    index: "01",
    title: "Trouver",
    summary: "Identifier des produits et des fournisseurs.",
    detail:
      "Accédez directement aux bassins industriels chinois sans empiler les revendeurs. Chaque recherche cible des fabricants adaptés à votre volume et à votre marché.",
    stickerLabel: "SOURCING DIRECT",
    glyph: "search",
    imageSrc: "/images/promise-find.svg",
    imageAlt: "Illustration recherche de fournisseurs et usines en Chine",
    metrics: [
      { label: "Bassins couverts", value: "Guangzhou · Yiwu · Shenzhen" },
      { label: "Accès", value: "Direct usine" },
    ],
    checkpoints: [
      "Présélection de fabricants vérifiés selon vos fiches techniques",
      "Comparaison transparente des MOQ et tarifs EXW / FOB",
      "Suppression des intermédiaires superflus dès le premier devis",
    ],
  },
  {
    id: "verifier",
    index: "02",
    title: "Vérifier",
    summary: "Obtenir les informations nécessaires avant de prendre une décision.",
    detail:
      "Ne commandez jamais à l’aveugle. Échantillons, conformité, emballage et coût complet rendu au port sont clarifiés avant d’engager vos capitaux.",
    stickerLabel: "CONTRÔLE & COÛT",
    glyph: "shield",
    imageSrc: "/images/promise-verify.svg",
    imageAlt: "Illustration contrôle qualité et calcul de coût rendu",
    metrics: [
      { label: "Inspection", value: "Avant expédition" },
      { label: "Commission", value: "Forfait 10K · 3% à 8%" },
    ],
    checkpoints: [
      "Vérification d’échantillons, photos et fiches matières (validation sous 72h)",
      "Barème clair : forfait 10 000 F ou 3 % à 8 % selon tranche — zéro caution sur groupage",
      "Contrôle qualité physique en entrepôt avant chargement",
    ],
  },
  {
    id: "approvisionner",
    index: "03",
    title: "Approvisionner",
    summary: "Organiser les différentes étapes de son achat.",
    detail:
      "Du regroupement en entrepôt jusqu’au port de destination en Afrique, chaque jalon d’expédition reste lisible et coordonné par un seul point de contact.",
    stickerLabel: "CHINE → AFRIQUE",
    glyph: "ship",
    imageSrc: "/images/promise-supply.svg",
    imageAlt: "Illustration logistique et acheminement Chine vers Afrique",
    metrics: [
      { label: "Aérien / Mer", value: "15–30 j / 60–90 j" },
      { label: "Suivi", value: "Étape par étape" },
    ],
    checkpoints: [
      "Achat groupage (0 FCFA de caution) ou transit seul pour achats déjà payés",
      "Délais indicatifs comptés dès expédition transitaire (15–30 j air · 60–90 j mer)",
      "Suivi en temps réel et notifications d’arrivée à l’entrepôt",
    ],
  },
];

const PROMISE_ANIM_CSS = `
.bj-prom-stage {
  will-change: opacity, transform, filter;
  transition:
    opacity 420ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 460ms cubic-bezier(0.22, 1, 0.36, 1),
    filter 380ms ease;
}
.bj-prom-stage[data-phase="exiting"] {
  opacity: 0;
  transform: translate3d(0, 14px, 0) scale(0.988);
  filter: blur(6px);
  transition-duration: 240ms;
  transition-timing-function: cubic-bezier(0.4, 0, 1, 1);
}
.bj-prom-stage[data-phase="entering"] {
  opacity: 0;
  transform: translate3d(0, -10px, 0) scale(0.988);
  filter: blur(6px);
  transition: none;
}
.bj-prom-stage[data-phase="visible"] {
  opacity: 1;
  transform: none;
  filter: none;
}
@media (prefers-reduced-motion: reduce) {
  .bj-prom-stage {
    transition: none !important;
    transform: none !important;
    filter: none !important;
    opacity: 1 !important;
  }
}
`;

const PILLAR_FILTERS: Array<{ id: PromisePillarId; label: string }> = [
  { id: "tout", label: "Tout" },
  { id: "trouver", label: "01 · Trouver" },
  { id: "verifier", label: "02 · Vérifier" },
  { id: "approvisionner", label: "03 · Approvisionner" },
];

interface PromiseSectionProps {
  activeFilter: PromisePillarId;
  onSelectFilter: (nextFilter: PromisePillarId) => void;
  onRequestQuote: () => void;
  onExploreCorridor: () => void;
}

export function PromiseSection({
  activeFilter,
  onSelectFilter,
  onRequestQuote,
  onExploreCorridor,
}: PromiseSectionProps) {
  const [renderedFilter, setRenderedFilter] = useState<PromisePillarId>(activeFilter);
  const [phase, setPhase] = useState<"visible" | "exiting" | "entering">("visible");
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (activeFilter === renderedFilter) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    setPhase("exiting");
    timerRef.current = window.setTimeout(() => {
      setRenderedFilter(activeFilter);
      setPhase("entering");
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = requestAnimationFrame(() => {
          setPhase("visible");
        });
      });
    }, 240);
  }, [activeFilter, renderedFilter]);

  const selectedPillar =
    renderedFilter === "tout"
      ? null
      : PROMISE_PILLARS.find((pillar) => pillar.id === renderedFilter) || null;

  return (
    <section aria-labelledby="promise-heading" className="space-y-12">
      <style>{PROMISE_ANIM_CSS}</style>

      {/* En-tête éditorial : titre principal -> description -> boutons de navigation (sur mobile, tablette ET PC) */}
      <div className="max-w-[900px] mx-auto text-center space-y-5">
        <h1 id="promise-heading" className="bj-display-xl">
          Acheter à l&apos;international ne devrait pas être un parcours compliqué.
        </h1>

        <p className="mx-auto max-w-[740px] bj-body-muted text-[16.5px] sm:text-[18px]">
          « Trouver le bon fournisseur, vérifier un produit, comprendre les coûts et organiser son
          approvisionnement peut rapidement devenir complexe. Notre plateforme ambitionne de réunir
          ces étapes dans une expérience plus simple, plus lisible et mieux organisée. »
        </p>

        <div className="pt-3 flex flex-wrap items-start justify-center gap-2.5">
          {PILLAR_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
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
      </div>

      {/* Transition fluide entre vue globale (Tout) et pilier spécifique (01 / 02 / 03) */}
      <div data-phase={phase} className="bj-prom-stage">
      {/* Vue d'ensemble : Grande composition horizontale unifiée à 3 blocs asymétriques en rythme */}
      {!selectedPillar ? (
        <div className="relative rounded-[30px] border border-noir/12 bg-white/55 p-3 sm:p-4 shadow-card">
          {/* Ligne de continuité horizontale entre les 3 blocs sur desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:flex items-center justify-between px-12 pb-3 pt-1"
          >
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-noir/60">
              <span className="w-2 h-2 rounded-full bg-terracotta" />
              01 · Origine Chine
            </div>
            <div className="flex-1 mx-6 border-t border-dashed border-noir/20" />
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-noir/60">
              <span className="w-2 h-2 rounded-full bg-noir" />
              02 · Validation
            </div>
            <div className="flex-1 mx-6 border-t border-dashed border-noir/20" />
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-noir/60">
              <span className="w-2 h-2 rounded-full bg-terracotta" />
              03 · Réception Afrique
            </div>
          </div>

          {/* Composition horizontale : file glissable sans barre visible sur mobile (< md), tablette et desktop inchangés */}
          <div className="bj-no-scrollbar flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-3.5 px-0.5 pb-1 md:grid md:grid-cols-1 lg:grid-cols-12 md:gap-4 md:overflow-visible md:px-0 md:pb-0 items-stretch">
            {/* BLOC 1 : TROUVER — Visuel haut + texte bas sur surface blanche */}
            <article className="shrink-0 w-[88%] snap-center md:w-auto lg:col-span-4 rounded-[22px] bg-white border border-noir/10 p-5 sm:p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-semibold tracking-[0.08em] text-terracotta">
                    [01]
                  </span>
                  <DieCutSticker
                    glyph="search"
                    label="SOURCING DIRECT"
                    tone="ivory"
                    rotate="-1.5deg"
                  />
                </div>

                <div className="overflow-hidden rounded-[16px] border border-noir/10 bg-ivory-soft">
                  <img
                    src="/images/promise-find.svg"
                    alt={PROMISE_PILLARS[0].imageAlt}
                    className="w-full h-[196px] object-cover"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-[26px] font-semibold tracking-[-0.03em] text-noir">
                  1. Trouver
                </h2>
                <p className="font-medium text-[15.5px] leading-[1.45] text-noir">
                  Identifier des produits et des fournisseurs.
                </p>
                <p className="text-[14px] leading-[1.6] text-noir/65">
                  {PROMISE_PILLARS[0].detail}
                </p>
                <div className="pt-2 flex flex-wrap gap-1.5">
                  <span className="bj-mono-tag">Guangzhou</span>
                  <span className="bj-mono-tag">Yiwu</span>
                  <span className="bj-mono-tag">Direct usine</span>
                </div>
              </div>
            </article>

            {/* BLOC 2 : VÉRIFIER — Surface sombre #202522 pour rompre la répétition (texte haut + visuel bas) */}
            <article className="shrink-0 w-[88%] snap-center md:w-auto lg:col-span-4 rounded-[22px] bg-noir text-ivory p-5 sm:p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-semibold tracking-[0.08em] text-terracotta">
                    [02]
                  </span>
                  <DieCutSticker
                    glyph="shield"
                    label="CONTRÔLE & COÛT"
                    tone="terracotta"
                    rotate="1.5deg"
                  />
                </div>

                <div className="space-y-3 pt-1">
                  <h2 className="font-display text-[26px] font-semibold tracking-[-0.03em] text-white">
                    2. Vérifier
                  </h2>
                  <p className="font-medium text-[15.5px] leading-[1.45] text-ivory">
                    Obtenir les informations nécessaires avant de prendre une décision.
                  </p>
                  <p className="text-[14px] leading-[1.6] text-ivory/70">
                    {PROMISE_PILLARS[1].detail}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="overflow-hidden rounded-[16px] border border-white/10 bg-[#171B19]">
                  <img
                    src="/images/promise-verify.svg"
                    alt={PROMISE_PILLARS[1].imageAlt}
                    className="w-full h-[196px] object-cover"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-ivory/85">
                    Échantillons
                  </span>
                  <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-ivory/85">
                    Audit QC
                  </span>
                  <span className="inline-flex items-center rounded-full border border-terracotta/50 bg-terracotta/15 px-3 py-1 font-mono text-[11px] text-terracotta">
                    Barème 3% – 8%
                  </span>
                </div>
              </div>
            </article>

            {/* BLOC 3 : APPROVISIONNER — Surface ivoire chaud structurée + bandeau terracotta */}
            <article className="shrink-0 w-[88%] snap-center md:w-auto lg:col-span-4 rounded-[22px] bg-ivory-soft border border-noir/10 p-5 sm:p-6 flex flex-col justify-between gap-6 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-terracotta"
              />

              <div className="space-y-4 pt-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-semibold tracking-[0.08em] text-terracotta">
                    [03]
                  </span>
                  <DieCutSticker
                    glyph="ship"
                    label="FRET & DOUANE"
                    tone="noir"
                    rotate="-1deg"
                  />
                </div>

                <div className="overflow-hidden rounded-[16px] border border-noir/10 bg-white">
                  <img
                    src="/images/promise-supply.svg"
                    alt={PROMISE_PILLARS[2].imageAlt}
                    className="w-full h-[196px] object-cover"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-[26px] font-semibold tracking-[-0.03em] text-noir">
                  3. Approvisionner
                </h2>
                <p className="font-medium text-[15.5px] leading-[1.45] text-noir">
                  Organiser les différentes étapes de son achat.
                </p>
                <p className="text-[14px] leading-[1.6] text-noir/65">
                  {PROMISE_PILLARS[2].detail}
                </p>
                <div className="pt-2 flex flex-wrap gap-1.5">
                  <span className="bj-mono-tag">Consolidation</span>
                  <span className="bj-mono-tag">Mer &amp; Air</span>
                  <span className="bj-mono-tag">Port &amp; Douane</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      ) : (
        /* Vue focalisée lorsqu'une pilule spécifique (01 / 02 / 03) est sélectionnée */
        <div className="rounded-[30px] border border-noir/12 bg-white p-6 sm:p-10 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 overflow-hidden rounded-[22px] border border-noir/10 bg-ivory-soft">
            <img
              src={selectedPillar.imageSrc}
              alt={selectedPillar.imageAlt}
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[12px] font-semibold tracking-[0.12em] text-terracotta">
                PILIER [{selectedPillar.index}]
              </span>
              <DieCutSticker
                glyph={selectedPillar.glyph}
                label={selectedPillar.stickerLabel}
                tone="terracotta"
                rotate="-1.5deg"
              />
            </div>

            <div className="space-y-2">
              <h2 className="bj-display-lg">{selectedPillar.title}</h2>
              <p className="font-display text-[19px] font-medium text-noir/85">
                {selectedPillar.summary}
              </p>
            </div>

            <p className="bj-body-muted">{selectedPillar.detail}</p>

            <ul className="space-y-3 pt-1">
              {selectedPillar.checkpoints.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-noir">
                  <span className="mt-1 w-5 h-5 rounded-full bg-terracotta/15 text-terracotta grid place-items-center shrink-0">
                    <svg viewBox="0 0 16 16" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3.5 8.5 6.5 11.5 12.5 5" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {selectedPillar.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-noir/10 bg-ivory-soft px-4 py-3"
                >
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-noir/55">
                    {m.label}
                  </div>
                  <div className="mt-1 font-mono text-[13px] font-semibold text-noir">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      </div>

      {/* Bandeau d'action bas de page */}
      <div className="rounded-[26px] bg-noir text-ivory px-6 py-7 sm:px-10 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h3 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-white">
            Prêt à sourcer votre prochain lot en direct d&apos;usine ?
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={onRequestQuote} className="bj-btn bj-btn-accent">
            Demander un devis
          </button>
          <button
            type="button"
            onClick={onExploreCorridor}
            className="bj-btn border border-white/20 text-white hover:bg-white/10"
          >
            Découvrir Parcours &amp; Hubs
          </button>
        </div>
      </div>
    </section>
  );
}
