import { useEffect, useRef, useState, type FormEvent } from "react";
import { Select, type TSelectData } from "@/components/ui/select";
import { submitTestimonial, type TestimonialRecord } from "@/services/api";

const COUNTRY_SELECT_OPTIONS: TSelectData[] = [
  { id: "tg", value: "Togo", label: "Togo", icon: "TG" },
  { id: "ci", value: "Côte d’Ivoire", label: "Côte d’Ivoire", icon: "CI" },
  { id: "sn", value: "Sénégal", label: "Sénégal", icon: "SN" },
  { id: "bj", value: "Bénin", label: "Bénin", icon: "BJ" },
  { id: "cm", value: "Cameroun", label: "Cameroun", icon: "CM" },
  { id: "ml", value: "Mali", label: "Mali", icon: "ML" },
  { id: "bf", value: "Burkina Faso", label: "Burkina Faso", icon: "BF" },
  { id: "gn", value: "Guinée", label: "Guinée", icon: "GN" },
  { id: "ne", value: "Niger", label: "Niger", icon: "NE" },
  { id: "cg", value: "Congo", label: "Congo", icon: "CG" },
  { id: "ga", value: "Gabon", label: "Gabon", icon: "GA" },
  { id: "other", value: "Autre pays", label: "Autre pays", icon: "AF" },
];

interface TestimonialSubmitPageProps {
  onPublished: (created: TestimonialRecord) => void;
}

