import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Hooks                                                                      */
/* -------------------------------------------------------------------------- */

/** Progression 0 → 1 de la section pendant le défilement. */
function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const v = (vh * 0.75 - r.top) / (r.height + vh * 0.25);
      setProgress(Math.min(1, Math.max(0, v)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return [ref, progress] as const;
}

/** Passe à true quand l'élément entre dans l'écran (une seule fois). */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [ref, shown] as const;
}

/* -------------------------------------------------------------------------- */
/* Données                                                                    */
/* -------------------------------------------------------------------------- */

export interface TimelineStep {
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const DEFAULT_STEPS: TimelineStep[] = [
  {
    number: "01",
    title: "Rechercher & commander",
    description:
      "Parcourez et commandez vos produits directement auprès de milliers de vendeurs et d’usines en Chine.",
    imageSrc: "/images/step-1-search.jpg",
    imageAlt: "Recherche et comparaison de fournisseurs chinois sur interface claire",
  },
  {
    number: "02",
    title: "Entrepôt & contrôle qualité",
    description:
      "Notre équipe réceptionne, inspecte chaque article et prépare vos colis dans notre entrepôt sécurisé.",
    imageSrc: "/images/step-2-warehouse.jpg",
    imageAlt: "Contrôle qualité des articles en entrepôt sécurisé avant départ",
  },
  {
    number: "03",
    title: "Préparation de l’expédition",
    description:
      "Nous emballons vos commandes avec soin, consolidons vos lots et préparons la mise en expédition.",
    imageSrc: "/images/step-3-shipping.jpg",
    imageAlt: "Préparation de l'expédition et chargement conteneurisé",
  },
  {
    number: "04",
    title: "Livraison porte-à-porte",
    description:
      "Recevez vos colis directement à votre adresse ou au port africain convenu, en toute sérénité.",
    imageSrc: "/images/step-4-delivery.jpg",
    imageAlt: "Livraison finale de la commande de Chine jusqu'en Afrique",
  },
];

/* -------------------------------------------------------------------------- */
/* Composant                                                                  */
/* -------------------------------------------------------------------------- */

function StepCard({
  step,
  index,
  active,
}: {
  step: TimelineStep;
  index: number;
  active: boolean;
}) {
  const [ref, shown] = useReveal<HTMLElement>();

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${index * 90}ms` }}
      className={cn(
        "relative pl-9 md:pl-0 md:pt-12 md:pr-6 lg:pr-8",
        "transition-all duration-700 ease-out motion-reduce:transition-none",
        shown
          ? "translate-y-0 opacity-100"
          : "translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      )}
    >
      {/* Point sur la ligne de progression */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-0 top-3 size-3.5 rounded-full border-2 transition-all duration-500 motion-reduce:transition-none md:top-0",
          active ? "scale-110 border-terracotta bg-terracotta" : "border-noir/25 bg-ivory"
        )}
      />

      <div
        className={cn(
          "font-display text-6xl font-medium leading-none tracking-tighter tabular-nums transition-colors duration-500 md:text-7xl lg:text-8xl",
          active ? "text-noir" : "text-noir/20"
        )}
      >
        {step.number}
      </div>

      <div className="mt-6 aspect-[16/11] overflow-hidden rounded-2xl border border-noir/10 bg-ivory-soft">
        <img
          src={step.imageSrc}
          alt={step.imageAlt}
          width={640}
          height={440}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>

      <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-noir">
        {step.title}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-noir/65">{step.description}</p>
    </article>
  );
}

export interface ProcessTimelineProps {
  title?: string;
  steps?: TimelineStep[];
  className?: string;
  onOpenPromise?: () => void;
  onStartQuote?: () => void;
}

export function ProcessTimeline({
  title = "De votre idée à votre marchandise. Un parcours structuré.",
  steps = DEFAULT_STEPS,
  className,
  onOpenPromise,
  onStartQuote,
}: ProcessTimelineProps) {
  const [gridRef, progress] = useScrollProgress<HTMLDivElement>();
  const last = steps.length;

  return (
    <section
      id="comment-ca-marche"
      aria-labelledby="how-it-works-heading"
      className={cn("overflow-hidden py-16 sm:py-24 scroll-mt-12", className)}
    >
      <div className="bj-container space-y-12 md:space-y-16">
        <div className="max-w-3xl">
          <h2
            id="how-it-works-heading"
            className="font-display text-3xl font-semibold tracking-[-0.03em] text-noir md:text-4xl lg:text-[44px] lg:leading-[1.1]"
          >
            {title}
          </h2>
        </div>

        <div ref={gridRef} className="relative grid gap-12 md:grid-cols-4 md:gap-0">
          {/* Ligne verticale (mobile) */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[6px] top-0 w-px bg-noir/15 md:hidden"
          >
            <div
              className="h-full w-full origin-top bg-terracotta"
              style={{ transform: `scaleY(${progress})` }}
            />
          </div>
          {/* Ligne horizontale (desktop) qui se remplit au scroll */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[6px] hidden h-px bg-noir/15 md:block"
          >
            <div
              className="h-full w-full origin-left bg-terracotta"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>

          {steps.map((step, i) => (
            <StepCard
              key={step.number}
              step={step}
              index={i}
              active={progress >= i / last}
            />
          ))}
        </div>

        {/* Note transparente sur le barème dégressif + passerelle La Promesse */}
        <div className="rounded-[26px] bg-noir text-ivory px-6 py-7 md:px-10 md:py-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-[680px] space-y-2">
            <p className="font-display text-[19px] sm:text-[22px] font-semibold tracking-[-0.02em] text-white leading-snug">
              Une tarification dégressive et transparente : 10 000 FCFA forfait, puis 8 %, 5 % ou 3 % selon le volume.
            </p>
            <p className="text-[14.5px] leading-[1.6] text-ivory/72">
              La qualité à moindre coût : 0 FCFA de caution pour nos groupages et le transit seul, et 15 000 FCFA de caution (déductible de la commande) uniquement pour les recherches sur mesure.
            </p>
          </div>

          {(onOpenPromise || onStartQuote) && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {onStartQuote && (
                <button type="button" onClick={onStartQuote} className="bj-btn bj-btn-accent">
                  Demander un devis
                </button>
              )}
              {onOpenPromise && (
                <button
                  type="button"
                  onClick={onOpenPromise}
                  className="bj-btn border border-white/20 text-white hover:bg-white/10"
                >
                  Découvrir La Promesse
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProcessTimeline;
