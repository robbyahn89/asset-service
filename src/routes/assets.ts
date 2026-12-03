import { Router } from "express";
import { saveAsset, getAsset, listAssets } from "../store/asset-store";
import { autoTag } from "../services/tagging";
import { Build_Metadata } from "../services/Asset_Metadata";
import { sendError } from "../utils/errors";

export const assetsRouter = Router();

// POST /assets  { name, mimeType, sizeBytes, tags? }
assetsRouter.post("/", (req, res) => {
  const { name, mimeType, sizeBytes, tags } = req.body ?? {};

  if (typeof name !== "string" || name.length === 0) {
    return sendError(res, 400, "INVALID_NAME", "name is required");
  }
  if (typeof sizeBytes !== "number" || sizeBytes <= 0) {
    return sendError(res, 400, "INVALID_SIZE", "sizeBytes must be a positive number");
  }

  const asset = saveAsset({
    name,
    mimeType: typeof mimeType === "string" ? mimeType : "application/octet-stream",
    sizeBytes,
    tags: autoTag(name, Array.isArray(tags) ? tags : []),
  });

  return res.status(201).json({ ...asset, metadata: Build_Metadata(asset) });
});

// GET /assets?tag=photoshop
assetsRouter.get("/", (req, res) => {
  const tag = typeof req.query.tag === "string" ? req.query.tag : undefined;
  return res.json(listAssets(tag));
});

// GET /assets/:id
assetsRouter.get("/:id", (req, res) => {
  const asset = getAsset(req.params.id);
  if (!asset) {
    return res.status(404).send("asset not found");
  }
  return res.json({ ...asset, metadata: Build_Metadata(asset) });
});
