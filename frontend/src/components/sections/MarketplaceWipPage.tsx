interface MarketplaceWipPageProps {
  selectedCategory?: string | null;
  onBackHome: () => void;
  onRequestQuote: () => void;
}

export function MarketplaceWipPage({
  selectedCategory,
  onBackHome,
  onRequestQuote,
}: MarketplaceWipPageProps) {
  return (
    <section aria-labelledby="marketplace-wip-heading" className="py-4 sm:py-8">
      <div className="mx-auto max-w-[820px] rounded-[28px] border border-noir/12 bg-white p-7 sm:p-12 shadow-card text-center space-y-7">
        {/* Badge statut construction / maintenance */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-terracotta/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
            <svg
              viewBox="0 0 24 24"
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.1-2.1 2.4-2.2Z" />
            </svg>
            EN COURS DE CONSTRUCTION · MAINTENANCE
          </span>

          {selectedCategory && (
            <span className="bj-mono-tag">Catégorie : {selectedCategory}</span>
          )}
        </div>

        {/* Illustration dédiée */}
        <div className="mx-auto max-w-[520px] overflow-hidden rounded-[22px] border border-noir/10 bg-ivory-soft">
          <img
            src="/images/marketplace-wip.jpg"
            alt="Marketplace BJ Business en cours de construction"
            width={720}
            height={480}
            decoding="async"
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="space-y-3 max-w-[600px] mx-auto">
          <h1
            id="marketplace-wip-heading"
            className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-noir"
          >
            La Marketplace n&apos;est pas encore disponible.
          </h1>
          <p className="bj-body-muted">
            Notre espace catalogue B2B est actuellement en cours de construction et de
            préparation. Vous pouvez toutefois lancer dès maintenant une demande de sourcing
            personnalisé ou revenir à la page d&apos;accueil.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button type="button" onClick={onBackHome} className="bj-btn bj-btn-dark">
            <svg
              viewBox="0 0 20 20"
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M16 10H4M9 5l-5 5 5 5" />
            </svg>
            Retour à la page d&apos;accueil
          </button>

          <button type="button" onClick={onRequestQuote} className="bj-btn bj-btn-outline">
            Demander un devis direct
          </button>
        </div>
      </div>
    </section>
  );
}

export default MarketplaceWipPage;
