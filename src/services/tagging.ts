/**
 * Auto-tagging for uploaded creative assets.
 * Tags come from the file extension plus any tags the user supplied.
 */

const EXTENSION_TAGS: Record<string, string> = {
  png: "image",
  jpg: "image",
  jpeg: "image",
  gif: "image",
  webp: "image",
  psd: "photoshop",
  ai: "illustrator",
  pdf: "document",
  mp4: "video",
  mov: "video",
};

/** Returns the lowercase file extension, e.g. "banner.PNG" -> "png". */
export function getExtension(fileName: string): string {
  const parts = fileName.split(".");
  return parts.length > 1 ? parts[1].toLowerCase() : "";
}

/** Lowercases, trims and de-duplicates tags. */
export function normalizeTags(tags: string[]): string[] {
  const cleaned = tags.map((tag) => tag.trim().toLowerCase()).filter(Boolean);
  return [...new Set(cleaned)];
}

/** Builds the final tag list for an asset. */
export function autoTag(fileName: string, userTags: string[] = []): string[] {
  const extensionTag = EXTENSION_TAGS[getExtension(fileName)];
  const tags = extensionTag ? [extensionTag, ...userTags] : userTags;
  return normalizeTags(tags);
}
