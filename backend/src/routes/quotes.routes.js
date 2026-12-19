import { Router } from "express";
import crypto from "node:crypto";
import { appendRecord, readCollection } from "../repositories/data.store.js";

const router = Router();
const QUOTES_FILE = "quotes.json";
const ALLOWED_MODES = new Set(["maritime", "aerien", "mixte"]);

function cleanString(value, max = 300) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

router.get("/", async (_req, res, next) => {
  try {
    const quotes = await readCollection(QUOTES_FILE);
    res.json({ ok: true, count: quotes.length, data: quotes });
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const contactName = cleanString(req.body?.contactName, 120);
    const contactEmail = cleanString(req.body?.contactEmail, 160);
    const contactWhatsapp = cleanString(req.body?.contactWhatsapp, 40);
    const productName = cleanString(req.body?.productName, 160);
    const category = cleanString(req.body?.category, 80) || "Autre";
    const chinaHub = cleanString(req.body?.chinaHub, 80) || "Guangzhou";
    const destinationCountry = cleanString(req.body?.destinationCountry, 80);
    const quantityEstimate = cleanString(req.body?.quantityEstimate, 80);
    const transportMode = ALLOWED_MODES.has(req.body?.transportMode)
      ? req.body.transportMode
      : "maritime";
    const details = cleanString(req.body?.details, 1500);

    if (!contactName || (!contactEmail && !contactWhatsapp) || !productName || !destinationCountry) {
      return res.status(400).json({
        ok: false,
        error:
          "Veuillez renseigner votre nom, un moyen de contact (email ou WhatsApp), le produit recherché et le pays de destination.",
      });
    }

    const referenceCode = `BJ-${new Date().getFullYear()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

    const quote = await appendRecord(QUOTES_FILE, {
      id: crypto.randomUUID(),
      referenceCode,
      contactName,
      contactEmail,
      contactWhatsapp,
      productName,
      category,
      chinaHub,
      destinationCountry,
      quantityEstimate,
      transportMode,
      details,
      status: "received",
      createdAt: new Date().toISOString(),
    });

    return res.status(201).json({
      ok: true,
      message: "Votre demande de devis a bien été enregistrée.",
      data: quote,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
