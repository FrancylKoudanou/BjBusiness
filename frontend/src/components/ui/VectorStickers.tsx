export type StickerGlyphName =
  | "factory"
  | "search"
  | "shield"
  | "ship"
  | "package"
  | "card"
  | "customs"
  | "route";

interface StickerGlyphProps {
  name: StickerGlyphName;
  className?: string;
}

export function StickerGlyph({ name, className = "w-4 h-4" }: StickerGlyphProps) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };

  switch (name) {
    case "factory":
      return (
        <svg {...common}>
          <path d="M3 21V10l6 4V10l6 4V10l6 4v7H3Z" />
          <path d="M7 21v-3M12 21v-3M17 21v-3" />
          <path d="M18 10V4h3v6" />
        </svg>
      );
    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5" />
          <path d="M8.5 11h5" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l7 3v5.5c0 4.6-2.9 8.5-7 9.5-4.1-1-7-4.9-7-9.5V6l7-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "ship":
      return (
        <svg {...common}>
          <path d="M3 16l2 4h14l2-4" />
          <path d="M5 16V9h14v7" />
          <path d="M9 9V5h6v4" />
          <path d="M2 20c2 1 4 1 6 0s4-1 6 0 4 1 6 0" />
        </svg>
      );
    case "package":
      return (
        <svg {...common}>
          <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" />
          <path d="M4 7.5 12 12l8-4.5" />
          <path d="M12 12v9" />
        </svg>
      );
    case "card":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="M3 10h18" />
          <path d="M7 15h4" />
        </svg>
      );
    case "customs":
      return (
        <svg {...common}>
          <path d="M6 3h9l4 4v14H6V3Z" />
          <path d="M15 3v4h4" />
          <path d="M9 12h6M9 16h4" />
        </svg>
      );
    case "route":
      return (
        <svg {...common}>
          <circle cx="6" cy="18" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <path d="M8.5 17.5C14 17 10 7 15.5 6.5" strokeDasharray="3 2.5" />
        </svg>
      );
  }
}

interface DieCutStickerProps {
  glyph: StickerGlyphName;
  label: string;
  tone?: "terracotta" | "noir" | "ivory";
  rotate?: string;
  className?: string;
}

/**
 * Sticker vectoriel détouré façon autocollant (bordure blanche + rotation subtile, zéro emoji).
 */
export function DieCutSticker({
  glyph,
  label,
  tone = "ivory",
  rotate = "-2deg",
  className = "",
}: DieCutStickerProps) {
  const toneClasses =
    tone === "terracotta"
      ? "bg-terracotta text-white"
      : tone === "noir"
      ? "bg-noir text-ivory"
      : "bg-ivory-soft text-noir";

  return (
    <span
      style={{ transform: `rotate(${rotate})` }}
      className={`inline-flex items-center gap-2 rounded-2xl border-[2.5px] border-white px-3 py-1.5 shadow-[0_10px_22px_-10px_rgba(32,37,34,0.3)] ${toneClasses} ${className}`}
    >
      <span
        className={`grid place-items-center w-6 h-6 rounded-lg ${
          tone === "terracotta"
            ? "bg-white/20 text-white"
            : tone === "noir"
            ? "bg-terracotta text-white"
            : "bg-terracotta/15 text-terracotta"
        }`}
      >
        <StickerGlyph name={glyph} className="w-3.5 h-3.5" />
      </span>
      <span className="font-mono text-[11px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap">
        {label}
      </span>
    </span>
  );
}
