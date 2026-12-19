import { DieCutSticker, StickerGlyph, type StickerGlyphName } from "@/components/ui/VectorStickers";

interface ProcessStep {
  code: string;
  title: string;
  description: string;
  glyph: StickerGlyphName;
  tag: string;
}

const STEPS: ProcessStep[] = [
  {
    code: "01",
    title: "Cahier des charges",
    description:
      "Précisez le produit visé, le volume estimé et le port africain de réception. Aucune fiche complexe requise pour démarrer.",
    glyph: "search",
    tag: "BRIEF EXPRESS",
  },
  {
    code: "02",
    title: "Usines & échantillons",
    description:
      "Nous identifions les fabricants adaptés en Chine, comparons les tarifs EXW/FOB et validons les échantillons avant série.",
    glyph: "package",
    tag: "ÉCHANTILLON",
  },
  {
    code: "03",
    title: "Contrôle & consolidation",
    description:
      "Inspection qualité avant départ, vérification des quantités et regroupement de plusieurs fournisseurs en un seul lot.",
    glyph: "shield",
    tag: "CONTRÔLE QC",
  },
  {
    code: "04",
    title: "Fret & dédouanement",
    description:
      "Expédition maritime ou aérienne suivie jusqu’à Lomé, Abidjan, Dakar, Cotonou ou Douala avec visibilité complète.",
    glyph: "ship",
    tag: "PORTE À PORT",
  },
];

interface HowItWorksSectionProps {
  onOpenPromise: () => void;
  onStartQuote: () => void;
}

export function HowItWorksSection({ onOpenPromise, onStartQuote }: HowItWorksSectionProps) {
  return (
    <section
      id="comment-ca-marche"
      className="py-20 sm:py-28 border-t border-noir/10 scroll-mt-12"
    >
      <div className="bj-container space-y-12">
        {/* En-tête */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[660px] space-y-4">
            <h2 className="bj-display-lg">
              Un circuit lisible de l’usine chinoise jusqu’à votre port.
            </h2>
          </div>

          <p className="max-w-[420px] bj-body-muted">
            Chaque étape du sourcing est structurée pour éliminer l’opacité tarifaire et sécuriser
            vos commandes dès le premier envoi.
          </p>
        </div>

        {/* Grille des 4 étapes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {STEPS.map((step) => (
            <article
              key={step.code}
              className="bj-card p-6 flex flex-col justify-between gap-6 hover:-translate-y-0.5 transition-transform duration-200"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[13px] font-semibold text-terracotta">
                    [{step.code}]
                  </span>
                  <span className="w-10 h-10 rounded-xl bg-ivory text-noir grid place-items-center border border-noir/10">
                    <StickerGlyph name={step.glyph} className="w-5 h-5" />
                  </span>
                </div>

                <h3 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-noir">
                  {step.title}
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-noir/65">{step.description}</p>
              </div>

              <div className="pt-2 border-t border-dashed border-noir/15">
                <span className="font-mono text-[10.5px] tracking-[0.14em] text-noir/55 uppercase">
                  {step.tag}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Carte Passerelle vers la page secondaire "La Promesse" */}
        <div className="rounded-[28px] bg-noir text-ivory p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 overflow-hidden relative">
          <div className="max-w-[660px] space-y-3 relative z-10">
            <DieCutSticker
              glyph="route"
              label="PAGE DÉDIÉE · LA PROMESSE"
              tone="terracotta"
              rotate="-1deg"
            />
            <h3 className="font-display text-2xl sm:text-[32px] font-semibold tracking-[-0.03em] leading-[1.15] text-white pt-1">
              Pourquoi notre plateforme existe — et comment nous simplifions vos achats.
            </h3>
            <p className="text-[15.5px] leading-[1.6] text-ivory/72">
              Découvrez les trois piliers fondateurs de BJ Business (Trouver, Vérifier,
              Approvisionner) dans notre espace éditorial dédié.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
            <button type="button" onClick={onOpenPromise} className="bj-btn bj-btn-accent">
              Découvrir La Promesse
              <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </button>
            <button
              type="button"
              onClick={onStartQuote}
              className="bj-btn border border-white/20 text-white hover:bg-white/10"
            >
              Chiffrer un besoin
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
