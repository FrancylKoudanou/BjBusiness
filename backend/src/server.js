import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import healthRoutes from "./routes/health.routes.js";
import platformRoutes from "./routes/platform.routes.js";
import quotesRoutes from "./routes/quotes.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import testimonialsRoutes from "./routes/testimonials.routes.js";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.corsOrigin.split(",").map((origin) => origin.trim()),
    credentials: true,
  })
);
app.use(express.json({ limit: "256kb" }));
app.use(morgan(env.nodeEnv === "production" ? "combined" : "dev"));

app.use("/api/health", healthRoutes);
app.use("/api/platform", platformRoutes);
app.use("/api/quotes", quotesRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/testimonials", testimonialsRoutes);

app.use((_req, res) => {
  res.status(404).json({ ok: false, error: "Route introuvable." });
});

app.use((err, _req, res, _next) => {
  console.error("[BJ Business API Error]", err);
  res.status(err.status || 500).json({
    ok: false,
    error: env.nodeEnv === "production" ? "Erreur interne du serveur." : err.message,
  });
});

app.listen(env.port, () => {
  console.log(`BJ Business API V1 démarrée sur http://localhost:${env.port}`);
});
