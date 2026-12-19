import { useEffect, useRef, useState, type MouseEvent } from "react";
import { cn } from "@/lib/utils";
import type { TestimonialRecord } from "@/services/api";

const TESTIMONIALS_CSS = `
@keyframes bj-testi-marquee {
  0% { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(-50%, 0, 0); }
}
@keyframes bj-testi-word {
  0% { opacity: 0; transform: translateY(14px); filter: blur(4px); }
  100% { opacity: 1; transform: translateY(0); filter: blur(0); }
}
@keyframes bj-testi-num {
  0% { opacity: 0; transform: scale(0.86); filter: blur(8px); }
  100% { opacity: 1; transform: scale(1); filter: blur(0); }
}
@keyframes bj-testi-fade {
  0% { opacity: 0; transform: translateX(-12px); }
  100% { opacity: 1; transform: translateX(0); }
}
@media (prefers-reduced-motion: no-preference) {
  .bj-testi-marquee-track {
    animation: bj-testi-marquee 32s linear infinite;
  }
  .bj-testi-word {
    animation: bj-testi-word 420ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .bj-testi-num {
    animation: bj-testi-num 500ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .bj-testi-fade {
    animation: bj-testi-fade 360ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
}
`;

export interface TestimonialsSectionProps {
  title?: string;
  items: TestimonialRecord[];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onLeaveTestimonial: () => void;
  justPublishedName?: string | null;
  onDismissPublishedNotice?: () => void;
  autoplayMs?: number;
  loading?: boolean;
  className?: string;
}

