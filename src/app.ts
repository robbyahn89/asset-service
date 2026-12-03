import express from "express";
import { assetsRouter } from "./routes/assets";

export function createApp() {
  const app = express();
  app.use(express.json());
  app.get("/health", (_req, res) => res.json({ status: "ok" }));
  app.use("/assets", assetsRouter);
  return app;
}
