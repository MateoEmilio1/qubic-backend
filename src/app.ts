// src/app.ts
import express from "express";
import cors from "cors";
import { router as apiRouter } from "./routes/index"; // 👈 cambio acá

export const createApp = () => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/", (_req, res) => {
    res.json({ ok: true, service: "qubic-backend" });
  });

  app.use("/api", apiRouter);

  app.use(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    (
      err: any,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction
    ) => {
      console.error("Unhandled error:", err);
      res.status(500).json({ error: "Internal server error" });
    }
  );

  return app;
};
