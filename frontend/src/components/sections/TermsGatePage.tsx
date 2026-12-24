import { useState, type CSSProperties } from "react";
import { BjLogo } from "@/components/ui/BjLogo";
import { CheckboxGroup } from "@/components/ui/checkbox-group";
import { HandLoader } from "@/components/ui/hand-loader";
import {
  BJ_ENTITY_INFO,
  COMMISSION_TIERS,
  ESSENTIAL_SEVEN_POINTS,
  TERMS_ARTICLES,
} from "@/data/bjBusinessPolicy";

const GATE_ANIM_CSS = `
@keyframes bj-gate-enter {
  0% {
    opacity: 0;
    transform: translateY(16px);
    filter: blur(4px);
  }
  100% {
    opacity: 1;
    transform: none;
    filter: none;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .bj-gate-rise {
    animation: bj-gate-enter 560ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
}
`;

interface TermsGatePageProps {
  onAccepted: () => void;
}

/**
 * Page d'accueil préalable présentant les Conditions d'utilisation et de service de BJ BUSINESS.
 * L'utilisateur lit les fondements de la plateforme, coche son acceptation puis accède au site après le loader.
 */
export function TermsGatePage({ onAccepted }: TermsGatePageProps) {
  const [checkedValues, setCheckedValues] = useState<string[]>([]);
  const [showLoader, setShowLoader] = useState(false);

  const handleAcceptChange = (nextValues: string[]) => {
    setCheckedValues(nextValues);
    if (nextValues.includes("accept-terms")) {
      window.setTimeout(() => {
        setShowLoader(true);
        window.setTimeout(() => {
          onAccepted();
        }, 1650);
      }, 320);
    }
  };

  if (showLoader) {
    return (
      <div className="min-h-screen bg-ivory text-noir flex flex-col items-center justify-center px-6 py-12">
        <div className="bj-gate-rise flex flex-col items-center text-center gap-8 max-w-md">
          <BjLogo size={48} showWordmark />
          <HandLoader label="Ouverture de votre espace BJ BUSINESS..." />
          <p className="text-[14px] text-noir/60 leading-relaxed">
            Merci d’avoir pris connaissance de nos conditions. Redirection vers la plateforme en cours.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory text-noir py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <style>{GATE_ANIM_CSS}</style>

      <div className="mx-auto max-w-[920px] space-y-8 sm:space-y-10">
        {/* En-tête de marque & rappel de lecture obligatoire */}
        <header className="bj-gate-rise text-center space-y-5">
          <div className="flex justify-center">
            <BjLogo size={48} showWordmark />
          </div>

          <div className="space-y-3">
            <span className="bj-mono-tag">
              <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
              {BJ_ENTITY_INFO.version} · {BJ_ENTITY_INFO.siteUrl}
            </span>

            <h1 className="bj-display-xl">
              Conditions d&apos;utilisation{" "}
              <span className="text-terracotta font-normal">et de service.</span>
            </h1>
          </div>

          {/* Encadré d'invitation à bien lire */}
          <div className="mx-auto max-w-[780px] rounded-[22px] border border-terracotta/25 bg-white p-5 sm:p-6 shadow-card text-left sm:text-center space-y-2">
            <p className="font-display text-[16px] sm:text-[17px] font-semibold text-noir">
              Prenez quelques instants pour lire attentivement ces conditions avant d&apos;accéder à BJ BUSINESS.
            </p>
            <p className="text-[14px] sm:text-[15px] leading-[1.6] text-noir/72">
              Ces conditions constituent les fondements de notre fonctionnement : elles protègent
              vos commandes, détaillent nos barèmes transparents, la caution de sourcing et nos
              engagements logistiques entre la Chine et l&apos;Afrique.
            </p>
          </div>
        </header>

        {/* L'essentiel en 7 points (Page 2 du PDF) */}
        <section
          aria-labelledby="gate-essential-heading"
          style={{ animationDelay: "90ms" } as CSSProperties}
          className="bj-gate-rise bj-card border border-noir/10 overflow-hidden"
        >
          <div className="px-6 py-5 border-b border-noir/10 bg-ivory-soft flex flex-wrap items-center justify-between gap-3">
            <h2
              id="gate-essential-heading"
              className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-terracotta"
            >
              L&apos;essentiel en 7 points
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-noir/55">
              {BJ_ENTITY_INFO.tagline}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-noir text-ivory font-mono text-[11px] uppercase tracking-[0.12em]">
                  <th className="py-3.5 px-6 w-[180px]">Sujet</th>
                  <th className="py-3.5 px-6">Ce qu&apos;il faut retenir</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-noir/10 text-[14px]">
                {ESSENTIAL_SEVEN_POINTS.map((row) => (
                  <tr key={row.subject} className="hover:bg-ivory-soft/70 transition-colors">
                    <td className="py-3.5 px-6 font-semibold text-noir align-top">
                      {row.subject}
                    </td>
                    <td className="py-3.5 px-6 text-noir/80 leading-[1.6]">{row.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Barème dégressif des commissions */}
        <section
          aria-labelledby="gate-commission-heading"
          style={{ animationDelay: "150ms" } as CSSProperties}
          className="bj-gate-rise bj-card border border-noir/10 overflow-hidden"
        >
          <div className="px-6 py-5 border-b border-noir/10 bg-ivory-soft">
            <h2
              id="gate-commission-heading"
              className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-noir"
            >
              Barème des commissions de sourcing (hors transport et douane)
            </h2>
          </div>

          <div className="divide-y divide-noir/10">
            {COMMISSION_TIERS.map((tier) => (
              <div
                key={tier.range}
                className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6"
              >
                <div className="space-y-0.5">
                  <div className="font-medium text-[14.5px] text-noir">{tier.range}</div>
                  <div className="text-[12.5px] text-noir/60">{tier.scope}</div>
                </div>
                <div className="font-mono text-[14px] font-semibold text-terracotta shrink-0">
                  {tier.commission}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Intégralité des 20 articles */}
        <section
          aria-labelledby="gate-articles-heading"
          style={{ animationDelay: "210ms" } as CSSProperties}
          className="bj-gate-rise bj-card border border-noir/10 p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-noir/10">
            <h2
              id="gate-articles-heading"
              className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-noir"
            >
              Conditions générales et articles complets (01 à 20)
            </h2>
            <span className="font-mono text-[11px] text-noir/55">
              IFU {BJ_ENTITY_INFO.ifu} · Bénin
            </span>
          </div>

          <div className="space-y-6">
            {TERMS_ARTICLES.map((article) => (
              <article
                key={article.code}
                className="space-y-2.5 pb-5 border-b border-noir/8 last:border-b-0 last:pb-0"
              >
                <h3 className="font-display text-[17px] font-semibold tracking-[-0.015em] text-noir flex items-baseline gap-2.5">
                  <span className="font-mono text-[13px] font-semibold text-terracotta">
                    {article.code}
                  </span>
                  <span>{article.title}</span>
                </h3>

                {article.paragraphs.map((p, i) => (
                  <p key={i} className="text-[14px] sm:text-[14.5px] leading-[1.68] text-noir/75">
                    {p}
                  </p>
                ))}

                {article.bullets && article.bullets.length > 0 && (
                  <ul className="space-y-1.5 pl-4 text-[13.5px] sm:text-[14px] leading-[1.6] text-noir/75">
                    {article.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-terracotta shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Zone d'acceptation tout en bas après lecture */}
        <footer
          style={{ animationDelay: "260ms" } as CSSProperties}
          className="bj-gate-rise rounded-[26px] border border-noir/15 bg-white p-6 sm:p-8 shadow-card space-y-5"
        >
          <div className="space-y-1">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
              VALIDATION FINALE
            </div>
            <h2 className="font-display text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-noir">
              Cochez la case ci-dessous pour accéder à la plateforme BJ BUSINESS
            </h2>
          </div>

          <CheckboxGroup
            value={checkedValues}
            onChange={handleAcceptChange}
            options={[
              {
                value: "accept-terms",
                label:
                  "J’ai lu, compris et j’accepte les Conditions d’utilisation et de service de BJ BUSINESS.",
                description:
                  "En cochant cette case, vous confirmez avoir pris connaissance de nos conditions (devis, caution de 15 000 FCFA sur recherche sur mesure, délais indicatifs, clause douanière et politique de confidentialité) et êtes redirigé vers le site.",
              },
            ]}
          />

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-[12px] font-mono text-noir/55">
            <span>{BJ_ENTITY_INFO.brand} · {BJ_ENTITY_INFO.email}</span>
            <span>{BJ_ENTITY_INFO.phones.join(" / ")}</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default TermsGatePage;
