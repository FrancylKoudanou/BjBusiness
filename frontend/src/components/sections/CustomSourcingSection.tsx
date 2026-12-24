import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type FormEvent,
} from "react";
import { Select, type TSelectData } from "@/components/ui/select";
import { StickerGlyph, type StickerGlyphName } from "@/components/ui/VectorStickers";
import { submitQuote, type QuoteRecord } from "@/services/api";

type ServiceMode = "sourcing" | "logistique";
type TransitionPhase = "visible" | "exiting" | "entering";

const REASSURANCE_CARDS: Record<
  ServiceMode,
  Array<{ title: string; subtitle: string; detail: string; glyph: StickerGlyphName }>
> = {
  sourcing: [
    {
      title: "USINES DIRECTES",
      subtitle: "SOURCING VÉRIFIÉ",
      detail: "Identification des vrais fabricants",
      glyph: "factory",
    },
    {
      title: "24H – 48H",
      subtitle: "PREMIÈRES PISTES",
      detail: "Devis clair EXW / FOB & MOQ",
      glyph: "search",
    },
    {
      title: "BARÈME 3% – 8%",
      subtitle: "COMMISSION DÉGRESSIVE",
      detail: "Forfait 10K · 8% · 5% · 3% selon volume",
      glyph: "card",
    },
    {
      title: "15 000 FCFA",
      subtitle: "CAUTION SUR MESURE",
      detail: "Déduite si achat · 0 F sur transit",
      glyph: "shield",
    },
  ],
  logistique: [
    {
      title: "ENTREPÔT CHINE",
      subtitle: "RÉCEPTION & GROUPAGE",
      detail: "Guangzhou, Yiwu, Shenzhen, Ningbo",
      glyph: "package",
    },
    {
      title: "0 FCFA CAUTION",
      subtitle: "TRANSIT & EXPÉDITION SEULS",
      detail: "Achats déjà payés au fournisseur",
      glyph: "shield",
    },
    {
      title: "MER & AIR",
      subtitle: "FRET INDICATIF",
      detail: "15–30 j aérien · 60–90 j maritime",
      glyph: "ship",
    },
    {
      title: "CORRIDOR DIRECT",
      subtitle: "SUIVI ÉTAPE PAR ÉTAPE",
      detail: "De l'entrepôt Chine à votre port",
      glyph: "route",
    },
  ],
};

const PLATFORMS = [
  {
    id: "alibaba",
    label: "ALIBABA",
    buildSearchUrl: (q: string) =>
      `https://www.alibaba.com/trade/search?SearchText=${encodeURIComponent(q || "sourcing")}`,
  },
  {
    id: "1688",
    label: "1688.COM",
    buildSearchUrl: (q: string) =>
      `https://s.1688.com/selloffer/offer_search.htm?keywords=${encodeURIComponent(q || "factory")}`,
  },
  {
    id: "made-in-china",
    label: "MADE-IN-CHINA",
    buildSearchUrl: (q: string) =>
      `https://www.made-in-china.com/productdirectory.do?word=${encodeURIComponent(q || "manufacturer")}`,
  },
  {
    id: "aliexpress",
    label: "ALIEXPRESS",
    buildSearchUrl: (q: string) =>
      `https://www.aliexpress.com/wholesale?SearchText=${encodeURIComponent(q || "wholesale")}`,
  },
] as const;

const CHINA_HUB_OPTIONS: TSelectData[] = [
  { id: "guangzhou", value: "Guangzhou", label: "Guangzhou", description: "Hub central · Consolidation", icon: "CN" },
  { id: "yiwu", value: "Yiwu", label: "Yiwu", description: "Petits lots & quincaillerie", icon: "YW" },
  { id: "shenzhen", value: "Shenzhen", label: "Shenzhen", description: "Électronique & solaire", icon: "SZ" },
  { id: "ningbo", value: "Ningbo", label: "Ningbo", description: "Machines & industriel", icon: "NB" },
  { id: "foshan", value: "Foshan", label: "Foshan", description: "Mobilier & BTP", icon: "FS" },
];

