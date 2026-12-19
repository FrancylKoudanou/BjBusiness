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
      "Vous décrivez votre besoin (produit, photo, lien, quantité estimée et destination) sur la page Sourcing ou via une demande de devis. Nous identifions les usines adaptées en Chine, comparons les propositions et vérifions les échantillons. Une fois validée, nous gérons directement votre commande auprès du fournisseur, contrôlons la marchandise en entrepôt et organisons l’expédition jusqu’à votre port. Si vous avez déjà acheté vos articles, vous pouvez aussi passer par notre option Logistique uniquement pour le contrôle et l’envoi.",
  },
  {
    id: "produit-hors-catalogue",
    question: "Puis-je demander un produit qui ne figure pas dans le catalogue ?",
    answer:
      "Oui, absolument. La Marketplace étant en cours de préparation, l’essentiel de notre accompagnement repose sur le sourcing sur mesure. À partir d’une simple photo, d’une fiche technique, d’un lien (Alibaba, 1688, Made-in-China) ou d’un cahier des charges OEM/marque blanche, nous recherchons le bon fabricant et gérons la commande.",
  },
  {
    id: "trouver-fournisseur-chine",
    question: "Comment trouver un fournisseur en Chine ?",
    answer:
      "Nos équipes ancrées dans les grands bassins industriels chinois (Guangzhou, Yiwu, Shenzhen, Ningbo, Foshan) ciblent directement les fabricants réels plutôt que des intermédiaires. Nous vérifions les usines, négocions les quantités minimales (MOQ) et réalisons des contrôles qualité physiques avant le départ de l’entrepôt.",
  },
  {
    id: "pays-africains-desservis",
    question: "Quels sont les pays africains desservis ?",
    answer:
      "Nous assurons des liaisons maritimes et aériennes régulières vers le Togo (Port de Lomé), la Côte d’Ivoire (Port d’Abidjan), le Sénégal (Port de Dakar), le Bénin (Port de Cotonou) et le Cameroun (Port de Douala), ainsi que d’autres pays d’Afrique de l’Ouest et d’Afrique centrale sur demande.",
  },
  {
    id: "calcul-frais",
    question: "Comment sont calculés les frais d'approvisionnement ?",
    answer:
      "Notre tarification est transparente dès le devis : elle réunit le prix direct usine, le coût du fret (maritime ou aérien selon le volume, le poids et l’urgence) et une commission fixe de 1 % par article commandé, sans frais cachés. Lorsque vous nous confiez uniquement l’expédition d’une marchandise déjà achetée chez un fournisseur, seuls les frais de logistique et de transport s’appliquent.",
  },
  {
    id: "suivi-demande",
    question: "Puis-je suivre l'évolution de ma demande ?",
    answer:
      "Oui. Chaque dossier suit des étapes définies : réception de la demande, recherche usine et cotation sous 24 à 48h ouvrées, validation d’échantillon ou inspection photo en entrepôt, préparation du colisage et suivi d’acheminement jusqu’à livraison, avec des points réguliers tout au long du parcours.",
  },
  {
    id: "contacter-equipe",
    question: "Comment contacter l'équipe ?",
    answer:
      "Vous pouvez joindre notre équipe directement via la page dédiée en cliquant sur « Nous contacter » dans la barre flottante en bas de l’écran ou ci-contre, ou déposer une demande de devis. Un conseiller sourcing vous répond sous 24 à 48h ouvrées par e-mail ou WhatsApp.",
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
