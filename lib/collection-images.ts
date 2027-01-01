import { readdirSync } from "node:fs";
import { extname, join, parse } from "node:path";

export type CollectionImage = {
  filename: string;
  src: string;
  shape: "portrait" | "wide";
};

const extensionPriority: Record<string, number> = {
  ".avif": 0,
  ".webp": 1,
  ".jpg": 2,
  ".jpeg": 2,
  ".png": 3,
  ".gif": 4,
};

export function getCollectionImages(): CollectionImage[] {
  const collectionDirectory = join(process.cwd(), "public", "data", "collections");

  try {
    const preferredByName = new Map<string, string>();
    for (const filename of readdirSync(collectionDirectory).filter((item) =>
      /\.(avif|gif|jpe?g|png|webp)$/i.test(item),
    )) {
      const key = parse(filename).name.toLowerCase();
      const previous = preferredByName.get(key);
      if (!previous || extensionPriority[extname(filename).toLowerCase()] < extensionPriority[extname(previous).toLowerCase()]) {
        preferredByName.set(key, filename);
      }
    }

    return [...preferredByName.values()]
      .sort((first, second) => first.localeCompare(second, undefined, { numeric: true, sensitivity: "base" }))
      .map((filename) => ({
        filename,
        src: `/data/collections/${encodeURIComponent(filename)}`,
        shape: /^wide[-_]/i.test(filename) ? "wide" : "portrait",
      }));
  } catch {
    return [];
  }
}
