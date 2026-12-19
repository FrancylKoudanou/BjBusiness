import { Router } from "express";
import crypto from "node:crypto";
import { appendRecord } from "../repositories/data.store.js";

const router = Router();
const CONTACTS_FILE = "contacts.json";

function cleanString(value, max = 300) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

router.post("/", async (req, res, next) => {
  try {
    const senderName = cleanString(req.body?.name, 120);
    const senderEmail = cleanString(req.body?.email, 160);
    const senderWhatsapp = cleanString(req.body?.whatsapp, 40);
    const subject = cleanString(req.body?.subject, 120) || "Demande d'accompagnement sourcing";
    const message = cleanString(req.body?.message, 2000);

    if (!senderName || (!senderEmail && !senderWhatsapp) || !message) {
      return res.status(400).json({
        ok: false,
        error: "Merci d'indiquer votre nom, un contact (email ou WhatsApp) et votre message.",
      });
    }

    const entry = await appendRecord(CONTACTS_FILE, {
      id: crypto.randomUUID(),
      senderName,
      senderEmail,
      senderWhatsapp,
      subject,
      message,
      status: "new",
      createdAt: new Date().toISOString(),
    });

    return res.status(201).json({
      ok: true,
      message: "Message transmis à l'équipe BJ Business.",
      data: entry,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
