import { randomUUID } from "node:crypto";

export interface Asset {
  id: string;
  name: string;
  mimeType: string;
  sizeBytes: number;
  tags: string[];
  uploadedAt: string;
}

const assets = new Map<string, Asset>();

export function saveAsset(input: Omit<Asset, "id" | "uploadedAt">): Asset {
  const asset: Asset = {
    ...input,
    id: randomUUID(),
    uploadedAt: new Date().toISOString(),
  };
  assets.set(asset.id, asset);
  return asset;
}

export function getAsset(id: string): Asset | undefined {
  return assets.get(id);
}

export function listAssets(tag?: string): Asset[] {
  const all = [...assets.values()];
  return tag ? all.filter((asset) => asset.tags.includes(tag)) : all;
}

export function clearAssets() {
  assets.clear();
}
