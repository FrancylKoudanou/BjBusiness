import { useEffect, useRef, useState, type FormEvent } from "react";
import { BjLogo } from "@/components/ui/BjLogo";
import { submitContact, type ContactPayload } from "@/services/api";

interface ContactDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_CONTACT: ContactPayload = {
  name: "",
  email: "",
  whatsapp: "",
  subject: "Demande d'accompagnement sourcing",
  message: "",
};

export function ContactDrawer({ isOpen, onClose }: ContactDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState<ContactPayload>(INITIAL_CONTACT);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sentSuccess, setSentSuccess] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleClose = () => {
    setErrorMsg(null);
    setSentSuccess(false);
    onClose();
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);
    setSending(true);
    try {
      await submitContact(form);
      setSentSuccess(true);
      setForm(INITIAL_CONTACT);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Impossible d'envoyer le message pour le moment."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          handleClose();
        }
      }}
      aria-labelledby="contact-dialog-title"
      className="m-auto w-[min(560px,calc(100vw-24px))] rounded-[26px] border border-noir/15 bg-ivory p-0 text-noir shadow-2xl backdrop:bg-noir/60 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <BjLogo size={34} showWordmark />
            <h2 id="contact-dialog-title" className="bj-heading-md pt-2">
              Nous contacter — BJ Business
            </h2>
            <p className="text-[14px] text-noir/65">
              Échangez directement avec notre équipe sur un projet d&apos;importation Chine–Afrique.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Fermer la fenêtre de contact"
            className="w-9 h-9 rounded-full border border-noir/15 bg-white hover:bg-noir hover:text-white grid place-items-center transition-colors shrink-0 cursor-pointer"
          >
            <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
          </button>
        </div>

        {sentSuccess ? (
          <div className="rounded-2xl bg-white p-6 border border-noir/10 space-y-4">
            <div className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-terracotta font-semibold">
              MESSAGE REÇU
            </div>
            <p className="text-[15px] text-noir leading-[1.6]">
              Votre message a bien été enregistré. Un conseiller sourcing reviendra vers vous
              rapidement par email ou WhatsApp.
            </p>
            <button type="button" onClick={handleClose} className="bj-btn bj-btn-dark">
              Fermer
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <label className="block space-y-1">
                <span className="text-[13px] font-medium text-noir">Votre nom *</span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Nom complet"
                  className="w-full h-11 rounded-xl border border-noir/15 bg-white px-3.5 text-[14.5px] focus:border-terracotta focus:outline-none"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[13px] font-medium text-noir">WhatsApp</span>
                <input
                  type="tel"
                  value={form.whatsapp}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                  placeholder="+228 / +225 / +221..."
                  className="w-full h-11 rounded-xl border border-noir/15 bg-white px-3.5 text-[14.5px] font-mono focus:border-terracotta focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-[13px] font-medium text-noir">Email *</span>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="vous@entreprise.com"
                className="w-full h-11 rounded-xl border border-noir/15 bg-white px-3.5 text-[14.5px] focus:border-terracotta focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-[13px] font-medium text-noir">Objet</span>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full h-11 rounded-xl border border-noir/15 bg-white px-3.5 text-[14.5px] focus:border-terracotta focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-[13px] font-medium text-noir">Message *</span>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Décrivez votre besoin ou posez votre question..."
                className="w-full rounded-xl border border-noir/15 bg-white p-3.5 text-[14.5px] focus:border-terracotta focus:outline-none"
              />
            </label>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-terracotta/40 bg-terracotta/10 px-4 py-3 text-[13.5px] text-noir"
              >
                {errorMsg}
              </div>
            )}

            <div className="pt-1 flex items-center justify-end gap-3">
              <button type="button" onClick={handleClose} className="bj-btn bj-btn-outline">
                Annuler
              </button>
              <button type="submit" disabled={sending} className="bj-btn bj-btn-accent">
                {sending ? "Envoi..." : "Envoyer"}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
