import { BjLogo } from "@/components/ui/BjLogo";

interface TopBrandBarProps {
  onGoHome: () => void;
  onQuickExplore: () => void;
}

export function TopBrandBar({ onGoHome, onQuickExplore }: TopBrandBarProps) {
  return (
    <header className="relative z-30 w-full">
      <div className="bj-container flex items-center justify-between pt-5 sm:pt-6">
        <button
          type="button"
          onClick={onGoHome}
          className="group rounded-2xl p-1 -m-1 transition-opacity hover:opacity-90"
          aria-label="BJ Business — Retour à l'accueil"
        >
          <BjLogo size={38} showWordmark />
        </button>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex bj-mono-tag">
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden="true" />
            SOURCING DIRECT V1
          </span>
          <button
            type="button"
            onClick={onQuickExplore}
            aria-label="Découvrir notre promesse"
            className="w-9 h-9 rounded-full border border-noir/25 bg-white/50 hover:bg-white hover:border-terracotta transition-colors grid place-items-center"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-noir" />
          </button>
        </div>
      </div>
    </header>
  );
}