export function TestimonialsSection({
  title = "Les meilleures collaborations commencent par la confiance.",
  items,
  activeIndex,
  onChangeIndex,
  onLeaveTestimonial,
  justPublishedName = null,
  onDismissPublishedNotice,
  autoplayMs = 7000,
  loading = false,
  className,
}: TestimonialsSectionProps) {
  const [paused, setPaused] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [reduceMotion, setReduceMotion] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const total = items.length;
  const safeActive = total > 0 ? ((activeIndex % total) + total) % total : 0;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const next = () => {
    if (total === 0) return;
    onChangeIndex((safeActive + 1) % total);
  };

  const prev = () => {
    if (total === 0) return;
    onChangeIndex((safeActive - 1 + total) % total);
  };

  // Défilement automatique (se relance à chaque changement, s'arrête au survol/focus)
  useEffect(() => {
    if (paused || reduceMotion || total < 2) return;
    const timer = window.setTimeout(() => {
      onChangeIndex((safeActive + 1) % total);
    }, autoplayMs);
    return () => window.clearTimeout(timer);
  }, [safeActive, paused, reduceMotion, total, autoplayMs, onChangeIndex]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / 300));
    const ny = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / 200));
    setParallax({ x: nx * 20, y: ny * 10 });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
    setPaused(false);
  };

  const current = total > 0 ? items[safeActive] : null;
  const words = current ? `“${current.feedback}”`.split(" ") : [];
  const countriesString = items.map((t) => t.country).join(" • ");

  return (
    <section
      id="temoignages"
      aria-labelledby="testimonials-heading"
      className={cn("overflow-hidden py-16 sm:py-24 scroll-mt-12", className)}
    >
      <style>{TESTIMONIALS_CSS}</style>

      <div className="bj-container space-y-10 md:space-y-14">
        <div className="max-w-3xl">
          <h2
            id="testimonials-heading"
            className="font-display text-3xl font-semibold tracking-[-0.03em] text-noir md:text-4xl lg:text-[44px] lg:leading-[1.1]"
          >
            {title}
          </h2>
        </div>

        <div className="space-y-6">
          {justPublishedName && (
            <div
              role="status"
              className="rounded-2xl border border-terracotta/35 bg-terracotta/10 px-5 py-4 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-terracotta shrink-0" />
                <p className="text-[14px] font-medium text-noir">
                  Merci <strong>{justPublishedName}</strong> — votre témoignage est maintenant
                  publié en direct et visible par tous les visiteurs.
                </p>
              </div>
              {onDismissPublishedNotice && (
                <button
                  type="button"
                  onClick={onDismissPublishedNotice}
                  className="font-mono text-[11px] uppercase tracking-[0.1em] text-noir/65 hover:text-noir cursor-pointer"
                >
                  Fermer
                </button>
              )}
            </div>
          )}

          {loading && total === 0 ? (
            <div className="rounded-3xl border border-noir/10 bg-white p-10 sm:p-14 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-noir/50">
                Chargement des témoignages...
              </p>
            </div>
          ) : total === 0 || !current ? (
            /* État vide lorsqu'aucun témoignage n'est présent (tous supprimés par l'admin) */
            <div className="rounded-3xl border border-dashed border-noir/20 bg-ivory-soft/80 px-6 py-14 sm:px-12 sm:py-16 text-center space-y-6">
              {/* Illustration SVG discrète d'absence de témoignage */}
              <div className="mx-auto w-24 h-24 rounded-3xl bg-white border border-noir/12 shadow-sm grid place-items-center">
                <svg
                  viewBox="0 0 64 64"
                  className="w-12 h-12"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="10"
                    y="14"
                    width="44"
                    height="32"
                    rx="10"
                    fill="#FAF8F3"
                    stroke="#202522"
                    strokeWidth="2.2"
                    strokeDasharray="4 3"
                  />
                  <path d="M22 46L17 54L30 46" fill="#FAF8F3" stroke="#202522" strokeWidth="2.2" strokeLinejoin="round" />
                  <path d="M22 28H42M22 35H34" stroke="#E76A38" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              <div className="max-w-[520px] mx-auto space-y-2">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-noir">
                  Aucun témoignage publié pour le moment.
                </h3>
                <p className="bj-body-muted">
                  Les retours d’expérience partagés par nos clients apparaîtront ici dès la
                  prochaine publication. Vous avez déjà travaillé avec BJ Business ? Soyez le
                  premier à partager votre avis.
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={onLeaveTestimonial}
                  className="bj-btn bj-btn-accent"
                >
                  Partager mon expérience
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
          ) : (
            /* Carte éditoriale des témoignages */
            <>
              <div
                ref={cardRef}
                role="group"
                aria-roledescription="carrousel"
                aria-label="Témoignages clients"
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={handleMouseLeave}
                onFocus={() => setPaused(true)}
                onBlur={() => setPaused(false)}
                className="relative overflow-hidden rounded-3xl border border-noir/12 bg-white shadow-card"
              >
                {/* Grand numéro en filigrane avec léger effet magnétique */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-3 flex select-none items-center font-display text-[11rem] sm:text-[15rem] md:text-[22rem] font-bold leading-none tracking-tighter text-noir/[0.045] transition-transform duration-300 ease-out md:-left-6"
                  style={{
                    transform: `translate3d(${parallax.x.toFixed(1)}px, ${parallax.y.toFixed(1)}px, 0)`,
                  }}
                >
                  <span key={`num-${current.id}-${safeActive}`} className="bj-testi-num block">
                    {String(safeActive + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Filigrane défilant des pays */}
                {!reduceMotion && countriesString && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden opacity-[0.045]"
                  >
                    <div className="bj-testi-marquee-track flex w-max whitespace-nowrap font-display text-4xl font-bold tracking-tight text-noir md:text-6xl">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <span key={i} className="mx-6">
                          {countriesString} •
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="relative flex">
                  {/* Colonne gauche : libellé vertical + progression */}
                  <div className="hidden flex-col items-center justify-center border-r border-noir/10 px-9 md:flex lg:px-12">
                    <span
                      className="font-mono text-xs uppercase tracking-widest text-noir/45"
                      style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
                    >
                      Témoignages
                    </span>
                    <div className="relative mt-8 h-32 w-px bg-noir/15">
                      <div
                        className="absolute left-0 top-0 w-full bg-terracotta transition-all duration-500 ease-out"
                        style={{ height: `${((safeActive + 1) / total) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Contenu du témoignage */}
                  <div className="min-w-0 flex-1 px-6 py-10 md:px-14 md:py-16">
                    <div key={`country-${current.id}-${safeActive}`} className="bj-testi-fade mb-7">
                      <span className="inline-flex items-center gap-2 rounded-full border border-noir/12 bg-ivory-soft px-3.5 py-1 font-mono text-xs font-medium text-noir/80">
                        <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                        {current.country}
                      </span>
                    </div>

                    <div
                      className="relative mb-10 min-h-[210px] sm:min-h-[180px] md:mb-12"
                      aria-live="polite"
                    >
                      <blockquote
                        key={`quote-${current.id}-${safeActive}`}
                        className="font-display text-2xl font-normal leading-[1.3] tracking-[-0.02em] text-noir sm:text-3xl md:text-[34px]"
                      >
                        {words.map((word, i) => (
                          <span
                            key={`${i}-${word}`}
                            style={{ animationDelay: `${Math.min(i * 28, 700)}ms` }}
                            className="bj-testi-word mr-[0.28em] inline-block"
                          >
                            {word}
                          </span>
                        ))}
                      </blockquote>
                    </div>

                    <div className="flex flex-wrap items-end justify-between gap-6">
                      <div
                        key={`author-${current.id}-${safeActive}`}
                        className="bj-testi-fade flex items-center gap-4"
                      >
                        <div className="h-px w-8 bg-noir" />
                        <div>
                          <p className="font-display text-base font-semibold text-noir">
                            {current.name}
                          </p>
                          <p className="text-sm text-noir/60">
                            {current.role ? `${current.role} · ${current.country}` : current.country}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3.5">
                        <span className="font-mono text-xs tabular-nums tracking-widest text-noir/55">
                          {String(safeActive + 1).padStart(2, "0")} /{" "}
                          {String(total).padStart(2, "0")}
                        </span>
                        <NavButton
                          label="Témoignage précédent"
                          onClick={prev}
                          d="M10 12L6 8L10 4"
                          disabled={total < 2}
                        />
                        <NavButton
                          label="Témoignage suivant"
                          onClick={next}
                          d="M6 4L10 8L6 12"
                          disabled={total < 2}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bandeau d'invitation à laisser son propre témoignage sur la page secondaire */}
              <div className="rounded-2xl border border-noir/10 bg-white/75 px-6 py-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-display text-[17px] font-semibold tracking-[-0.015em] text-noir">
                    Vous avez déjà testé nos services ?
                  </p>
                  <p className="text-[14px] text-noir/65">
                    Partagez votre retour d’expérience avec les autres entrepreneurs et importateurs.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onLeaveTestimonial}
                  className="bj-btn bj-btn-dark shrink-0"
                >
                  Laisser mon témoignage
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
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function NavButton({
  label,
  onClick,
  d,
  disabled,
}: {
  label: string;
  onClick: () => void;
  d: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex size-11 items-center justify-center rounded-full border border-noir/15 bg-ivory-soft text-noir outline-none transition-all hover:bg-noir hover:text-white focus-visible:ring-2 focus-visible:ring-terracotta active:scale-95 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
    >
      <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d={d}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export default TestimonialsSection;
