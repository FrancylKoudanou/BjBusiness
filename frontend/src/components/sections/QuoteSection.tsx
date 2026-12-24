import { useState, type FormEvent } from "react";
import { Select, type TSelectData } from "@/components/ui/select";
import { DieCutSticker } from "@/components/ui/VectorStickers";
import { submitQuote, type QuotePayload, type QuoteRecord } from "@/services/api";

const INITIAL_FORM: QuotePayload = {
  contactName: "",
  contactEmail: "",
  contactWhatsapp: "",
  productName: "",
  category: "Équipements & Machines",
  chinaHub: "Guangzhou",
  destinationCountry: "Togo (Port de Lomé)",
  quantityEstimate: "",
  transportMode: "maritime",
  details: "",
};

const CATEGORY_OPTIONS: TSelectData[] = [
  { id: "musique", value: "Instruments de Musique & Sono", label: "Instruments de Musique & Sono", description: "Guitares, claviers, studio, sonorisation", icon: "01" },
  { id: "electronique", value: "Électronique & High-Tech", label: "Électronique & High-Tech", description: "Smartphones, audio, informatique, domotique", icon: "02" },
  { id: "mode", value: "Mode, Vêtements & Accessoires", label: "Mode, Vêtements & Accessoires", description: "Prêt-à-porter, chaussures, sacs, bijoux", icon: "03" },
  { id: "maison", value: "Électroménager & Maison", label: "Électroménager & Maison", description: "Petit électroménager, cuisine, éclairage", icon: "04" },
  { id: "beaute", value: "Beauté, Cosmétiques & Bien-être", label: "Beauté, Cosmétiques & Bien-être", description: "Soins capillaires, maquillage, appareils", icon: "05" },
  { id: "equipements", value: "Équipements Pro, Machines & Agriculture", label: "Équipements Pro & Machines", description: "Machines, outillage, énergie solaire", icon: "06" },
  { id: "oem", value: "Création de marque (OEM / ODM)", label: "Création de marque (OEM / ODM)", description: "Logo, packaging ou fabrication sur mesure", icon: "07" },
];

const CHINA_HUB_OPTIONS: TSelectData[] = [
  { id: "guangzhou", value: "Guangzhou", label: "Guangzhou", description: "Hub central · Consolidation", icon: "CN" },
  { id: "yiwu", value: "Yiwu", label: "Yiwu", description: "Petits articles & gros", icon: "YW" },
  { id: "shenzhen", value: "Shenzhen", label: "Shenzhen", description: "Tech & solaire", icon: "SZ" },
  { id: "ningbo", value: "Ningbo", label: "Ningbo", description: "Industriel & portuaire", icon: "NB" },
  { id: "foshan", value: "Foshan", label: "Foshan", description: "Mobilier & matériaux", icon: "FS" },
  { id: "tbd", value: "À définir", label: "À définir avec BJ Business", description: "Selon les usines identifiées", icon: "··" },
];

const DESTINATION_OPTIONS: TSelectData[] = [
  { id: "bj", value: "Bénin (Port de Cotonou)", label: "Bénin (Cotonou / Abomey-Calavi)", description: "Aérien 15–30 j · Marit. 60–90 j", icon: "BJ" },
  { id: "tg", value: "Togo (Port de Lomé)", label: "Togo (Port de Lomé)", description: "Aérien 15–30 j · Marit. 60–90 j", icon: "TG" },
  { id: "ci", value: "Côte d'Ivoire (Port d'Abidjan)", label: "Côte d'Ivoire (Abidjan)", description: "Aérien 15–30 j · Marit. 60–90 j", icon: "CI" },
  { id: "sn", value: "Sénégal (Port de Dakar)", label: "Sénégal (Port de Dakar)", description: "Aérien 15–30 j · Marit. 60–90 j", icon: "SN" },
  { id: "cm", value: "Cameroun (Port de Douala)", label: "Cameroun (Port de Douala)", description: "Aérien 15–30 j · Marit. 60–90 j", icon: "CM" },
  { id: "other", value: "Autre pays d'Afrique", label: "Autre pays d'Afrique", description: "Selon destination finale", icon: "AF" },
];

