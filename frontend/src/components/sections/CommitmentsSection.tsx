import { useState } from "react";
import { cn } from "@/lib/utils";

export interface Commitment {
  id: string;
  title: string;
  description: string;
  tone: string;
  image: string;
  imageAlt: string;
}

const DEFAULT_ITEMS: Commitment[] = [
  {
    id: "1",
    title: "Transparence sur les informations disponibles",
    description:
      "Nous partageons clairement les informations dont nous disposons sur les produits, les fournisseurs et les conditions.",
    tone: "bg-[#EFE6D2]",
    image: "/images/commitment-transparence.svg",
    imageAlt: "Document vérifié et loupe d'analyse transparente",
  },
  {
    id: "2",
    title: "Accompagnement dans la recherche",
    description:
      "Nous vous aidons à préciser votre besoin et à explorer les options pour trouver des fournisseurs adaptés.",
    tone: "bg-[#EAE5F5]",
    image: "/images/commitment-accompagnement.svg",
    imageAlt: "Accompagnement structuré entre votre besoin et des fournisseurs fiables",
  },
  {
    id: "3",
    title: "Suivi structuré des demandes",
    description:
      "Chaque demande suit des étapes définies, pour que vous sachiez toujours où elle en est.",
    tone: "bg-[#FBE7DC]",
    image: "/images/commitment-suivi.svg",
    imageAlt: "Suivi jalonné étape par étape de chaque dossier",
  },
  {
    id: "4",
    title: "Communication claire sur les différentes étapes",
    description:
      "Un langage simple et des points réguliers sur les différentes étapes de votre approvisionnement.",
    tone: "bg-[#E2EDF2]",
    image: "/images/commitment-communication.svg",
    imageAlt: "Communication directe et points d'avancement réguliers",
  },
];

export interface CommitmentsSectionProps {
  title?: string;
  items?: Commitment[];
  className?: string;
}

export function CommitmentsSection({
  title = "Le sourcing ne se limite pas à trouver un produit. Il faut pouvoir avancer avec confiance.",
  items = DEFAULT_ITEMS,
  className,
}: CommitmentsSectionProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  // Deux colonnes décalées : 1er et 3e à gauche, 2e et 4e à droite.
  const col1 = items.filter((_, i) => i % 2 === 0);
  const col2 = items.filter((_, i) => i % 2 === 1);

  return (
    <section
      id="nos-engagements"
      aria-labelledby="commitments-heading"
      className={cn("overflow-hidden py-16 sm:py-24 scroll-mt-12", className)}
    >
      <div className="bj-container space-y-12 md:space-y-16">
        <div className="max-w-3xl">
          <h2
            id="commitments-heading"
            className="font-display text-3xl font-semibold tracking-[-0.03em] text-noir md:text-4xl lg:text-[44px] lg:leading-[1.1]"
          >
            {title}
          </h2>
        </div>

        <div className="flex w-full select-none flex-col items-start gap-10 md:flex-row md:items-center lg:items-start md:gap-8 lg:gap-20">
          {/* Gauche : grille de cartes portrait en 2 colonnes décalées (centrée verticalement sur tablette) */}
          <div className="flex flex-shrink-0 gap-3 md:gap-3.5 lg:gap-4 mx-auto md:mx-0">
            <div className="flex flex-col gap-3 md:gap-3.5 lg:gap-4">
              {col1.map((item) => (
                <CommitmentCard
                  key={item.id}
                  item={item}
                  activeId={activeId}
                  onActive={setActiveId}
                  className="h-[170px] w-[140px] sm:h-[205px] sm:w-[165px] md:h-[205px] md:w-[162px] lg:h-[250px] lg:w-[200px]"
                />
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:mt-12 md:mt-14 lg:mt-16 md:gap-3.5 lg:gap-4">
              {col2.map((item) => (
                <CommitmentCard
                  key={item.id}
                  item={item}
                  activeId={activeId}
                  onActive={setActiveId}
                  className="h-[170px] w-[140px] sm:h-[205px] sm:w-[165px] md:h-[205px] md:w-[162px] lg:h-[250px] lg:w-[200px]"
                />
              ))}
            </div>
          </div>

          {/* Droite : liste des engagements alignée */}
          <div className="flex w-full flex-1 flex-col gap-6 md:gap-7 lg:gap-8 lg:pt-2">
            {items.map((item, i) => (
              <CommitmentRow
                key={item.id}
                item={item}
                index={i}
                activeId={activeId}
                onActive={setActiveId}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface ItemProps {
  item: Commitment;
  activeId: string | null;
  onActive: (id: string | null) => void;
}

function CommitmentCard({ item, activeId, onActive, className }: ItemProps & { className: string }) {
  const isActive = activeId === item.id;
  const isDimmed = activeId !== null && !isActive;

  return (
    <button
      type="button"
      aria-pressed={isActive}
      aria-label={item.title}
      onMouseEnter={() => onActive(item.id)}
      onMouseLeave={() => onActive(null)}
      onFocus={() => onActive(item.id)}
      onBlur={() => onActive(null)}
      onClick={() => onActive(isActive ? null : item.id)}
      className={cn(
        "flex-shrink-0 cursor-pointer overflow-hidden rounded-2xl p-0 text-left outline-none transition-opacity duration-300 focus-visible:ring-2 focus-visible:ring-terracotta",
        item.tone,
        className,
        isDimmed ? "opacity-60" : "opacity-100"
      )}
    >
      <div
        className={cn(
          "h-full w-full transition-[filter,transform] duration-500",
          isActive ? "scale-[1.03] grayscale-0" : "grayscale brightness-95"
        )}
      >
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
    </button>
  );
}

function CommitmentRow({ item, index, activeId, onActive }: ItemProps & { index: number }) {
  const isActive = activeId === item.id;
  const isDimmed = activeId !== null && !isActive;

  return (
    <div
      onMouseEnter={() => onActive(item.id)}
      onMouseLeave={() => onActive(null)}
      onClick={() => onActive(isActive ? null : item.id)}
      className={cn(
        "cursor-pointer transition-opacity duration-300",
        isDimmed ? "opacity-50" : "opacity-100"
      )}
    >
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className={cn(
            "h-3 flex-shrink-0 rounded-[5px] transition-all duration-300",
            isActive ? "w-6 bg-terracotta" : "w-4 bg-noir/25"
          )}
        />
        <h3
          className={cn(
            "font-display text-lg font-semibold leading-tight tracking-tight transition-colors duration-300 md:text-xl",
            isActive ? "text-noir" : "text-noir/80"
          )}
        >
          {item.title}
        </h3>
        <span className="ml-auto font-mono text-xs font-medium tabular-nums tracking-[0.2em] text-noir/45">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <p className="mt-2 max-w-md pl-[34px] text-sm leading-relaxed text-noir/65 md:text-base">
        {item.description}
      </p>
    </div>
  );
}

export default CommitmentsSection;
