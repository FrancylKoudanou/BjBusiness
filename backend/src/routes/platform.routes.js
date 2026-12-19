import { Router } from "express";

const router = Router();

const PLATFORM_CONTENT = {
  brand: "BJ Business",
  version: "1.0.0",
  promise: {
    eyebrow: "LA PROMESSE — Pourquoi la plateforme existe",
    title: "Acheter à l'international ne devrait pas être un parcours compliqué.",
    description:
      "Trouver le bon fournisseur, vérifier un produit, comprendre les coûts et organiser son approvisionnement peut rapidement devenir complexe. Notre plateforme ambitionne de réunir ces étapes dans une expérience plus simple, plus lisible et mieux organisée.",
    pillars: [
      {
        index: "01",
        id: "trouver",
        title: "Trouver",
        summary: "Identifier des produits et des fournisseurs.",
        hubs: ["Guangzhou", "Yiwu", "Shenzhen"],
      },
      {
        index: "02",
        id: "verifier",
        title: "Vérifier",
        summary: "Obtenir les informations nécessaires avant de prendre une décision.",
        hubs: ["Échantillons", "Contrôle QC", "Coût rendu"],
      },
      {
        index: "03",
        id: "approvisionner",
        title: "Approvisionner",
        summary: "Organiser les différentes étapes de son achat.",
        hubs: ["Consolidation", "Fret Mer & Air", "Dédouanement"],
      },
    ],
  },
  corridors: [
    { from: "Guangzhou", to: "Lomé", code: "CN-TG", seaDays: "32–38 j", airDays: "5–7 j" },
    { from: "Yiwu", to: "Abidjan", code: "CN-CI", seaDays: "34–40 j", airDays: "6–8 j" },
    { from: "Shenzhen", to: "Dakar", code: "CN-SN", seaDays: "30–36 j", airDays: "5–7 j" },
    { from: "Guangzhou", to: "Cotonou", code: "CN-BJ", seaDays: "33–39 j", airDays: "5–7 j" },
    { from: "Ningbo", to: "Douala", code: "CN-CM", seaDays: "36–44 j", airDays: "6–8 j" },
  ],
};

router.get("/content", (_req, res) => {
  res.json({ ok: true, data: PLATFORM_CONTENT });
});

export default router;
