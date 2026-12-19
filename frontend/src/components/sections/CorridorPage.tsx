import { DieCutSticker } from "@/components/ui/VectorStickers";

const CORRIDORS = [
  { code: "CN-TG", hub: "Guangzhou / Nansha", port: "Port Autonome de Lomé", sea: "32–38 j", air: "5–7 j" },
  { code: "CN-CI", hub: "Yiwu / Ningbo", port: "Port d'Abidjan", sea: "34–40 j", air: "6–8 j" },
  { code: "CN-SN", hub: "Shenzhen / Shekou", port: "Port de Dakar", sea: "30–36 j", air: "5–7 j" },
  { code: "CN-BJ", hub: "Guangzhou", port: "Port de Cotonou", sea: "33–39 j", air: "5–7 j" },
  { code: "CN-CM", hub: "Ningbo / Shanghai", port: "Port de Douala", sea: "36–44 j", air: "6–8 j" },
];

interface CorridorPageProps {
  onRequestQuote: () => void;
}

export function CorridorPage({ onRequestQuote }: CorridorPageProps) {
  return (
    <section className="space-y-12">
      <div className="max-w-[820px] mx-auto text-center space-y-4">
        <h1 className="bj-display-xl">
          Des liaisons régulières entre les bassins industriels et vos ports.
        </h1>
        <p className="bj-body-muted max-w-[660px] mx-auto">
          Aperçu de nos corridors actifs en Version 1 avant l&apos;ouverture de l&apos;espace client
          connecté (authentification &amp; suivi PostgreSQL en Version 2).
        </p>
      </div>

      {/* Tableau structuré des liaisons */}
      <div className="bj-card overflow-hidden">
        <div className="px-6 py-5 border-b border-noir/10 flex flex-wrap items-center justify-between gap-4 bg-ivory-soft">
          <div className="font-display text-[17px] font-semibold text-noir">
            Corridors maritimes &amp; aériens actifs
          </div>
          <DieCutSticker glyph="ship" label="LIGNES VÉRIFIÉES" tone="noir" rotate="0deg" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-noir/10 font-mono text-[11px] uppercase tracking-[0.12em] text-noir/55">
                <th className="py-4 px-6">Ligne</th>
                <th className="py-4 px-6">Origine Chine</th>
                <th className="py-4 px-6">Destination Afrique</th>
                <th className="py-4 px-6">Fret Maritime</th>
                <th className="py-4 px-6">Fret Aérien</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-noir/10 text-[14.5px]">
              {CORRIDORS.map((row) => (
                <tr key={row.code} className="hover:bg-ivory-soft/75 transition-colors">
                  <td className="py-4 px-6 font-mono text-[12.5px] font-semibold text-terracotta">
                    {row.code}
                  </td>
                  <td className="py-4 px-6 font-medium text-noir">{row.hub}</td>
                  <td className="py-4 px-6 text-noir/80">{row.port}</td>
                  <td className="py-4 px-6 font-mono text-[13px] text-noir">{row.sea}</td>
                  <td className="py-4 px-6 font-mono text-[13px] text-noir/75">{row.air}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Carte feuille de route V2 */}
      <div className="rounded-[26px] bg-noir text-ivory p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-[640px]">
          <h2 className="font-display text-[22px] sm:text-[26px] font-semibold text-white">
            Bientôt : Tableau de bord importateur &amp; suivi PostgreSQL temps réel.
          </h2>
          <p className="text-[14.5px] text-ivory/70 leading-[1.6]">
            En attendant l&apos;ouverture des comptes clients, chaque demande de devis ou
            d&apos;expédition est enregistrée sur notre API et prise en charge directement.
          </p>
        </div>

        <button type="button" onClick={onRequestQuote} className="bj-btn bj-btn-accent shrink-0">
          Démarrer un devis
        </button>
      </div>
    </section>
  );
}
