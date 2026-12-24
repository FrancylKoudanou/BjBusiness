import { useId, useState } from "react";
import { cn } from "@/lib/utils";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const DEFAULT_ITEMS: FaqItem[] = [
  {
    id: "sourcing-fonctionnement",
    question: "Comment fonctionne le sourcing ?",
    answer:
      "Selon votre besoin, vous ouvrez un dossier en groupage catalogue (0 FCFA de caution), en sourcing sur mesure / création de marque OEM-ODM (avec une caution unique de 15 000 FCFA déductible si vous achetez, ou remboursée si nous ne trouvons pas votre produit), ou en transit seul si vous avez déjà payé votre fournisseur (0 FCFA de caution). Aucune commande n’est engagée sans devis accepté et contrat signé.",
  },
  {
    id: "produit-hors-catalogue",
    question: "Puis-je demander un produit qui ne figure pas dans le catalogue ?",
    answer:
      "Oui, tout à fait. Nos groupages couvrent notamment les instruments de musique & sonorisation, l’électronique, la mode, l’électroménager, la beauté et les équipements pro, mais notre service de sourcing sur mesure recherche n’importe quel article à partir d’une photo, d’un lien (1688, Alibaba) ou d’un cahier des charges OEM / ODM.",
  },
  {
    id: "trouver-fournisseur-chine",
    question: "Comment trouver un fournisseur en Chine ?",
    answer:
      "Nos équipes identifient directement les usines adaptées à votre produit, négocient les tarifs et MOQ, puis effectuent le contrôle sur les points convenus (quantité, aspect, photos/vidéos en entrepôt). Toute validation d’échantillon reste soumise à votre accord écrit sous 72 heures : votre silence ne vaut jamais validation.",
  },
  {
    id: "pays-africains-desservis",
    question: "Quels sont les pays africains desservis et quels sont les délais ?",
    answer:
      "BJ BUSINESS est basé au Bénin (Togba, Ouega-Tokpa, Abomey-Calavi / Cotonou) et accompagne les livraisons vers le Togo, la Côte d’Ivoire, le Sénégal, le Cameroun et l’Afrique de l’Ouest et Centrale. Les délais indicatifs sont de 15 à 30 jours en aérien et de 60 à 90 jours en maritime, calculés à compter du jour d’expédition par le transitaire.",
  },
  {
    id: "calcul-frais",
    question: "Comment sont calculés les frais d'approvisionnement et les commissions ?",
    answer:
      "Notre barème de sourcing (hors transport et douane) est dégressif : sur devis sous 100 000 FCFA ; 10 000 FCFA (forfait) de 100 000 à 250 000 FCFA ; 8 % de 250 001 à 500 000 FCFA ; 5 % de 500 001 à 2 000 000 FCFA ; 3 % (ou devis volume) au-delà de 2 000 000 FCFA. En fret aérien, le poids facturable est le maximum entre poids réel et poids volumétrique (L×l×H ÷ 6 000) ; en maritime, le volume est calculé en CBM avec un minimum de 0,10 CBM.",
  },
  {
    id: "suivi-demande",
    question: "Comment se passent le suivi et le paiement ?",
    answer:
      "Aucun paiement par carte bancaire n’est traité sur le site : après signature électronique du contrat, les règlements sont finalisés sur WhatsApp (+229 01 51 38 77 89), par Mobile Money (MTN / Moov / Celtiis) ou en espèces, toujours avec un reçu officiel. Chaque dossier est suivi étape par étape jusqu’à l’arrivée et la mise à disposition.",
  },
  {
    id: "contacter-equipe",
    question: "Comment contacter l'équipe ?",
    answer:
      "Vous pouvez utiliser la page « Nous contacter », écrire à contactbjbusiness229@gmail.com ou joindre nos lignes officielles (+229 01 51 38 77 89 et +229 01 64 88 46 87). En cas de réclamation, nous accusons réception sous 48 heures et apportons une réponse sous 15 jours.",
  },
];

