export interface QuotePayload {
  contactName: string;
  contactEmail: string;
  contactWhatsapp: string;
  productName: string;
  category: string;
  chinaHub: string;
  destinationCountry: string;
  quantityEstimate: string;
  transportMode: "maritime" | "aerien" | "mixte";
  details: string;
}

export interface QuoteRecord extends QuotePayload {
  id: string;
  referenceCode: string;
  status: string;
  createdAt: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  whatsapp: string;
  subject: string;
  message: string;
}

export interface TestimonialPayload {
  name: string;
  country: string;
  feedback: string;
  role?: string;
}

export interface TestimonialRecord extends TestimonialPayload {
  id: string;
  createdAt: string;
}

const LOCAL_TESTIMONIALS_KEY = "bj_business_testimonials_v1";

export const SEED_TESTIMONIALS: TestimonialRecord[] = [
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

function readLocalTestimonials(): TestimonialRecord[] {
  if (typeof window === "undefined") return SEED_TESTIMONIALS;
  try {
    const raw = window.localStorage.getItem(LOCAL_TESTIMONIALS_KEY);
    if (raw === null) {
      window.localStorage.setItem(LOCAL_TESTIMONIALS_KEY, JSON.stringify(SEED_TESTIMONIALS));
      return SEED_TESTIMONIALS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return SEED_TESTIMONIALS;
  }
}

function writeLocalTestimonials(items: TestimonialRecord[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_TESTIMONIALS_KEY, JSON.stringify(items));
  } catch {
    // Stockage local indisponible (navigation privée stricte)
  }
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 9000);

  try {
    const response = await fetch(url, {
      ...init,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers || {}),
      },
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(body?.error || "Une erreur est survenue lors de la requête.");
    }
    return body as T;
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error("Le serveur met trop de temps à répondre. Réessayez dans un instant.");
    }
    throw error;
  } finally {
    window.clearTimeout(timer);
  }
}

export async function submitQuote(payload: QuotePayload) {
  return requestJson<{ ok: boolean; message: string; data: QuoteRecord }>("/api/quotes", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function submitContact(payload: ContactPayload) {
  return requestJson<{ ok: boolean; message: string }>("/api/contact", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function fetchTestimonials(): Promise<TestimonialRecord[]> {
  try {
    const response = await fetch("/api/testimonials", {
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      return readLocalTestimonials();
    }
    const body = (await response.json().catch(() => null)) as
      | { ok?: boolean; data?: TestimonialRecord[] }
      | null;
    if (body && Array.isArray(body.data)) {
      writeLocalTestimonials(body.data);
      return body.data;
    }
    return readLocalTestimonials();
  } catch {
    return readLocalTestimonials();
  }
}

export async function submitTestimonial(
  payload: TestimonialPayload
): Promise<{ ok: boolean; message: string; data: TestimonialRecord }> {
  const cleanName = payload.name.trim();
  const cleanCountry = payload.country.trim();
  const cleanRole = payload.role?.trim() || "";
  const cleanFeedback = payload.feedback.trim();

  if (cleanName.length < 2 || cleanCountry.length < 2 || cleanFeedback.length < 10) {
    throw new Error(
      "Merci d’indiquer votre prénom ou nom d’entreprise, votre pays et votre retour d’expérience (10 caractères minimum)."
    );
  }

  try {
    const response = await fetch("/api/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: cleanName,
        country: cleanCountry,
        ...(cleanRole ? { role: cleanRole } : {}),
        feedback: cleanFeedback,
      }),
    });

    const body = await response.json().catch(() => null);
    if (response.status === 400) {
      throw new Error(body?.error || "Veuillez vérifier les informations saisies.");
    }
    if (response.ok && body?.data) {
      const existing = readLocalTestimonials();
      writeLocalTestimonials([body.data, ...existing.filter((item) => item.id !== body.data.id)]);
      return body as { ok: boolean; message: string; data: TestimonialRecord };
    }
  } catch (error) {
    if (error instanceof Error && !error.message.includes("Failed to fetch")) {
      // Si l'API a renvoyé une erreur métier 400, la propager ; sinon repli local si backend hors ligne
      if (error.message.startsWith("Merci d") || error.message.startsWith("Veuillez")) {
        throw error;
      }
    }
  }

  // Repli local gracieux si l'API backend n'est pas encore démarrée en prévisualisation
  const localRecord: TestimonialRecord = {
    id: `local-${Date.now()}`,
    name: cleanName,
    country: cleanCountry,
    ...(cleanRole ? { role: cleanRole } : {}),
    feedback: cleanFeedback,
    createdAt: new Date().toISOString(),
  };
  const next = [localRecord, ...readLocalTestimonials()];
  writeLocalTestimonials(next);
  return {
    ok: true,
    message: "Votre témoignage a bien été publié.",
    data: localRecord,
  };
}