export function QuoteSection() {
  const [form, setForm] = useState<QuotePayload>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createdQuote, setCreatedQuote] = useState<QuoteRecord | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const result = await submitQuote(form);
      setCreatedQuote(result.data);
      setForm(INITIAL_FORM);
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

  return (
    <section id="devis" aria-labelledby="devis-heading" className="py-4 sm:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Colonne informative gauche */}
        <div className="lg:col-span-5 space-y-6">
          <h1 id="devis-heading" className="bj-display-xl">
            Recevez un chiffrage clair usine + fret sous 48h ouvrées.
          </h1>

          <p className="bj-body-muted">
            Indiquez le produit souhaité et votre destination. Nos équipes vous proposent un prix
            d’usine clair avec notre barème dégressif (10 000 FCFA forfait, puis 8 %, 5 % ou 3 %
            selon le montant), un délai indicatif (15–30 j aérien, 60–90 j maritime) ou l’envoi
            direct d’un lot déjà acheté en transit seul (0 FCFA de caution).
          </p>

          <div className="pt-2 space-y-4">
            <DieCutSticker
              glyph="customs"
              label="DEVIS CLAIR · SANS ENGAGEMENT"
              tone="ivory"
              rotate="-1.5deg"
            />
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bj-card p-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-noir/55">
                  Délai réponse
                </div>
                <div className="mt-1 font-mono text-xl font-semibold text-noir">24–48h</div>
              </div>
              <div className="bj-card p-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-noir/55">
                  Transparence
                </div>
                <div className="mt-1 font-mono text-xl font-semibold text-terracotta">100%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Formulaire droite */}
        <div className="lg:col-span-7 bj-card p-6 sm:p-9">
          {createdQuote ? (
            <div className="space-y-5 py-6">
              <DieCutSticker
                glyph="shield"
                label="DEMANDE ENREGISTRÉE"
                tone="terracotta"
                rotate="0deg"
              />
              <h3 className="bj-heading-md">
                Merci {createdQuote.contactName}, votre dossier est prêt.
              </h3>
              <p className="bj-body-muted">
                Votre demande pour <strong>{createdQuote.productName}</strong> vers{" "}
                <strong>{createdQuote.destinationCountry}</strong> a bien été transmise.
              </p>
              <div className="rounded-2xl bg-ivory p-4 border border-noir/10 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[12px] text-noir/65">RÉFÉRENCE DOSSIER</span>
                <span className="font-mono text-[15px] font-semibold text-noir">
                  {createdQuote.referenceCode}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setCreatedQuote(null)}
                className="bj-btn bj-btn-dark"
              >
                Faire une autre demande
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-[13px] font-medium text-noir">Nom / Entreprise *</span>
                  <input
                    type="text"
                    required
                    value={form.contactName}
                    onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                    placeholder="Ex. Kossi D. — Togo Import"
                    className="w-full h-11 rounded-xl border border-noir/15 bg-ivory-soft px-3.5 text-[14.5px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-[13px] font-medium text-noir">WhatsApp (recommandé)</span>
                  <input
                    type="tel"
                    value={form.contactWhatsapp}
                    onChange={(e) => setForm({ ...form, contactWhatsapp: e.target.value })}
                    placeholder="+228 90 00 00 00"
                    className="w-full h-11 rounded-xl border border-noir/15 bg-ivory-soft px-3.5 text-[14.5px] font-mono text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-[13px] font-medium text-noir">Email *</span>
                  <input
                    type="email"
                    required
                    value={form.contactEmail}
                    onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                    placeholder="contact@votreentreprise.com"
                    className="w-full h-11 rounded-xl border border-noir/15 bg-ivory-soft px-3.5 text-[14.5px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none"
                  />
                </label>

                <div className="space-y-1.5">
                  <span className="block text-[13px] font-medium text-noir">Catégorie produit</span>
                  <Select
                    data={CATEGORY_OPTIONS}
                    value={form.category}
                    onChange={(next) => setForm({ ...form, category: next })}
                    title="Catégorie produit"
                    ariaLabel="Catégorie produit"
                    align="right"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-[13px] font-medium text-noir">Produit recherché *</span>
                  <input
                    type="text"
                    required
                    value={form.productName}
                    onChange={(e) => setForm({ ...form, productName: e.target.value })}
                    placeholder="Ex. Panneaux solaires 550W, presse à huile..."
                    className="w-full h-11 rounded-xl border border-noir/15 bg-ivory-soft px-3.5 text-[14.5px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-[13px] font-medium text-noir">Quantité estimée</span>
                  <input
                    type="text"
                    value={form.quantityEstimate}
                    onChange={(e) => setForm({ ...form, quantityEstimate: e.target.value })}
                    placeholder="Ex. 200 unités / 1 conteneur 20 pieds"
                    className="w-full h-11 rounded-xl border border-noir/15 bg-ivory-soft px-3.5 text-[14.5px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <span className="block text-[13px] font-medium text-noir">Hub Chine souhaité</span>
                  <Select
                    data={CHINA_HUB_OPTIONS}
                    value={form.chinaHub}
                    onChange={(next) => setForm({ ...form, chinaHub: next })}
                    title="Hub en Chine"
                    ariaLabel="Hub Chine souhaité"
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="block text-[13px] font-medium text-noir">Destination Afrique *</span>
                  <Select
                    data={DESTINATION_OPTIONS}
                    value={form.destinationCountry}
                    onChange={(next) => setForm({ ...form, destinationCountry: next })}
                    title="Destination Afrique"
                    ariaLabel="Destination Afrique"
                    align="right"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[13px] font-medium text-noir">Mode d&apos;expédition</span>
                <div className="grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { id: "maritime", label: "Maritime" },
                      { id: "aerien", label: "Aérien" },
                      { id: "mixte", label: "À conseiller" },
                    ] as const
                  ).map((mode) => {
                    const selected = form.transportMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setForm({ ...form, transportMode: mode.id })}
                        className={`h-10 rounded-xl text-[13.5px] font-medium transition-colors cursor-pointer ${
                          selected
                            ? "bg-noir text-white"
                            : "bg-ivory-soft border border-noir/15 text-noir hover:border-noir/35"
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="block space-y-1.5">
                <span className="text-[13px] font-medium text-noir">Précisions techniques</span>
                <textarea
                  rows={3}
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                  placeholder="Spécifications, marque personnalisée (OEM), budget cible..."
                  className="w-full rounded-xl border border-noir/15 bg-ivory-soft p-3.5 text-[14.5px] text-noir placeholder:text-noir/35 focus:border-terracotta focus:outline-none"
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

              <button
                type="submit"
                disabled={submitting}
                className="w-full bj-btn bj-btn-accent"
              >
                {submitting ? "Envoi en cours..." : "Envoyer ma demande de devis"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
