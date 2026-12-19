import { Router } from "express";
import crypto from "node:crypto";
import {
  appendRecord,
  clearCollection,
  readCollection,
  removeRecordById,
} from "../repositories/data.store.js";

const router = Router();
const TESTIMONIALS_FILE = "testimonials.json";

const INITIAL_TESTIMONIALS = [
  {
    id: "seed-1",
    name: "Sahel Négoce",
    country: "Togo",
    feedback:
      "Nous avions besoin d’un interlocuteur capable de comprendre précisément notre besoin. Les étapes étaient claires du début à la fin.",
    createdAt: "2026-01-12T10:00:00.000Z",
  },
  {
    id: "seed-2",
    name: "Atelier Kora",
    country: "Côte d’Ivoire",
    feedback:
      "Le suivi de notre demande nous a permis de savoir où nous en étions à chaque moment. C’est rassurant quand on engage un budget.",
    createdAt: "2026-01-18T14:30:00.000Z",
  },
  {
    id: "seed-3",
    name: "Maison Teranga",
    country: "Sénégal",
    feedback:
      "On nous a aidés à comparer les propositions sans nous presser, avec des informations transparentes sur chaque option.",
    createdAt: "2026-01-25T09:15:00.000Z",
  },
  {
    id: "seed-4",
    name: "Cotonou Trade",
    country: "Bénin",
    feedback:
      "La communication était simple et régulière. Nous avons pu avancer avec confiance, étape après étape.",
    createdAt: "2026-02-02T16:45:00.000Z",
  },
];

function cleanString(value, max = 400) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

router.get("/", async (_req, res, next) => {
  try {
    const items = await readCollection(TESTIMONIALS_FILE, INITIAL_TESTIMONIALS);
    res.json({ ok: true, count: items.length, data: items });
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const name = cleanString(req.body?.name, 80);
    const country = cleanString(req.body?.country, 60);
    const role = cleanString(req.body?.role, 80);
    const feedback = cleanString(req.body?.feedback, 500);

    if (name.length < 2 || country.length < 2 || feedback.length < 10) {
      return res.status(400).json({
        ok: false,
        error:
          "Merci d’indiquer votre prénom ou nom d’entreprise, votre pays et un retour d’expérience d’au moins 10 caractères.",
      });
    }

    const record = {
      id: crypto.randomUUID(),
      name,
      country,
      ...(role ? { role } : {}),
      feedback,
      createdAt: new Date().toISOString(),
    };

    await appendRecord(TESTIMONIALS_FILE, record, INITIAL_TESTIMONIALS);

    return res.status(201).json({
      ok: true,
      message: "Votre témoignage a bien été publié.",
      data: record,
    });
  } catch (error) {
    next(error);
  }
});

/* Suppression unitaire réservée à l'administration (aucune route de modification PUT/PATCH) */
router.delete("/:id", async (req, res, next) => {
  try {
    const removed = await removeRecordById(TESTIMONIALS_FILE, req.params.id, INITIAL_TESTIMONIALS);
    if (!removed) {
      return res.status(404).json({ ok: false, error: "Témoignage introuvable." });
    }
    return res.json({ ok: true, message: "Témoignage supprimé." });
  } catch (error) {
    next(error);
  }
});

/* Suppression complète réservée à l'administration */
router.delete("/", async (_req, res, next) => {
  try {
    await clearCollection(TESTIMONIALS_FILE);
    return res.json({ ok: true, message: "Tous les témoignages ont été supprimés." });
  } catch (error) {
    next(error);
  }
});

export default router;
