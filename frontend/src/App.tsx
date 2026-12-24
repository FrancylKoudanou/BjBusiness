import { useEffect, useState } from "react";
import { FloatingNavbar } from "@/components/layout/FloatingNavbar";
import { SecondaryPageShell } from "@/components/layout/SecondaryPageShell";
import { Footer } from "@/components/layout/Footer";
import { OrbitHero } from "@/components/sections/OrbitHero";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CategoriesExploreSection } from "@/components/sections/CategoriesExploreSection";
import { CommitmentsSection } from "@/components/sections/CommitmentsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { PromiseSection, type PromisePillarId } from "@/components/sections/PromiseSection";
import { CustomSourcingSection } from "@/components/sections/CustomSourcingSection";
import { SourcingGuidePage } from "@/components/sections/SourcingGuidePage";
import { ContactPage } from "@/components/sections/ContactPage";
import { MarketplaceWipPage } from "@/components/sections/MarketplaceWipPage";
import { TestimonialSubmitPage } from "@/components/sections/TestimonialSubmitPage";
import { PrivacyLegalPage } from "@/components/sections/PrivacyLegalPage";
import { TermsGatePage } from "@/components/sections/TermsGatePage";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import { useAppNavigation } from "@/hooks/useAppNavigation";
import { fetchTestimonials, type TestimonialRecord } from "@/services/api";

const TERMS_SESSION_KEY = "bj_terms_accepted_2026_12";

const PROMISE_FILTERS: Array<{ id: PromisePillarId; label: string }> = [
  { id: "tout", label: "Tout" },
  { id: "trouver", label: "01 · Trouver" },
  { id: "verifier", label: "02 · Vérifier" },
  { id: "approvisionner", label: "03 · Approvisionner" },
];