export function TestimonialSubmitPage({
  onPublished,
}: TestimonialSubmitPageProps) {
  const [name, setName] = useState("");
  const [countryChoice, setCountryChoice] = useState("Togo");
  const [customCountry, setCustomCountry] = useState("");
  const [role, setRole] = useState("");
  const [feedback, setFeedback] = useState("");

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const confirmDialogRef = useRef<HTMLDialogElement>(null);

  const resolvedCountry =
    countryChoice === "Autre pays" ? customCountry.trim() : countryChoice;

  useEffect(() => {
    const dialog = confirmDialogRef.current;
    if (!dialog) return;

    if (confirmOpen && !dialog.open) {
      dialog.showModal();
    } else if (!confirmOpen && dialog.open) {
      dialog.close();
    }
  }, [confirmOpen]);

  const handleOpenConfirm = (event: FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg("Merci d’indiquer votre prénom ou le nom de votre entreprise.");
      return;
    }
    if (resolvedCountry.length < 2) {
      setErrorMsg("Merci de préciser votre pays.");
      return;
    }
    if (feedback.trim().length < 10) {
      setErrorMsg("Merci de rédiger un retour d’expérience d’au moins 10 caractères.");
      return;
    }

    setConfirmOpen(true);
  };

  const handleConfirmPublish = async () => {
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const result = await submitTestimonial({
        name: name.trim(),
        country: resolvedCountry,
        role: role.trim() || undefined,
        feedback: feedback.trim(),
      });
      setConfirmOpen(false);
      onPublished(result.data);
    } catch (err) {
      setConfirmOpen(false);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Impossible de publier le témoignage pour le moment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section aria-labelledby="testimonial-form-heading" className="space-y-12">
      {/* En-tête directement avec le grand titre */}
      <div className="max-w-[820px] mx-auto text-center space-y-4">
        <h1 id="testimonial-form-heading" className="bj-display-xl">
          Partagez votre expérience avec BJ Business.
        </h1>
        <p className="bj-body-muted max-w-[660px] mx-auto text-[16px] sm:text-[17.5px]">
          Vous avez déjà utilisé nos services de sourcing ou d’expédition ? Renseignez les
          informations ci-dessous : votre avis sera affiché directement sur la page d’accueil.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Formulaire à gauche */}
        <div className="lg:col-span-7 bj-card p-6 sm:p-9 border border-noir/10">
          <form onSubmit={handleOpenConfirm} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-noir">
                  Prénom ou nom de l&apos;entreprise *
                </span>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex. Aminata K. ou Sahel Négoce"
                  className="w-full h-11 rounded-xl border border-noir/15 bg-ivory-soft px-3.5 text-[14.5px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none"
                />
              </label>

              <div className="space-y-1.5">
                <span className="block text-[13px] font-medium text-noir">Pays *</span>
                <Select
                  data={COUNTRY_SELECT_OPTIONS}
                  value={countryChoice}
                  onChange={setCountryChoice}
                  title="Pays d'expédition"
                  ariaLabel="Pays"
                  align="right"
                />
              </div>
            </div>

            {countryChoice === "Autre pays" && (
              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-noir">Précisez votre pays *</span>
                <input
                  type="text"
                  required
                  maxLength={60}
                  value={customCountry}
                  onChange={(e) => setCustomCountry(e.target.value)}
                  placeholder="Ex. République Démocratique du Congo"
                  className="w-full h-11 rounded-xl border border-noir/15 bg-ivory-soft px-3.5 text-[14.5px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none"
                />
              </label>
            )}

            <label className="block space-y-1.5">
              <span className="text-[13px] font-medium text-noir">
                Activité ou fonction (optionnel)
              </span>
              <input
                type="text"
                maxLength={80}
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Ex. Importateur matériel solaire, Boutique textile..."
                className="w-full h-11 rounded-xl border border-noir/15 bg-ivory-soft px-3.5 text-[14.5px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-noir">
                  Votre retour d&apos;expérience *
                </span>
                <span className="font-mono text-[11px] text-noir/45">
                  {feedback.length} / 500
                </span>
              </div>
              <textarea
                rows={4}
                required
                minLength={10}
                maxLength={500}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Décrivez comment s’est déroulé votre sourcing, votre commande ou votre expédition avec BJ Business..."
                className="w-full rounded-xl border border-noir/15 bg-ivory-soft p-3.5 text-[14.5px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none"
              />
            </label>

            {/* Rappel clair sur le caractère définitif de la publication */}
            <div className="rounded-xl border border-noir/12 bg-ivory-soft px-4 py-3 text-[13px] leading-[1.55] text-noir/70">
              Vérifiez bien votre texte avant de publier : une fois validé, votre témoignage est
              mis en ligne directement et ne pourra plus être modifié ou supprimé par vos soins.
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-terracotta/40 bg-terracotta/10 px-4 py-3 text-[13.5px] text-noir"
              >
                {errorMsg}
              </div>
            )}

            <button type="submit" className="w-full bj-btn bj-btn-accent">
              Publier mon témoignage
            </button>
          </form>
        </div>

        {/* Aperçu en direct à droite */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl border border-noir/12 bg-white p-7 sm:p-8 shadow-card space-y-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-noir/12 bg-ivory-soft px-3 py-1 font-mono text-xs text-noir/80">
                <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                {resolvedCountry || "Votre pays"}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-noir/45">
                Aperçu en direct
              </span>
            </div>

            <blockquote className="font-display text-xl sm:text-2xl leading-[1.35] text-noir min-h-[120px]">
              “
              {feedback.trim() ||
                "Votre retour d’expérience s’affichera exactement dans ce style éditorial sur la page d’accueil."}
              ”
            </blockquote>

            <div className="flex items-center gap-3 pt-2 border-t border-noir/10">
              <span className="h-px w-7 bg-noir" />
              <div>
                <p className="font-display text-sm font-semibold text-noir">
                  {name.trim() || "Prénom ou entreprise"}
                </p>
                <p className="text-xs text-noir/60">
                  {role.trim()
                    ? `${role.trim()} · ${resolvedCountry || "Pays"}`
                    : resolvedCountry || "Pays"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fenêtre de confirmation avant publication définitive */}
      <dialog
        ref={confirmDialogRef}
        onCancel={(e) => {
          e.preventDefault();
          if (!submitting) setConfirmOpen(false);
        }}
        onClick={(e) => {
          if (e.target === confirmDialogRef.current && !submitting) {
            setConfirmOpen(false);
          }
        }}
        aria-labelledby="confirm-testimonial-title"
        className="m-auto w-[min(520px,calc(100vw-24px))] rounded-[26px] border border-noir/15 bg-ivory p-0 text-noir shadow-2xl backdrop:bg-noir/60 backdrop:backdrop-blur-sm"
      >
        <div className="p-6 sm:p-8 space-y-5">
          <div className="space-y-2">
            <h2 id="confirm-testimonial-title" className="bj-heading-md">
              Êtes-vous sûr de vouloir publier ce témoignage ?
            </h2>
            <p className="text-[14px] leading-[1.6] text-noir/70">
              Une fois validé, ce témoignage sera{" "}
              <strong className="text-noir">publié immédiatement</strong> et visible par tous les
              visiteurs du site. Vous ne pourrez plus ni le modifier ni le supprimer.
            </p>
          </div>

          <div className="rounded-2xl border border-noir/12 bg-white p-5 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-noir/65">
              <span>{name.trim()}</span>
              <span>{resolvedCountry}</span>
            </div>
            <p className="text-[14.5px] leading-[1.6] text-noir">“{feedback.trim()}”</p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
            <button
              type="button"
              disabled={submitting}
              onClick={() => setConfirmOpen(false)}
              className="bj-btn bj-btn-outline"
            >
              Revenir et corriger
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={handleConfirmPublish}
              className="bj-btn bj-btn-accent"
            >
              {submitting ? "Publication..." : "Confirmer et publier"}
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}

export default TestimonialSubmitPage;
