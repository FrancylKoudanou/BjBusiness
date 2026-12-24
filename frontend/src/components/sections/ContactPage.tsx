import { useState, type FormEvent } from "react";
import { submitContact } from "@/services/api";
import { cn } from "@/lib/utils";

const INTEREST_OPTIONS = [
  "Sourcing sur mesure",
  "Groupages & Catalogue",
  "Création de marque (OEM/ODM)",
  "Transit & Expédition seule",
  "Autre",
] as const;

const BUDGET_OPTIONS = [
  "< 100K",
  "100K – 250K",
  "250K – 500K",
  "500K – 2M",
  "+2M",
] as const;

function PillWithCaret({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={onClick}
        aria-pressed={selected}
        className={cn(
          "inline-flex items-center justify-center rounded-full px-4 py-2 text-[13.5px] font-medium transition-all duration-200 cursor-pointer border",
          selected
            ? "bg-noir text-white border-noir shadow-sm"
            : "bg-white/60 text-noir/75 border-noir/20 hover:border-noir/45 hover:text-noir"
        )}
      >
        {label}
      </button>
      <span
        aria-hidden="true"
        className={cn(
          "mt-1 text-noir transition-opacity duration-200",
          selected ? "opacity-100" : "opacity-0"
        )}
      >
        <svg
          viewBox="0 0 12 8"
          className="w-2.5 h-2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M1.5 6.5 6 2l4.5 4.5" />
        </svg>
      </span>
    </div>
  );
}

interface ContactPageProps {
  onRequestQuote: () => void;
  onBackHome: () => void;
}

