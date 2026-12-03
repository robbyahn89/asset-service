import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { createApp } from "../src/app";
import { clearAssets } from "../src/store/asset-store";

const app = createApp();

describe("assets API", () => {
  beforeEach(() => clearAssets());

  it("uploads an asset and auto-tags it", async () => {
    const res = await request(app)
      .post("/assets")
      .send({ name: "poster.pdf", mimeType: "application/pdf", sizeBytes: 2048 });

    expect(res.status).toBe(201);
    expect(res.body.tags).toEqual(["document"]);
  });

  it("rejects an upload without a name", async () => {
    const res = await request(app).post("/assets").send({ sizeBytes: 10 });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("INVALID_NAME");
  });

  it("filters assets by tag", async () => {
    await request(app).post("/assets").send({ name: "a.png", sizeBytes: 1 });
    await request(app).post("/assets").send({ name: "b.mov", sizeBytes: 1 });

    const res = await request(app).get("/assets?tag=video");

    expect(res.body).toHaveLength(1);
    expect(res.body[0].name).toBe("b.mov");
  });

  it("returns 404 for an unknown asset", async () => {
    const res = await request(app).get("/assets/does-not-exist");

    expect(res.status).toBe(404);
  });
});
