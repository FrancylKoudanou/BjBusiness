import { useState, type CSSProperties } from "react";

type TagShape = "tag-left" | "tag-right";
type TagTone = "noir" | "terracotta" | "terracotta-deep" | "white" | "ivory-muted" | "ivory-soft";

type CategoryGlyph =
  | "cpu"
  | "factory"
  | "shirt"
  | "home"
  | "sun"
  | "baby"
  | "bricks"
  | "box"
  | "car"
  | "wrench"
  | "sparkle"
  | "compass";

export interface CategoryTagItem {
  id: string;
  label: string;
  shape: TagShape;
  tone: TagTone;
  glyph: CategoryGlyph;
}

/* Ligne 1 (défile vers la gauche) : tous les items ont le devant en triangle à gauche et le derrière carré à droite */
const ROW_ONE: CategoryTagItem[] = [
  { id: "musique", label: "Instruments de musique", shape: "tag-left", tone: "terracotta", glyph: "sparkle" },
  { id: "sonorisation", label: "Sonorisation & Studio", shape: "tag-left", tone: "noir", glyph: "cpu" },
  { id: "electronique", label: "Électronique & High-Tech", shape: "tag-left", tone: "white", glyph: "cpu" },
  { id: "equipements", label: "Équipements & Machines", shape: "tag-left", tone: "ivory-muted", glyph: "factory" },
  { id: "mode", label: "Mode & Accessoires", shape: "tag-left", tone: "terracotta-deep", glyph: "shirt" },
  { id: "maison", label: "Électroménager & Maison", shape: "tag-left", tone: "ivory-soft", glyph: "home" },
  { id: "solaire", label: "Énergie solaire", shape: "tag-left", tone: "noir", glyph: "sun" },
  { id: "beaute", label: "Beauté & Bien-être", shape: "tag-left", tone: "terracotta", glyph: "sparkle" },
];

/* Ligne 2 (défile vers la droite) : tous les items ont le devant en triangle à droite et le derrière carré à gauche */
const ROW_TWO: CategoryTagItem[] = [
  { id: "guitares", label: "Guitares & Claviers", shape: "tag-right", tone: "noir", glyph: "sparkle" },
  { id: "agriculture", label: "Machines & Agriculture", shape: "tag-right", tone: "terracotta", glyph: "factory" },
  { id: "informatique", label: "Informatique & Bureau", shape: "tag-right", tone: "white", glyph: "cpu" },
  { id: "maroquinerie", label: "Chaussures & Maroquinerie", shape: "tag-right", tone: "ivory-muted", glyph: "shirt" },
  { id: "cuisine", label: "Cuisine & Éclairage", shape: "tag-right", tone: "terracotta-deep", glyph: "home" },
  { id: "cosmetiques", label: "Cosmétiques & Soins", shape: "tag-right", tone: "ivory-soft", glyph: "sparkle" },
  { id: "outillage", label: "Outillage & Chantier", shape: "tag-right", tone: "white", glyph: "wrench" },
  { id: "oem-odm", label: "Création OEM / ODM", shape: "tag-right", tone: "noir", glyph: "box" },
];