const DESTINATION_OPTIONS: TSelectData[] = [
  { id: "bj", value: "Bénin (Port de Cotonou)", label: "Bénin (Cotonou / Calavi)", description: "Aérien 15–30 j · Marit. 60–90 j", icon: "BJ" },
  { id: "tg", value: "Togo (Port de Lomé)", label: "Togo (Port de Lomé)", description: "Aérien 15–30 j · Marit. 60–90 j", icon: "TG" },
  { id: "ci", value: "Côte d'Ivoire (Port d'Abidjan)", label: "Côte d'Ivoire (Abidjan)", description: "Aérien 15–30 j · Marit. 60–90 j", icon: "CI" },
  { id: "sn", value: "Sénégal (Port de Dakar)", label: "Sénégal (Port de Dakar)", description: "Aérien 15–30 j · Marit. 60–90 j", icon: "SN" },
  { id: "cm", value: "Cameroun (Port de Douala)", label: "Cameroun (Port de Douala)", description: "Aérien 15–30 j · Marit. 60–90 j", icon: "CM" },
  { id: "other", value: "Autre pays d'Afrique", label: "Autre pays d'Afrique", description: "Corridor dédié sur devis", icon: "AF" },
];

const AFTER_STEPS: Record<
  ServiceMode,
  Array<{ num: string; title: string; copy: string }>
> = {
  sourcing: [
    {
      num: "01",
      title: "Brief & caution de 15 000 FCFA",
      copy: "La caution ouvre immédiatement votre recherche sur mesure en Chine (0 FCFA pour les groupages, le catalogue et le transit seul).",
    },
    {
      num: "02",
      title: "Devis, barème & contrat en ligne",
      copy: "Vous recevez les prix usine, la commission dégressive (10 000 F forfait puis 8 %, 5 % ou 3 %) et validez par signature + Mobile Money sur WhatsApp.",
    },
    {
      num: "03",
      title: "Achat, contrôle & déduction caution",
      copy: "La caution de 15 000 FCFA est intégralement déduite si vous achetez, ou remboursée si nous ne trouvons pas votre produit selon vos critères écrits.",
    },
  ],
  logistique: [
    {
      num: "01",
      title: "Aucune caution de recherche",
      copy: "Vous avez déjà payé votre fournisseur en Chine : nous vous transmettons l'adresse d'entrepôt et votre référence colis.",
    },
    {
      num: "02",
      title: "Pesée, CBM & preuve photo",
      copy: "Aérien calculé au max(poids réel, poids volumétrique) ; maritime au volume CBM (min. 0,10 CBM) avec photos avant départ.",
    },
    {
      num: "03",
      title: "Acheminement 15–30 j / 60–90 j",
      copy: "Suivi étape par étape dès l'expédition par le transitaire jusqu'à votre port ou retrait.",
    },
  ],
};

const SOURCING_ANIM_CSS = `
.bj-src-swap {
  will-change: opacity, transform, filter;
  transition:
    opacity 420ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 460ms cubic-bezier(0.22, 1, 0.36, 1),
    filter 380ms ease;
}
.bj-src-swap[data-phase="exiting"] {
  opacity: 0;
  transform: translate3d(0, 12px, 0);
  filter: blur(5px);
  transition-duration: 240ms;
  transition-timing-function: cubic-bezier(0.4, 0, 1, 1);
}
.bj-src-swap[data-phase="entering"] {
  opacity: 0;
  transform: translate3d(0, -10px, 0);
  filter: blur(5px);
  transition: none;
}
.bj-src-swap[data-phase="visible"] {
  opacity: 1;
  transform: none;
  filter: none;
}
.bj-src-reveal {
  opacity: 0;
  transform: translate3d(0, 22px, 0);
  transition:
    opacity 540ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 540ms cubic-bezier(0.22, 1, 0.36, 1);
}
.bj-src-reveal[data-visible="true"] {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}
@media (prefers-reduced-motion: reduce) {
  .bj-src-swap,
  .bj-src-reveal {
    transition: none !important;
    transform: none !important;
    filter: none !important;
    opacity: 1 !important;
  }
}
`;