export function App() {
  const [termsAccepted, setTermsAccepted] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    try {
      return window.sessionStorage.getItem(TERMS_SESSION_KEY) === "1";
    } catch {
      return false;
    }
  });
  const {
    activePage,
    activeNavId,
    navigateToPage,
    navigateBackHome,
    navigateToSection,
    handleNavSelect,
  } = useAppNavigation();
  const [promiseFilter, setPromiseFilter] = useState<PromisePillarId>("tout");
  const [marketplaceCategory, setMarketplaceCategory] = useState<string | null>(null);

  // Témoignages (synchronisés entre la landing page et la page secondaire d'ajout)
  const [testimonials, setTestimonials] = useState<TestimonialRecord[]>([]);
  const [testimonialsLoading, setTestimonialsLoading] = useState(true);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [justPublishedName, setJustPublishedName] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchTestimonials()
      .then((list) => {
        if (active) {
          setTestimonials(list);
          setActiveTestimonialIdx(0);
        }
      })
      .finally(() => {
        if (active) setTestimonialsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleTestimonialPublished = (created: TestimonialRecord) => {
    setTestimonials((prev) => [created, ...prev.filter((item) => item.id !== created.id)]);
    setActiveTestimonialIdx(0);
    setJustPublishedName(created.name);
    navigateToSection("temoignages", "accueil");
  };

  const handleAcceptTerms = () => {
    try {
      window.sessionStorage.setItem(TERMS_SESSION_KEY, "1");
    } catch {
      // ignore storage errors in private mode
    }
    setTermsAccepted(true);
    window.scrollTo(0, 0);
  };

  if (!termsAccepted) {
    return (
      <div className="bj-page min-h-screen">
        <SmoothCursor />
        <TermsGatePage onAccepted={handleAcceptTerms} />
      </div>
    );
  }

  return (
    <div className="bj-page min-h-screen">
      <SmoothCursor />
      {/* Page d'accueil (Landing page) */}
      {activePage === "home" && (
        <>
          <div className="relative bg-ivory">
            <OrbitHero
              onPrimaryClick={() => navigateToPage("devis", "devis")}
              onSecondaryClick={() => navigateToSection("comment-ca-marche", "accueil")}
            />
          </div>

          <main>
            <ProcessTimeline
              onOpenPromise={() => {
                setPromiseFilter("tout");
                navigateToPage("promesse", "la-promesse");
              }}
              onStartQuote={() => navigateToPage("devis", "devis")}
            />

            <CategoriesExploreSection
              onOpenMarketplace={(category) => {
                setMarketplaceCategory(category ?? null);
                navigateToPage("marketplace", "marketplace");
              }}
            />

            <CommitmentsSection />

            <TestimonialsSection
              items={testimonials}
              activeIndex={activeTestimonialIdx}
              onChangeIndex={setActiveTestimonialIdx}
              onLeaveTestimonial={() => {
                setJustPublishedName(null);
                navigateToPage("temoignage");
              }}
              justPublishedName={justPublishedName}
              onDismissPublishedNotice={() => setJustPublishedName(null)}
              loading={testimonialsLoading}
            />

            <FaqSection onOpenContact={() => navigateToPage("contact", "contact")} />
          </main>

          <Footer
            onNavigatePage={navigateToPage}
            onNavigateSection={navigateToSection}
          />
        </>
      )}

      {/* Page secondaire : LA PROMESSE */}
      {activePage === "promesse" && (
        <SecondaryPageShell
          onBackHome={navigateBackHome}
          breadcrumbItems={
            promiseFilter === "tout"
              ? [{ label: "La Promesse" }]
              : [
                  {
                    label: "La Promesse",
                    onClick: () => setPromiseFilter("tout"),
                    hideOnXs: true,
                  },
                  {
                    label:
                      PROMISE_FILTERS.find((f) => f.id === promiseFilter)?.label ?? "La Promesse",
                  },
                ]
          }
        >
          <PromiseSection
            activeFilter={promiseFilter}
            onSelectFilter={(id) => setPromiseFilter(id)}
            onRequestQuote={() => navigateToPage("devis", "devis")}
            onExploreCorridor={() => navigateToPage("parcours", "parcours-et-hubs")}
          />
        </SecondaryPageShell>
      )}

      {/* Page secondaire : LE SOURCING PERSONNALISÉ (version vidéo) */}
      {activePage === "sourcing" && (
        <SecondaryPageShell
          onBackHome={navigateBackHome}
          breadcrumbItems={[{ label: "Sourcing personnalisé" }]}
        >
          <CustomSourcingSection
            onOpenContact={() => navigateToPage("contact", "contact")}
          />
        </SecondaryPageShell>
      )}

      {/* Page secondaire : PARCOURS & HUBS (anciennement Corridor Chine–Afrique) */}
      {activePage === "parcours" && (
        <SecondaryPageShell
          onBackHome={navigateBackHome}
          breadcrumbItems={[{ label: "Parcours & Hubs" }]}
        >
          <SourcingGuidePage
            onRequestQuote={() => navigateToPage("devis", "devis")}
            onOpenContact={() => navigateToPage("contact", "contact")}
          />
        </SecondaryPageShell>
      )}

      {/* Page secondaire : DEMANDE DE DEVIS */}
      {activePage === "devis" && (
        <SecondaryPageShell
          onBackHome={navigateBackHome}
          breadcrumbItems={[{ label: "Demande de devis" }]}
        >
          <QuoteSection />
        </SecondaryPageShell>
      )}

      {/* Page secondaire : NOUS CONTACTER */}
      {activePage === "contact" && (
        <SecondaryPageShell
          onBackHome={navigateBackHome}
          breadcrumbItems={[{ label: "Nous contacter" }]}
        >
          <ContactPage
            onRequestQuote={() => navigateToPage("devis", "devis")}
            onBackHome={navigateBackHome}
          />
        </SecondaryPageShell>
      )}

      {/* Page secondaire : Marketplace (en cours de construction / maintenance) */}
      {activePage === "marketplace" && (
        <SecondaryPageShell
          onBackHome={navigateBackHome}
          breadcrumbItems={
            marketplaceCategory
              ? [
                  { label: "Marketplace", hideOnXs: true },
                  { label: marketplaceCategory },
                ]
              : [{ label: "Marketplace" }]
          }
        >
          <MarketplaceWipPage
            selectedCategory={marketplaceCategory}
            onBackHome={navigateBackHome}
            onRequestQuote={() => navigateToPage("devis", "devis")}
          />
        </SecondaryPageShell>
      )}

      {/* Page secondaire : Ajouter un témoignage */}
      {activePage === "temoignage" && (
        <SecondaryPageShell
          onBackHome={navigateBackHome}
          breadcrumbItems={[{ label: "Ajouter un témoignage" }]}
        >
          <TestimonialSubmitPage onPublished={handleTestimonialPublished} />
        </SecondaryPageShell>
      )}

      {/* Page secondaire : Politique de confidentialité & Mentions légales */}
      {activePage === "confidentialite" && (
        <SecondaryPageShell
          onBackHome={navigateBackHome}
          breadcrumbItems={[{ label: "Confidentialité" }]}
        >
          <PrivacyLegalPage
            onOpenContact={() => navigateToPage("contact", "contact")}
            onRequestQuote={() => navigateToPage("devis", "devis")}
          />
        </SecondaryPageShell>
      )}

      {/* Navbar flottante persistante centrée en bas */}
      <FloatingNavbar
        activeNavId={activeNavId}
        onSelectItem={(item) => {
          if (item.page === "promesse") {
            setPromiseFilter("tout");
          }
          handleNavSelect(item);
        }}
        onOpenContact={() => navigateToPage("contact", "contact")}
      />
    </div>
  );
}

export default App;
