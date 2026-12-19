import { Router } from "express";
import { env } from "../config/env.js";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    ok: true,
    service: "bj-business-api",
    version: "1.0.0",
    environment: env.nodeEnv,
    databaseMode: env.databaseUrl ? "postgresql-configured" : "v1-local-json-store",
    timestamp: new Date().toISOString(),
  });
});

export default router;