interface UploadedPhoto {
  id: string;
  name: string;
  previewUrl: string;
}

interface CustomSourcingSectionProps {
  onOpenContact: () => void;
}

export function CustomSourcingSection({ onOpenContact }: CustomSourcingSectionProps) {
  const [mode, setMode] = useState<ServiceMode>("sourcing");
  const [phase, setPhase] = useState<TransitionPhase>("visible");
  const swapTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);
  const [articleLink, setArticleLink] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [productName, setProductName] = useState("");
  const [budgetOrVolume, setBudgetOrVolume] = useState("");
  const [chinaHub, setChinaHub] = useState("Guangzhou");
  const [destinationCountry, setDestinationCountry] = useState("Togo (Port de Lomé)");
  const [transportMode, setTransportMode] = useState<"maritime" | "aerien" | "mixte">("maritime");
  const [details, setDetails] = useState("");
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const photosRef = useRef<UploadedPhoto[]>([]);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createdQuote, setCreatedQuote] = useState<QuoteRecord | null>(null);
  const [afterBandVisible, setAfterBandVisible] = useState(false);
  const afterBandRef = useRef<HTMLDivElement>(null);
  const fileInputId = useId();

  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  useEffect(() => {
    return () => {
      photosRef.current.forEach((p) => URL.revokeObjectURL(p.previewUrl));
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const el = afterBandRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setAfterBandVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAfterBandVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const switchMode = (nextMode: ServiceMode) => {
    if (nextMode === mode) return;
    if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    setErrorMsg(null);
    setCreatedQuote(null);
    setPhase("exiting");

    swapTimerRef.current = window.setTimeout(() => {
      setMode(nextMode);
      setPhase("entering");
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = requestAnimationFrame(() => {
          setPhase("visible");
        });
      });
    }, 250);
  };

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    const remaining = Math.max(0, 4 - photos.length);
    const accepted = files.slice(0, remaining).map((file) => ({
      id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name,
      previewUrl: URL.createObjectURL(file),
    }));

    setPhotos((prev) => [...prev, ...accepted]);
    event.target.value = "";
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const resetForm = () => {
    photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setArticleLink("");
    setProductName("");
    setBudgetOrVolume("");
    setDetails("");
    setPhotos([]);
    setSelectedPlatform(null);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);

    const trimmedContact = contactInfo.trim();
    const isEmail = trimmedContact.includes("@");

    const composedDetails = [
      mode === "sourcing"
        ? `[MODE: SOURCING PERSONNALISÉ · CAUTION 15 000 F CFA]`
        : `[MODE: LOGISTIQUE / EXPÉDITION DIRECTE · 0 F CAUTION]`,
      articleLink.trim() ? `Lien / Référence : ${articleLink.trim()}` : null,
      selectedPlatform ? `Plateforme consultée : ${selectedPlatform}` : null,
      photos.length > 0
        ? `Visuels joints (${photos.length}) : ${photos.map((p) => p.name).join(", ")}`
        : null,
      details.trim() ? `Précisions : ${details.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    setSubmitting(true);
    try {
      const result = await submitQuote({
        contactName: contactName.trim(),
        contactEmail: isEmail ? trimmedContact : "",
        contactWhatsapp: isEmail ? "" : trimmedContact,
        productName: productName.trim(),
        category: mode === "sourcing" ? "Sourcing personnalisé" : "Logistique & Expédition",
        chinaHub,
        destinationCountry,
        quantityEstimate: budgetOrVolume.trim(),
        transportMode,
        details: composedDetails,
      });
      setCreatedQuote(result.data);
      resetForm();
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Impossible d'envoyer la demande. Vérifiez que le serveur backend est démarré."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const reassurance = REASSURANCE_CARDS[mode];
  const afterSteps = AFTER_STEPS[mode];

  return (
    <section aria-labelledby="custom-sourcing-heading" className="space-y-12 sm:space-y-14">
      <style>{SOURCING_ANIM_CSS}</style>

      {/* En-tête éditorial + sélecteur animé SOURCING / LOGISTIQUE */}
      <div className="max-w-[880px] mx-auto text-center space-y-6">
        <div
          data-phase={phase}
          className="bj-src-swap space-y-4"
        >
          <h1
            id="custom-sourcing-heading"
            className="font-display text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-[-0.04em] leading-[1.03] uppercase text-noir"
          >
            {mode === "sourcing" ? (
              <>
                SOURCING <span className="text-terracotta">SUR MESURE</span>
              </>
            ) : (
              <>
                EXPÉDITION <span className="text-terracotta">DIRECTE</span>
              </>
            )}
          </h1>

          <p className="mx-auto max-w-[700px] bj-body-muted text-[16px] sm:text-[17.5px]">
            {mode === "sourcing"
              ? "Confiez-nous la recherche d’usine en Chine, le contrôle qualité et la création de marque (OEM/ODM) — avec une caution de 15 000 F CFA déductible de votre commande."
              : "Vous avez déjà acheté votre marchandise auprès d’un fournisseur chinois ? Faites-la livrer dans notre entrepôt pour le contrôle photo, le groupage et l’expédition (0 F CFA de caution)."}
          </p>
        </div>

        {/* Interrupteur SOURCING / LOGISTIQUE avec pilule glissante */}
        <div className="flex flex-col items-center gap-2.5">
          <div
            role="tablist"
            aria-label="Choisir le type de service"
            className="relative inline-grid grid-cols-2 rounded-full border border-noir/15 bg-white/90 p-1.5 shadow-[0_12px_30px_-18px_rgba(32,37,34,0.28)]"
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-6px)] rounded-full bg-noir transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mode === "logistique" ? "translate-x-full" : "translate-x-0"
              }`}
            />
            <button
              type="button"
              role="tab"
              aria-selected={mode === "sourcing"}
              onClick={() => switchMode("sourcing")}
              className={`relative z-10 inline-flex items-center justify-center gap-2 rounded-full px-5 sm:px-7 py-2.5 font-mono text-[12px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 cursor-pointer ${
                mode === "sourcing" ? "text-white" : "text-noir/70 hover:text-noir"
              }`}
            >
              <StickerGlyph name="search" className="w-4 h-4" />
              SOURCING
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === "logistique"}
              onClick={() => switchMode("logistique")}
              className={`relative z-10 inline-flex items-center justify-center gap-2 rounded-full px-5 sm:px-7 py-2.5 font-mono text-[12px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 cursor-pointer ${
                mode === "logistique" ? "text-white" : "text-noir/70 hover:text-noir"
              }`}
            >
              <StickerGlyph name="ship" className="w-4 h-4" />
              LOGISTIQUE
            </button>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-noir/50">
            {mode === "sourcing"
              ? "Recherche + négociation + commande + fret"
              : "Réception entrepôt Chine + contrôle + fret"}
          </span>
        </div>
      </div>

      {/* 4 cartes repères : mobile en file horizontale sans barre visible, tablette 2x2, desktop 4 colonnes */}
      <div
        data-phase={phase}
        className="bj-src-swap bj-no-scrollbar flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-3.5 -mx-5 px-5 pb-1 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-4 md:overflow-visible md:mx-0 md:px-0 md:pb-0"
      >
        {reassurance.map((card, index) => (
          <div
            key={card.title}
            style={{ transitionDelay: `${index * 35}ms` } as CSSProperties}
            className="shrink-0 w-[82%] sm:w-[62%] md:w-auto snap-center group rounded-[22px] border border-noir/10 bg-white/90 p-5 space-y-3 shadow-[0_14px_30px_-24px_rgba(32,37,34,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/35"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-terracotta/12 text-terracotta grid place-items-center transition-transform duration-300 group-hover:scale-105">
                <StickerGlyph name={card.glyph} className="w-[18px] h-[18px]" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.14em] text-noir/35">
                0{index + 1}
              </span>
            </div>
            <div className="space-y-0.5">
              <div className="font-display text-[17px] font-semibold tracking-[-0.02em] text-noir">
                {card.title}
              </div>
              <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-terracotta">
                {card.subtitle}
              </div>
              <p className="text-[12.5px] text-noir/60 pt-1">{card.detail}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Espace principal 2 colonnes : la colonne gauche reste fixe (sticky) jusqu'à ce que son bas atteigne le bas du formulaire */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
        {/* Colonne gauche sticky : mobile empilé, tablette sur 1 ligne 2 colonnes, desktop sticky 1 colonne */}
        <aside className="lg:col-span-4">
          <div
            data-phase={phase}
            className="bj-src-swap grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 items-start lg:sticky lg:top-6"
          >
            {/* Carte 1 : Lien article / suivi colis */}
            <div className="bj-card p-5 sm:p-6 space-y-3.5 border border-noir/10">
              <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-noir">
                <span className="w-7 h-7 rounded-lg bg-ivory-soft border border-noir/10 grid place-items-center text-terracotta shrink-0">
                  <StickerGlyph name="route" className="w-3.5 h-3.5" />
                </span>
                {mode === "sourcing"
                  ? "LIEN DE L’ARTICLE (OPTIONNEL)"
                  : "LIEN OU SUIVI COLIS (OPTIONNEL)"}
              </div>

              <input
                type="url"
                value={articleLink}
                onChange={(e) => setArticleLink(e.target.value)}
                placeholder={
                  mode === "sourcing"
                    ? "Collez le lien ici (1688, Alibaba...)"
                    : "Lien commande ou n° de suivi Chine..."
                }
                className="w-full h-11 rounded-xl border border-noir/15 bg-ivory-soft px-3.5 text-[13.5px] text-noir placeholder:text-noir/40 focus:border-terracotta focus:outline-none"
              />

              {mode === "sourcing" ? (
                <div className="pt-0.5 space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-noir/55">
                    OU RECHERCHEZ SUR :
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {PLATFORMS.map((platform) => {
                      const isPicked = selectedPlatform === platform.label;
                      return (
                        <a
                          key={platform.id}
                          href={platform.buildSearchUrl(productName)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setSelectedPlatform(platform.label)}
                          className={`h-9 rounded-xl border px-2.5 flex items-center justify-center font-mono text-[10.5px] font-semibold tracking-[0.06em] transition-colors ${
                            isPicked
                              ? "border-terracotta bg-terracotta text-white"
                              : "border-noir/12 bg-ivory-soft text-noir hover:border-terracotta hover:text-terracotta"
                          }`}
                        >
                          {platform.label}
                        </a>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="pt-0.5 space-y-1.5">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-noir/55">
                    ENTREPÔT D&apos;ORIGINE EN CHINE
                  </span>
                  <Select
                    data={CHINA_HUB_OPTIONS}
                    value={chinaHub}
                    onChange={setChinaHub}
                    title="Entrepôt en Chine"
                    ariaLabel="Entrepôt d'origine en Chine"
                  />
                </div>
              )}
            </div>

            {/* Carte 2 : Style sobre et épuré sans bordure latérale ni excès de couleurs */}
            {mode === "sourcing" ? (
              <div className="rounded-[22px] border border-noir/12 bg-ivory-soft p-5 sm:p-6 space-y-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg border border-noir/10 bg-white text-noir/75 grid place-items-center shrink-0">
                    <StickerGlyph name="shield" className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-noir">
                    ENGAGEMENT &amp; CAUTION
                  </span>
                </div>

                <div className="space-y-2.5 text-[13px] leading-[1.6] text-noir/72">
                  <p>
                    Une caution de{" "}
                    <strong className="font-semibold text-noir">15 000 F CFA</strong> est demandée
                    uniquement pour une recherche sur mesure.
                  </p>
                  <p>
                    Elle est <strong className="font-medium text-noir">100 % déduite</strong> de
                    votre commande si vous achetez, ou{" "}
                    <strong className="font-medium text-noir">remboursée</strong> si BJ BUSINESS ne
                    trouve pas le produit selon vos critères écrits.
                  </p>
                  <p className="text-[12.5px] text-noir/60">
                    Non remboursée si vous annulez après le lancement de la recherche.
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-[22px] border border-noir/12 bg-ivory-soft p-5 sm:p-6 space-y-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg border border-noir/10 bg-white text-noir/75 grid place-items-center shrink-0">
                    <StickerGlyph name="ship" className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-noir">
                    RÉCEPTION &amp; EXPÉDITION
                  </span>
                </div>

                <p className="text-[13px] leading-[1.6] text-noir/72">
                  Vous achetez directement auprès d&apos;un fournisseur en Chine ? Faites livrer
                  vos cartons à notre entrepôt :{" "}
                  <strong className="font-semibold text-noir">0 F CFA de caution</strong> de
                  recherche.
                </p>

                <ul className="space-y-1.5 pt-2 border-t border-noir/10 text-[12.5px] text-noir/70">
                  <li>• Réception et pesée vérifiée à l&apos;entrepôt</li>
                  <li>• Reportage photo avant embarquement</li>
                  <li>• Aérien 15–30 j · Maritime 60–90 j (indicatifs)</li>
                </ul>
              </div>
            )}
          </div>
        </aside>

        {/* Colonne droite : Formulaire structuré qui défile indépendamment de la colonne sticky */}
        <div
          data-phase={phase}
          className="bj-src-swap lg:col-span-8 bj-card p-6 sm:p-8 lg:p-9 border border-noir/10"
        >
          {createdQuote ? (
            <div className="py-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-terracotta/12 text-terracotta px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em]">
                DOSSIER ENREGISTRÉ
              </div>
              <h2 className="bj-heading-md">
                Merci {createdQuote.contactName}, votre demande est transmise.
              </h2>
              <p className="bj-body-muted">
                Votre demande concernant <strong>{createdQuote.productName}</strong> à destination de{" "}
                <strong>{createdQuote.destinationCountry}</strong> a bien été prise en compte par
                notre équipe.
              </p>
              <div className="rounded-2xl bg-ivory-soft p-4 border border-noir/10 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[12px] text-noir/65">RÉFÉRENCE DOSSIER</span>
                <span className="font-mono text-[15px] font-semibold text-noir">
                  {createdQuote.referenceCode}
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setCreatedQuote(null)}
                  className="bj-btn bj-btn-dark"
                >
                  Envoyer une autre demande
                </button>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="bj-btn bj-btn-outline"
                >
                  Nous contacter
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7">
              {/* Étape 01 : Article & Budget / Volume */}
              <div className="space-y-4 pb-6 border-b border-noir/10">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                    01 · {mode === "sourcing" ? "ARTICLE RECHERCHÉ" : "CARGAISON À EXPÉDIER"}
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-noir/45">
                    Champs requis *
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-noir/70">
                      {mode === "sourcing" ? "NOM DU PRODUIT *" : "NATURE DE LA MARCHANDISE *"}
                    </span>
                    <input
                      type="text"
                      required
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      placeholder={
                        mode === "sourcing"
                          ? "Ex. Panneaux solaires, presse à huile..."
                          : "Ex. 4 cartons textiles, pièces auto..."
                      }
                      className="w-full h-12 rounded-xl border border-noir/15 bg-ivory-soft px-4 text-[14.5px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-noir/70">
                      {mode === "sourcing" ? "BUDGET & QUANTITÉ ESTIMÉS" : "POIDS OU VOLUME ESTIMÉ"}
                    </span>
                    <input
                      type="text"
                      value={budgetOrVolume}
                      onChange={(e) => setBudgetOrVolume(e.target.value)}
                      placeholder={
                        mode === "sourcing"
                          ? "Ex. 2 000 000 FCFA · 300 unités"
                          : "Ex. 65 kg / 0,8 CBM"
                      }
                      className="w-full h-12 rounded-xl border border-noir/15 bg-ivory-soft px-4 text-[14.5px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none"
                    />
                  </label>
                </div>
              </div>

              {/* Étape 02 : Coordonnées & Acheminement */}
              <div className="space-y-4 pb-6 border-b border-noir/10">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                  02 · VOS COORDONNÉES &amp; ITINÉRAIRE
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="block space-y-1.5">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-noir/70">
                      NOM / ENTREPRISE *
                    </span>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Votre nom ou société"
                      className="w-full h-11 rounded-xl border border-noir/15 bg-ivory-soft px-3.5 text-[14px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-noir/70">
                      WHATSAPP OU EMAIL *
                    </span>
                    <input
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="+228 90... ou email"
                      className="w-full h-11 rounded-xl border border-noir/15 bg-ivory-soft px-3.5 text-[14px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none"
                    />
                  </label>

                  <div className="space-y-1.5">
                    <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-noir/70">
                      DESTINATION AFRIQUE *
                    </span>
                    <Select
                      data={DESTINATION_OPTIONS}
                      value={destinationCountry}
                      onChange={setDestinationCountry}
                      title="Destination Afrique"
                      ariaLabel="Destination Afrique"
                      align="right"
                    />
                  </div>
                </div>

                {mode === "sourcing" && (
                  <div className="space-y-1.5">
                    <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-noir/70">
                      BASSIN DE RECHERCHE SOUHAITÉ (CHINE)
                    </span>
                    <Select
                      data={CHINA_HUB_OPTIONS}
                      value={chinaHub}
                      onChange={setChinaHub}
                      title="Bassin industriel en Chine"
                      ariaLabel="Bassin de recherche souhaité en Chine"
                    />
                  </div>
                )}

                <div className="space-y-2 pt-1">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-noir/70">
                    MODE D&apos;EXPÉDITION SOUHAITÉ
                  </span>
                  <div className="grid grid-cols-3 gap-2.5">
                    {(
                      [
                        { id: "maritime", label: "Maritime" },
                        { id: "aerien", label: "Aérien express" },
                        { id: "mixte", label: "À conseiller" },
                      ] as const
                    ).map((item) => {
                      const selected = transportMode === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setTransportMode(item.id)}
                          className={`h-11 rounded-xl text-[13.5px] font-medium transition-all duration-200 cursor-pointer ${
                            selected
                              ? "bg-noir text-white shadow-sm"
                              : "bg-ivory-soft border border-noir/15 text-noir hover:border-noir/35"
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Étape 03 : Cahier des charges & Photos de référence */}
              <div className="space-y-5">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                  03 · SPÉCIFICATIONS &amp; VISUELS
                </div>

                <label className="block space-y-1.5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-noir/70">
                    {mode === "sourcing"
                      ? "DESCRIPTION PRÉCISE DU BESOIN"
                      : "INSTRUCTIONS D’EXPÉDITION & COLISAGE"}
                  </span>
                  <textarea
                    rows={5}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={
                      mode === "sourcing"
                        ? "Décrivez votre besoin précisément (matières, capacités, couleurs, marquage logo, quantités...)"
                        : "Nombre de cartons, contenu exact, poids estimé et contact du vendeur chinois..."
                    }
                    className="w-full rounded-2xl border border-noir/15 bg-ivory-soft p-4 text-[14.5px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none"
                  />
                </label>

                <div className="space-y-2.5">
                  <label
                    htmlFor={fileInputId}
                    className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-noir/15 hover:border-terracotta/60 bg-ivory-soft/75 px-4 py-7 text-center cursor-pointer transition-colors"
                  >
                    <span className="w-10 h-10 rounded-xl bg-white border border-noir/10 grid place-items-center text-terracotta">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 16V4M7 9l5-5 5 5" />
                        <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                      </svg>
                    </span>
                    <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-noir/75">
                      {mode === "sourcing"
                        ? "PHOTOS DE RÉFÉRENCE (OPTIONNEL)"
                        : "PHOTOS DU COLIS OU BORDEREAU (OPTIONNEL)"}
                    </span>
                    <span className="text-[12.5px] text-noir/50">
                      Cliquez pour ajouter jusqu’à 4 images (JPG, PNG, WEBP)
                    </span>
                    <input
                      id={fileInputId}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handlePhotoChange}
                      className="sr-only"
                    />
                  </label>

                  {photos.length > 0 && (
                    <div className="flex flex-wrap gap-3 pt-1">
                      {photos.map((photo) => (
                        <div
                          key={photo.id}
                          className="relative w-20 h-20 rounded-xl overflow-hidden border border-noir/15 bg-ivory-soft"
                        >
                          <img
                            src={photo.previewUrl}
                            alt={photo.name}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removePhoto(photo.id)}
                            aria-label={`Supprimer ${photo.name}`}
                            className="absolute top-1 right-1 w-6 h-6 rounded-full bg-noir/85 text-white text-xs grid place-items-center hover:bg-terracotta transition-colors cursor-pointer"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-terracotta/40 bg-terracotta/10 px-4 py-3 text-[13.5px] text-noir"
                >
                  {errorMsg}
                </div>
              )}

              <div className="pt-2 space-y-2.5">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bj-btn bj-btn-accent h-[54px] text-[15.5px] font-semibold tracking-[-0.01em]"
                >
                  {submitting
                    ? "Envoi en cours..."
                    : mode === "sourcing"
                    ? "Payer la caution & lancer le sourcing"
                    : "Valider mon expédition"}
                </button>
                <p className="text-center font-mono text-[11px] uppercase tracking-[0.08em] text-noir/50">
                  {mode === "sourcing"
                    ? "Caution 15 000 F CFA (déduite si achat) · Règlement finalisé sur WhatsApp"
                    : "0 F CFA caution de recherche · Pesée et tarif communiqués avant départ"}
                </p>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Section suivante avec transition douce à l'apparition : suite du parcours */}
      <div
        ref={afterBandRef}
        data-visible={afterBandVisible}
        className="bj-src-reveal pt-4 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-noir">
              Comment avance votre dossier après l&apos;envoi ?
            </h2>
            <p className="bj-body-muted text-[14.5px]">
              Chaque étape est validée par contrat en ligne puis suivie jusqu&apos;à réception.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="bj-btn bj-btn-outline h-10 px-5 text-[13.5px] shrink-0 self-start sm:self-auto"
          >
            Une question avant de lancer ?
          </button>
        </div>

        <div className="bj-no-scrollbar flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-3.5 -mx-5 px-5 pb-1 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:mx-0 md:px-0 md:pb-0">
          {afterSteps.map((step) => (
            <div
              key={`${mode}-${step.num}`}
              className="shrink-0 w-[84%] sm:w-[68%] md:w-auto snap-center rounded-[22px] bg-white border border-noir/10 p-6 space-y-2.5 shadow-[0_12px_28px_-22px_rgba(32,37,34,0.2)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span className="font-mono text-[11.5px] font-semibold text-terracotta">
                ÉTAPE {step.num}
              </span>
              <h3 className="font-display text-[17.5px] font-semibold tracking-[-0.02em] text-noir">
                {step.title}
              </h3>
              <p className="text-[14px] leading-[1.6] text-noir/68">{step.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CustomSourcingSection;
