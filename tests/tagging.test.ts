import { describe, it, expect } from "vitest";
import { getExtension, normalizeTags, autoTag } from "../src/services/tagging";

describe("getExtension", () => {
  it("returns the lowercase extension", () => {
    expect(getExtension("banner.PNG")).toBe("png");
  });

  it("returns an empty string when there is no extension", () => {
    expect(getExtension("README")).toBe("");
  });

  it("uses the real extension for file names with several dots", () => {
    expect(getExtension("hero.banner.v2.psd")).toBe("psd");
  });
});

describe("normalizeTags", () => {
  it("trims, lowercases and removes duplicates", () => {
    expect(normalizeTags([" Summer ", "summer", "Campaign"])).toEqual([
      "summer",
      "campaign",
    ]);
  });
});

describe("autoTag", () => {
  it("adds a tag based on the file type", () => {
    expect(autoTag("logo.ai")).toEqual(["illustrator"]);
  });

  it("combines the file-type tag with user tags", () => {
    expect(autoTag("promo.mp4", ["Launch"])).toEqual(["video", "launch"]);
  });
});