const FAQ_CSS = `
@keyframes bj-faq-blur-in {
  0% {
    opacity: 0;
    filter: blur(10px);
    transform: translateY(3px);
  }
  100% {
    opacity: 1;
    filter: blur(0px);
    transform: translateY(0);
  }
}
@media (prefers-reduced-motion: no-preference) {
  .bj-faq-word {
    animation: bj-faq-blur-in 300ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
}
`;

/** Apparition du texte mot par mot avec un léger flou (accessible aux lecteurs d'écran). */
export function BlurredStagger({ text }: { text: string }) {
  return (
    <p aria-label={text} className="text-[15.5px] leading-[1.7] text-noir/68">
      {text.split(" ").map((word, i) => (
        <span
          key={`${i}-${word}`}
          aria-hidden="true"
          style={{ animationDelay: `${Math.min(i * 25, 1100)}ms` }}
          className="bj-faq-word mr-[0.26em] inline-block"
        >
          {word}
        </span>
      ))}
    </p>
  );
}

export interface FaqSectionProps {
  title?: string;
  description?: string;
  items?: FaqItem[];
  onOpenContact?: () => void;
  className?: string;
}

export function FaqSection({
  title = "Les questions que vous vous posez.",
  description = "Tout ce qu’il faut savoir avant de lancer votre première demande.",
  items = DEFAULT_ITEMS,
  onOpenContact,
  className,
}: FaqSectionProps) {
  // Accordéon replié au départ : seule la question est visible initialement.
  const [openId, setOpenId] = useState<string | null>(null);
  const baseId = useId();

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const contactPrompt = (
    <>
      Vous ne trouvez pas votre réponse ?{" "}
      {onOpenContact ? (
        <button
          type="button"
          onClick={onOpenContact}
          className="font-medium text-terracotta hover:underline cursor-pointer"
        >
          Nous contacter
        </button>
      ) : (
        <a href="/contact" className="font-medium text-terracotta hover:underline">
          Nous contacter
        </a>
      )}
      .
    </>
  );

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className={cn("overflow-hidden py-16 sm:py-24 scroll-mt-12", className)}
    >
      <style>{FAQ_CSS}</style>

      <div className="bj-container">
        <div className="grid gap-10 md:grid-cols-5 md:gap-14">
          {/* Colonne gauche : titre, description et lien contact */}
          <div className="md:col-span-2">
            <h2
              id="faq-heading"
              className="font-display text-3xl font-semibold tracking-[-0.03em] text-noir md:text-4xl lg:text-[44px] lg:leading-[1.1]"
            >
              {title}
            </h2>
            <p className="mt-4 text-balance text-lg leading-relaxed text-noir/65">
              {description}
            </p>
            <p className="mt-6 hidden text-[15px] text-noir/65 md:block">{contactPrompt}</p>
          </div>

          {/* Colonne droite : accordéon épuré */}
          <div className="md:col-span-3">
            <div>
              {items.map((item) => {
                const isOpen = openId === item.id;
                const buttonId = `${baseId}-btn-${item.id}`;
                const panelId = `${baseId}-panel-${item.id}`;

                return (
                  <div key={item.id} className="border-b border-noir/14">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-[16.5px] sm:text-[17.5px] font-medium tracking-[-0.015em] text-noir transition-colors hover:text-terracotta cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-lg"
                      >
                        <span>{item.question}</span>
                        <svg
                          viewBox="0 0 24 24"
                          className={cn(
                            "h-4 w-4 shrink-0 text-noir/60 transition-transform duration-300",
                            isOpen && "rotate-180 text-terracotta"
                          )}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="pb-5 pt-0.5"
                      >
                        <BlurredStagger key={`${item.id}-open`} text={item.answer} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-[15px] text-noir/65 md:hidden">{contactPrompt}</p>
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
