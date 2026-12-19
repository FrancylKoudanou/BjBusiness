import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { AppPageId, NavItemConfig } from "@/types/navigation";

function detectBrowserReload(): boolean {
  if (typeof window === "undefined" || typeof performance === "undefined") {
    return false;
  }
  const navEntries = performance.getEntriesByType?.("navigation") as
    | PerformanceNavigationTiming[]
    | undefined;
  if (navEntries && navEntries.length > 0) {
    return navEntries[0].type === "reload";
  }
  const legacyNav = (performance as unknown as { navigation?: { type?: number } }).navigation;
  return legacyNav?.type === 1;
}

const WAS_BROWSER_RELOAD = detectBrowserReload();

if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

function resolvePathToPage(): AppPageId {
  if (typeof window === "undefined") return "home";
  const path = window.location.pathname.replace(/\/+$/, "");
  if (path === "/la-promesse") return "promesse";
  if (path === "/sourcing-personnalise") return "sourcing";
  if (path === "/parcours-et-hubs" || path === "/corridor") return "parcours";
  if (path === "/devis") return "devis";
  if (path === "/contact") return "contact";
  if (path === "/marketplace") return "marketplace";
  if (path === "/temoignage" || path === "/laisser-un-temoignage") return "temoignage";
  if (path === "/confidentialite" || path === "/mentions-legales") return "confidentialite";
  return "home";
}

function resolveInitialPage(): AppPageId {
  if (WAS_BROWSER_RELOAD) return "home";
  return resolvePathToPage();
}

function pathForPage(page: AppPageId): string {
  if (page === "promesse") return "/la-promesse";
  if (page === "sourcing") return "/sourcing-personnalise";
  if (page === "parcours") return "/parcours-et-hubs";
  if (page === "devis") return "/devis";
  if (page === "contact") return "/contact";
  if (page === "marketplace") return "/marketplace";
  if (page === "temoignage") return "/temoignage";
  if (page === "confidentialite") return "/confidentialite";
  return "/";
}

function navIdForPage(page: AppPageId): string {
  if (page === "home") return "accueil";
  if (page === "promesse") return "la-promesse";
  if (page === "sourcing") return "sourcing-personnalise";
  if (page === "parcours") return "parcours-et-hubs";
  if (page === "devis") return "devis";
  if (page === "contact") return "contact";
  if (page === "marketplace") return "marketplace";
  return "";
}

function jumpScrollInstant(top: number) {
  const html = document.documentElement;
  const previous = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, Math.max(0, top));
  requestAnimationFrame(() => {
    html.style.scrollBehavior = previous;
  });
}

export function useAppNavigation() {
  const [activePage, setActivePage] = useState<AppPageId>(resolveInitialPage);
  const [activeNavId, setActiveNavId] = useState<string>(() =>
    navIdForPage(resolveInitialPage())
  );

  // Mémorise la position exacte sur la page d'accueil avant d'ouvrir une page secondaire
  const savedHomeScrollYRef = useRef<number>(0);
  const pendingScrollRestoreRef = useRef<number | null>(null);
  const pendingSectionIdRef = useRef<string | null>(null);
  const activePageRef = useRef<AppPageId>(activePage);

  useEffect(() => {
    activePageRef.current = activePage;
  }, [activePage]);

  // Toute actualisation du navigateur (F5 / rechargement) ramène directement en haut de la Hero section
  useLayoutEffect(() => {
    if (!WAS_BROWSER_RELOAD) return;
    if (window.location.pathname !== "/" || window.location.hash) {
      window.history.replaceState({ page: "home" }, "", "/");
    }
    pendingScrollRestoreRef.current = null;
    pendingSectionIdRef.current = null;
    savedHomeScrollYRef.current = 0;
    jumpScrollInstant(0);
    requestAnimationFrame(() => jumpScrollInstant(0));
  }, []);

  // Restaure la position sur la landing page juste après que React ait remonté le DOM de "home"
  useLayoutEffect(() => {
    if (activePage !== "home") return;

    if (pendingSectionIdRef.current) {
      const targetId = pendingSectionIdRef.current;
      pendingSectionIdRef.current = null;
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      return;
    }

    if (pendingScrollRestoreRef.current !== null) {
      const targetY = pendingScrollRestoreRef.current;
      pendingScrollRestoreRef.current = null;
      jumpScrollInstant(targetY);
    }
  }, [activePage]);

  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      const next = resolvePathToPage();
      const stateScroll =
        typeof event.state?.restoreScrollY === "number"
          ? event.state.restoreScrollY
          : savedHomeScrollYRef.current;

      if (next === "home") {
        pendingScrollRestoreRef.current = stateScroll;
      } else {
        jumpScrollInstant(0);
      }

      setActivePage(next);
      setActiveNavId(navIdForPage(next));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigateToPage = useCallback((page: AppPageId, navId?: string) => {
    const current = activePageRef.current;

    if (current === "home" && page !== "home") {
      savedHomeScrollYRef.current = window.scrollY;
      window.history.replaceState(
        { page: "home", restoreScrollY: savedHomeScrollYRef.current },
        "",
        window.location.pathname + window.location.hash
      );
    }

    const targetUrl = pathForPage(page);
    if (window.location.pathname !== targetUrl || window.location.hash) {
      window.history.pushState({ page }, "", targetUrl);
    }

    pendingScrollRestoreRef.current = null;
    pendingSectionIdRef.current = null;
    setActivePage(page);
    setActiveNavId(navId ?? navIdForPage(page));

    if (page === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      jumpScrollInstant(0);
    }
  }, []);

  /**
   * Retour vers la page d'accueil au niveau exact où l'utilisateur se trouvait avant de quitter la landing page.
   */
  const navigateBackHome = useCallback(() => {
    const savedY = savedHomeScrollYRef.current;
    if (window.location.pathname !== "/" || window.location.hash) {
      window.history.pushState({ page: "home", restoreScrollY: savedY }, "", "/");
    }
    pendingSectionIdRef.current = null;
    pendingScrollRestoreRef.current = savedY;
    setActivePage("home");
    setActiveNavId("accueil");
  }, []);

  const navigateToSection = useCallback((sectionId: string, navId?: string) => {
    setActiveNavId(navId ?? "accueil");
    if (activePageRef.current !== "home" || window.location.pathname !== "/") {
      window.history.pushState({ page: "home", sectionId }, "", `/#${sectionId}`);
      pendingScrollRestoreRef.current = null;
      pendingSectionIdRef.current = sectionId;
      setActivePage("home");
    } else {
      window.history.replaceState({ page: "home", sectionId }, "", `/#${sectionId}`);
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, []);

  const handleNavSelect = useCallback(
    (item: NavItemConfig) => {
      if (item.type === "page") {
        navigateToPage(item.page, item.id);
      } else if (item.sectionId) {
        navigateToSection(item.sectionId, item.id);
      }
    },
    [navigateToPage, navigateToSection]
  );

  return {
    activePage,
    activeNavId,
    navigateToPage,
    navigateBackHome,
    navigateToSection,
    handleNavSelect,
  };
}