export function ContactPage({ onRequestQuote, onBackHome }: ContactPageProps) {
  const [interest, setInterest] = useState<string | null>(null);
  const [budget, setBudget] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [summary, setSummary] = useState("");

  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);
    setSending(true);

    const subjectParts = [
      interest || "Demande de contact",
      budget ? `Budget ${budget} F.CFA` : null,
    ].filter(Boolean);

    try {
      await submitContact({
        name: name.trim(),
        email: email.trim(),
        whatsapp: whatsapp.trim(),
        subject: subjectParts.join(" · "),
        message:
          summary.trim() ||
          `Demande de contact${interest ? ` concernant : ${interest}` : ""}${
            budget ? ` (Budget estimé : ${budget} F.CFA)` : ""
          }.`,
      });
      setSentSuccess(true);
      setName("");
      setEmail("");
      setWhatsapp("");
      setSummary("");
      setInterest(null);
      setBudget(null);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Impossible d’envoyer votre message pour le moment."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section aria-labelledby="contact-page-heading" className="py-4 sm:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-y-10 lg:gap-x-16 lg:gap-y-8 items-start">
        {/* 1. Bonjour + phrase d'accroche (1er sur mobile, tablette et colonne gauche haut desktop) */}
        <div className="order-1 lg:col-span-5 lg:col-start-1 lg:row-start-1 space-y-4">
          <h1
            id="contact-page-heading"
            className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.04] text-noir"
          >
            Bonjour,
          </h1>
          <p className="text-[16.5px] sm:text-[18px] leading-[1.6] text-noir/68 max-w-[400px]">
            Nous serons ravis d&apos;écouter vos idées, vos besoins d&apos;approvisionnement, ou
            simplement d&apos;échanger autour d&apos;un projet.
          </p>
        </div>

        {/* 3. Boutons canaux & coordonnées (après le formulaire sur mobile/tablette, colonne gauche bas sur desktop) */}
        <div className="order-3 lg:col-span-5 lg:col-start-1 lg:row-start-2 space-y-8 pt-2 lg:pt-0">
          {/* Boutons rapides canaux */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="mailto:contactbjbusiness229@gmail.com"
              aria-label="Envoyer un e-mail"
              className="w-11 h-11 rounded-xl border border-noir/15 bg-white/70 hover:bg-noir hover:text-white hover:border-noir text-noir grid place-items-center transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </a>
            <a
              href="https://wa.me/2290151387789"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contacter sur WhatsApp"
              className="w-11 h-11 rounded-xl border border-noir/15 bg-white/70 hover:bg-noir hover:text-white hover:border-noir text-noir grid place-items-center transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
              </svg>
            </a>
            <button
              type="button"
              onClick={onRequestQuote}
              aria-label="Accéder au formulaire de devis"
              className="w-11 h-11 rounded-xl border border-noir/15 bg-white/70 hover:bg-noir hover:text-white hover:border-noir text-noir grid place-items-center transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8Z" />
                <path d="M14 3.5V8h4.5M9 12.5h6M9 16h4" />
              </svg>
            </button>
          </div>

          {/* Coordonnées empilées officielles BJ BUSINESS */}
          <div className="space-y-4">
            <a
              href="mailto:contactbjbusiness229@gmail.com"
              className="flex items-center gap-4 group text-noir/80 hover:text-noir transition-colors"
            >
              <span className="w-11 h-11 rounded-xl border border-noir/15 bg-white/70 group-hover:border-terracotta group-hover:text-terracotta grid place-items-center shrink-0 transition-colors">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </span>
              <span className="text-[15px] font-medium break-all">
                contactbjbusiness229@gmail.com
              </span>
            </a>

            <a
              href="https://wa.me/2290151387789"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group text-noir/80 hover:text-noir transition-colors"
            >
              <span className="w-11 h-11 rounded-xl border border-noir/15 bg-white/70 group-hover:border-terracotta group-hover:text-terracotta grid place-items-center shrink-0 transition-colors">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9Z" />
                </svg>
              </span>
              <span className="text-[14.5px] font-medium font-mono">
                +229 01 51 38 77 89 · +229 01 64 88 46 87
              </span>
            </a>

            <div className="flex items-center gap-4 text-noir/80">
              <span className="w-11 h-11 rounded-xl border border-noir/15 bg-white/70 grid place-items-center shrink-0">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" />
                  <circle cx="12" cy="11" r="2.2" />
                </svg>
              </span>
              <span className="text-[14.5px] font-medium">
                Togba, Ouega-Tokpa, Abomey-Calavi · Bénin ↔ Chine
              </span>
            </div>
          </div>
        </div>

        {/* 2. Formulaire minimaliste (2e sur mobile/tablette juste après Bonjour, colonne droite sur desktop) */}
        <div className="order-2 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2">
          {sentSuccess ? (
            <div className="rounded-3xl bg-white border border-noir/12 p-8 sm:p-10 shadow-card space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-terracotta/12 text-terracotta px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em]">
                MESSAGE TRANSMIS
              </div>
              <h2 className="bj-display-lg">Merci, votre message est bien enregistré.</h2>
              <p className="bj-body-muted">
                Un conseiller BJ Business analysera votre besoin et vous répondra rapidement par
                e-mail ou WhatsApp sous 24 à 48h ouvrées.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSentSuccess(false)}
                  className="bj-btn bj-btn-dark"
                >
                  Envoyer un autre message
                </button>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="bj-btn bj-btn-outline"
                >
                  Revenir sur la page
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-9">
              {/* Bloc 1 : Intérêt */}
              <div className="space-y-4">
                <h2 className="font-display text-[17px] sm:text-[18px] font-semibold tracking-[-0.015em] text-noir">
                  Vous êtes intéressé par ...
                </h2>
                <div className="flex flex-wrap items-start gap-2.5">
                  {INTEREST_OPTIONS.map((item) => (
                    <PillWithCaret
                      key={item}
                      label={item}
                      selected={interest === item}
                      onClick={() => setInterest((prev) => (prev === item ? null : item))}
                    />
                  ))}
                </div>
              </div>

              {/* Bloc 2 : Champs soulignés "À propos de vous ..." */}
              <div className="space-y-6">
                <h2 className="font-display text-[17px] sm:text-[18px] font-semibold tracking-[-0.015em] text-noir">
                  À propos de vous ...
                </h2>

                <div className="space-y-5">
                  <label className="block">
                    <span className="block text-[13px] font-medium text-noir/65">Votre nom *</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex. Kossi D. / Société..."
                      className="w-full border-b border-noir/25 bg-transparent py-2.5 text-[15.5px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none transition-colors"
                    />
                  </label>

                  <label className="block">
                    <span className="block text-[13px] font-medium text-noir/65">
                      Votre e-mail *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vous@entreprise.com"
                      className="w-full border-b border-noir/25 bg-transparent py-2.5 text-[15.5px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none transition-colors"
                    />
                  </label>

                  <label className="block">
                    <span className="block text-[13px] font-medium text-noir/65">
                      WhatsApp (optionnel)
                    </span>
                    <input
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+228 / +229 / +225..."
                      className="w-full border-b border-noir/25 bg-transparent py-2.5 text-[15.5px] font-mono text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none transition-colors"
                    />
                  </label>

                  <label className="block">
                    <span className="block text-[13px] font-medium text-noir/65">
                      Un résumé de votre projet *
                    </span>
                    <textarea
                      rows={2}
                      required
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder="Produit recherché, quantités, pays de livraison ou colis à expédier..."
                      className="w-full resize-y border-b border-noir/25 bg-transparent py-2.5 text-[15.5px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none transition-colors"
                    />
                  </label>
                </div>
              </div>

              {/* Bloc 3 : Budget estimé (F.CFA) */}
              <div className="space-y-4">
                <h2 className="font-display text-[17px] sm:text-[18px] font-semibold tracking-[-0.015em] text-noir">
                  Votre budget (F.CFA) ...
                </h2>
                <div className="flex flex-wrap items-start gap-2.5">
                  {BUDGET_OPTIONS.map((item) => (
                    <PillWithCaret
                      key={item}
                      label={item}
                      selected={budget === item}
                      onClick={() => setBudget((prev) => (prev === item ? null : item))}
                    />
                  ))}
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

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={sending}
                  className="bj-btn bj-btn-accent px-8"
                >
                  {sending ? "Envoi en cours..." : "Envoyer le message"}
                  <svg
                    viewBox="0 0 16 16"
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default ContactPage;