function CategoryIcon({ glyph }: { glyph: CategoryGlyph }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "w-[15px] h-[15px]",
    "aria-hidden": true,
  };

  switch (glyph) {
    case "cpu":
      return (
        <svg {...props}>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9.5" y="9.5" width="5" height="5" />
          <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
        </svg>
      );
    case "factory":
      return (
        <svg {...props}>
          <path d="M3 20V10l6 4V10l6 4V10l6 4v6H3Z" />
          <path d="M18 10V4h3v6" />
        </svg>
      );
    case "shirt":
      return (
        <svg {...props}>
          <path d="M8 4 4 7l2.5 3L8 9v11h8V9l1.5 1L20 7l-4-3a4 4 0 0 1-8 0Z" />
        </svg>
      );
    case "home":
      return (
        <svg {...props}>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V20h14V9.5" />
          <path d="M9.5 20v-6h5v6" />
        </svg>
      );
    case "sun":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      );
    case "baby":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <path d="M9 10.5h.01M15 10.5h.01" strokeWidth="2.4" />
          <path d="M9.5 14.5a3.5 3.5 0 0 0 5 0" />
          <path d="M12 4a2.5 2.5 0 0 1 2 2" />
        </svg>
      );
    case "bricks":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 12h18M12 5v7M7.5 12v7M16.5 12v7" />
        </svg>
      );
    case "box":
      return (
        <svg {...props}>
          <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" />
          <path d="M4 7.5 12 12l8-4.5M12 12v9" />
        </svg>
      );
    case "car":
      return (
        <svg {...props}>
          <path d="M5 14 7 8h10l2 6" />
          <rect x="3" y="14" width="18" height="5" rx="2" />
          <circle cx="7.5" cy="19" r="1.5" />
          <circle cx="16.5" cy="19" r="1.5" />
        </svg>
      );
    case "wrench":
      return (
        <svg {...props}>
          <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.1-2.1 2.4-2.2Z" />
        </svg>
      );
    case "sparkle":
      return (
        <svg {...props}>
          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
        </svg>
      );
    case "compass":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6" />
        </svg>
      );
  }
}

const TONE_STYLE: Record<
  TagTone,
  { bg: string; fg: string; outline: string; iconFg: string }
> = {
  noir: {
    bg: "#202522",
    fg: "#FAF8F3",
    outline: "rgba(32,37,34,0.28)",
    iconFg: "#E76A38",
  },
  terracotta: {
    bg: "#E76A38",
    fg: "#FFFFFF",
    outline: "rgba(211,89,40,0.34)",
    iconFg: "#FFFFFF",
  },
  "terracotta-deep": {
    bg: "#D35928",
    fg: "#FFFFFF",
    outline: "rgba(180,70,28,0.34)",
    iconFg: "#FFFFFF",
  },
  white: {
    bg: "#FFFFFF",
    fg: "#202522",
    outline: "rgba(32,37,34,0.14)",
    iconFg: "#202522",
  },
  "ivory-muted": {
    bg: "#E7E1D4",
    fg: "#202522",
    outline: "rgba(32,37,34,0.16)",
    iconFg: "#202522",
  },
  "ivory-soft": {
    bg: "#FAF8F3",
    fg: "#202522",
    outline: "rgba(32,37,34,0.17)",
    iconFg: "#E76A38",
  },
};

const SNAKE_MARQUEE_CSS = `
.bj-cat-viewport {
  overflow-x: clip;
  overflow-y: visible;
  mask-image: linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%);
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%);
}
.bj-cat-row {
  overflow-x: clip;
  overflow-y: visible;
}
.bj-cat-track {
  display: flex;
  align-items: center;
  width: max-content;
  will-change: transform;
}
@media (prefers-reduced-motion: no-preference) {
  .bj-cat-track-left {
    animation: bj-marquee-left 76s linear infinite;
  }
  .bj-cat-track-right {
    animation: bj-marquee-right 80s linear infinite;
  }
  .bj-cat-snake-node {
    animation: bj-snake-wave 8s ease-in-out infinite;
    animation-delay: var(--snake-delay, 0s);
    will-change: transform;
  }
  .bj-cat-snake-node-reverse {
    animation-name: bj-snake-wave-reverse;
  }
}
/* Au survol : le défilement horizontal s'arrête pour ne pas fuir le curseur, mais la vague serpent continue */
.bj-cat-row:hover .bj-cat-track,
.bj-cat-row:focus-within .bj-cat-track {
  animation-play-state: paused;
}
/* Bouton Pause manuel : met tout en pause (accessibilité WCAG 2.2.2) */
.bj-cat-paused .bj-cat-track,
.bj-cat-paused .bj-cat-snake-node {
  animation-play-state: paused;
}
.bj-cat-tag {
  transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), filter 240ms ease;
  filter: drop-shadow(0 0 0.75px var(--tag-outline, rgba(32, 37, 34, 0.16)))
    drop-shadow(0 8px 16px rgba(32, 37, 34, 0.08));
}
.bj-cat-tag:hover,
.bj-cat-tag:focus-visible {
  transform: scale(1.045);
  filter: drop-shadow(0 1px 0 var(--tag-outline, rgba(32, 37, 34, 0.22)))
    drop-shadow(0 14px 22px rgba(32, 37, 34, 0.15));
}
@keyframes bj-marquee-left {
  0% { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(-50%, 0, 0); }
}
@keyframes bj-marquee-right {
  0% { transform: translate3d(-50%, 0, 0); }
  100% { transform: translate3d(0, 0, 0); }
}
@keyframes bj-snake-wave {
  0%, 100% { transform: translate3d(0, -7px, 0) rotate(-1.2deg); }
  50%      { transform: translate3d(0, 7px, 0) rotate(1.2deg); }
}
@keyframes bj-snake-wave-reverse {
  0%, 100% { transform: translate3d(0, 7px, 0) rotate(1.2deg); }
  50%      { transform: translate3d(0, -7px, 0) rotate(-1.2deg); }
}
`;

