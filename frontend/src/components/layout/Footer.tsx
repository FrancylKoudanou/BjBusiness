import PushpinTearFooter from "@/components/ui/pushpin-tear-footer";
import type { AppPageId } from "@/types/navigation";

interface FooterProps {
  onNavigatePage: (page: AppPageId, navId?: string) => void;
  onNavigateSection: (sectionId: string, navId?: string) => void;
}

/**
 * Variante monochrome / ivoire du logo BJ Business pour le haut de la feuille terracotta.
 */
function BjTagVariantLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 64 52"
        className="w-9 h-7 drop-shadow-sm"
        fill="none"
        aria-hidden="true"
      >
        <g transform="rotate(-10 32 26)">
          <path
            d="M8 10C8 6.7 10.7 4 14 4H39.5C41.8 4 44 5.1 45.4 6.9L56.5 21.5C58.6 24.2 58.6 27.8 56.5 30.5L45.4 45.1C44 46.9 41.8 48 39.5 48H14C10.7 48 8 45.3 8 42V10Z"
            fill="#FAF8F3"
          />
          <circle cx="48.5" cy="26" r="3.8" fill="#E76A38" />
          <text
            x="14"
            y="31"
            fill="#E76A38"
            fontFamily="Sora, Manrope, system-ui, sans-serif"
            fontSize="20"
            fontWeight="800"
            letterSpacing="-0.04em"
          >
            B
          </text>
          <text
            x="28"
            y="36"
            fill="#E76A38"
            fontFamily="Sora, Manrope, system-ui, sans-serif"
            fontSize="20"
            fontWeight="800"
            letterSpacing="-0.04em"
          >
            J
          </text>
        </g>
      </svg>
      <span className="font-display text-[17px] sm:text-[19px] font-semibold tracking-[-0.03em] text-white">
        BJ Business
      </span>
    </span>
  );
}

/**
 * Logo sans fond utilisé sous la déchirure sur le papier ivoire.
 */
function BjPaperLogo() {
  return (
    <span className="inline-flex items-center gap-[0.26em] select-none">
      <img
        src="/images/logo_sans_fond.png"
        alt="BJ Business"
        className="w-[0.95em] h-[0.95em] shrink-0 object-contain"
      />
      <span className="font-display tracking-[-0.04em] text-noir">BJ Business</span>
    </span>
  );
}

export function Footer({ onNavigatePage, onNavigateSection }: FooterProps) {
  return (
    <PushpinTearFooter
      logo={<BjTagVariantLogo />}
      onLogoClick={() => onNavigatePage("home", "accueil")}
      brand={<BjPaperLogo />}
      name="La qualité à moindre coût · Chine–Afrique"
      sheet="#E76A38"
      paper="#FAF8F3"
      sheetInk="#FFFFFF"
      paperInk="#202522"
      seed={17}
      socials={[]}
      newsletter={null}
      status={{
        label: "Sourcing · Groupages · OEM/ODM · Transit",
        onClick: () => onNavigatePage("sourcing", "sourcing-personnalise"),
      }}
      mark="BJ · 2026"
      timeZone="Africa/Porto-Novo"
      timeLabel="WAT"
      columns={[
        {
          title: "plateforme",
          links: [
            {
              label: "Accueil",
              onClick: () => onNavigatePage("home", "accueil"),
            },
            {
              label: "La Promesse",
              onClick: () => onNavigatePage("promesse", "la-promesse"),
            },
            {
              label: "Sourcing sur mesure",
              onClick: () => onNavigatePage("sourcing", "sourcing-personnalise"),
            },
            {
              label: "Parcours & Hubs",
              onClick: () => onNavigatePage("parcours", "parcours-et-hubs"),
            },
          ],
          cta: {
            label: "devis.",
            onClick: () => onNavigatePage("devis", "devis"),
          },
        },
        {
          title: "découvrir",
          links: [
            {
              label: "Comment ça marche",
              onClick: () => onNavigateSection("comment-ca-marche", "accueil"),
            },
            {
              label: "Nos engagements",
              onClick: () => onNavigateSection("nos-engagements", "accueil"),
            },
            {
              label: "Témoignages",
              onClick: () => onNavigateSection("temoignages", "accueil"),
            },
            {
              label: "FAQ",
              onClick: () => onNavigateSection("faq", "accueil"),
            },
          ],
          cta: {
            label: "contact.",
            onClick: () => onNavigatePage("contact", "contact"),
          },
        },
      ]}
      sideLinks={[
        {
          icon: "doc",
          label: "Demander un devis",
          onClick: () => onNavigatePage("devis", "devis"),
        },
        {
          icon: "globe",
          label: "Marketplace",
          onClick: () => onNavigatePage("marketplace", "marketplace"),
        },
      ]}
      chat={{
        label: "Nous contacter",
        onClick: () => onNavigatePage("contact", "contact"),
      }}
      copyright={`© ${new Date().getFullYear()} BJ BUSINESS`}
      credit="Aérien 15–30 j · Maritime 60–90 j"
      handle={{
        label: "Confidentialité",
        onClick: () => onNavigatePage("confidentialite"),
      }}
    />
  );
}

export default Footer;