function TagTriangleTip({
  bg,
  direction,
}: {
  bg: string;
  direction: "left" | "right";
}) {
  return (
    <svg
      width="21"
      height="42"
      viewBox="0 0 21 42"
      fill="none"
      aria-hidden="true"
      className={`h-[42px] w-[21px] shrink-0 ${
        direction === "left" ? "scale-x-[-1] -mr-[1.5px]" : "-ml-[1.5px]"
      }`}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 0 H3 Q6 0 8.5 3 L19 17.5 Q21 21 19 24.5 L8.5 39 Q6 42 3 42 H0 Z M9.6 18.3 A2.7 2.7 0 1 0 9.6 23.7 A2.7 2.7 0 1 0 9.6 18.3 Z"
        fill={bg}
      />
    </svg>
  );
}

function CategoryTagButton({
  item,
  index,
  reverseWave = false,
  onSelect,
  tabHidden,
}: {
  item: CategoryTagItem;
  index: number;
  reverseWave?: boolean;
  onSelect: (categoryLabel: string) => void;
  tabHidden?: boolean;
}) {
  const palette = TONE_STYLE[item.tone];
  const isLeftFront = item.shape === "tag-left";

  // Déphasage continu (8s / 8 = 1s) : courbe sinusoïdale douce comme un serpent sans rupture
  const snakeDelay = `-${(index * 1.0).toFixed(2)}s`;

  return (
    <div
      style={{ "--snake-delay": snakeDelay } as CSSProperties}
      className={`bj-cat-snake-node shrink-0 ${reverseWave ? "bj-cat-snake-node-reverse" : ""}`}
    >
      <button
        type="button"
        tabIndex={tabHidden ? -1 : 0}
        aria-hidden={tabHidden || undefined}
        onClick={() => onSelect(item.label)}
        style={{ "--tag-outline": palette.outline } as CSSProperties}
        className="bj-cat-tag cursor-pointer focus-visible:outline-none group"
      >
        <span className="inline-flex items-stretch h-[42px]">
          {isLeftFront && <TagTriangleTip bg={palette.bg} direction="left" />}

          <span
            style={{
              backgroundColor: palette.bg,
              color: palette.fg,
            }}
            className={`inline-flex items-center gap-2 h-full ${
              isLeftFront
                ? "rounded-r-[9px] pl-1.5 pr-3.5"
                : "rounded-l-[9px] pl-3.5 pr-1.5"
            }`}
          >
            <span
              style={{ color: palette.iconFg }}
              className="shrink-0 transition-transform duration-200 group-hover:scale-110"
            >
              <CategoryIcon glyph={item.glyph} />
            </span>

            <span className="font-display text-[13.5px] sm:text-[14.5px] font-semibold tracking-[-0.015em] leading-none whitespace-nowrap">
              {item.label}
            </span>
          </span>

          {!isLeftFront && <TagTriangleTip bg={palette.bg} direction="right" />}
        </span>
      </button>
    </div>
  );
}

interface CategoriesExploreSectionProps {
  onOpenMarketplace: (selectedCategory?: string) => void;
}

export function CategoriesExploreSection({
  onOpenMarketplace,
}: CategoriesExploreSectionProps) {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      id="explorer-produits"
      aria-labelledby="categories-heading"
      className={`py-20 sm:py-28 scroll-mt-12 ${isPaused ? "bj-cat-paused" : ""}`}
    >
      <style>{SNAKE_MARQUEE_CSS}</style>

      {/* En-tête centré directement sur le grand titre */}
      <div className="bj-container text-center">
        <h2
          id="categories-heading"
          className="font-display text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-[-0.03em] leading-[1.1] text-noir max-w-[780px] mx-auto"
        >
          Tout ce dont vous avez besoin s’y trouve déjà.
        </h2>
      </div>

      {/* Double ruban en mouvement serpentin zigzag fluide */}
      <div className="mt-10 sm:mt-12 space-y-1.5 bj-cat-viewport py-2">
        {/* Ligne 1 : défilement vers la gauche, triangle devant à gauche / carré arrondi derrière à droite */}
        <div className="bj-cat-row py-3">
          <div className="bj-cat-track bj-cat-track-left gap-2 sm:gap-2.5 pr-2 sm:pr-2.5">
            {ROW_ONE.map((item, idx) => (
              <CategoryTagButton
                key={`r1-a-${item.id}`}
                item={item}
                index={idx}
                onSelect={onOpenMarketplace}
              />
            ))}
            {ROW_ONE.map((item, idx) => (
              <CategoryTagButton
                key={`r1-b-${item.id}`}
                item={item}
                index={idx + ROW_ONE.length}
                onSelect={onOpenMarketplace}
                tabHidden
              />
            ))}
          </div>
        </div>

        {/* Ligne 2 : défilement vers la droite, triangle devant à droite / carré arrondi derrière à gauche */}
        <div className="bj-cat-row py-3">
          <div className="bj-cat-track bj-cat-track-right gap-2 sm:gap-2.5 pr-2 sm:pr-2.5">
            {ROW_TWO.map((item, idx) => (
              <CategoryTagButton
                key={`r2-a-${item.id}`}
                item={item}
                index={idx}
                reverseWave
                onSelect={onOpenMarketplace}
              />
            ))}
            {ROW_TWO.map((item, idx) => (
              <CategoryTagButton
                key={`r2-b-${item.id}`}
                item={item}
                index={idx + ROW_TWO.length}
                reverseWave
                onSelect={onOpenMarketplace}
                tabHidden
              />
            ))}
          </div>
        </div>
      </div>

      {/* Contrôle discret Pause / Lecture (accessibilité WCAG 2.2.2) */}
      <div className="bj-container mt-2 flex justify-end">
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={
            isPaused
              ? "Reprendre le défilement des catégories"
              : "Mettre en pause le défilement des catégories"
          }
          className="inline-flex items-center gap-2 rounded-full border border-noir/15 bg-white/70 hover:bg-white px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-noir/70 hover:text-noir transition-colors cursor-pointer"
        >
          {isPaused ? (
            <>
              <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current" aria-hidden="true">
                <path d="M4 3.2v9.6L12.5 8 4 3.2Z" />
              </svg>
              Reprendre
            </>
          ) : (
            <>
              <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current" aria-hidden="true">
                <path d="M4 3h3v10H4V3Zm5 0h3v10H9V3Z" />
              </svg>
              Pause
            </>
          )}
        </button>
      </div>

      {/* Carte d'information & accès vers la Marketplace */}
      <div className="bj-container mt-8 sm:mt-10">
        <div className="bj-card p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-noir/10">
          <div className="max-w-[660px] space-y-2.5">
            <h3 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-noir leading-snug">
              Vous souhaitez découvrir plus de produits par catégorie ?
            </h3>
            <p className="bj-body-muted">
              Pour en savoir plus et consulter les articles sourcés directement auprès des usines,
              cliquez ci-contre pour accéder à notre marketplace.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onOpenMarketplace()}
              className="bj-btn bj-btn-accent"
            >
              Accéder à la Marketplace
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
    </section>
  );
}

export default CategoriesExploreSection;
