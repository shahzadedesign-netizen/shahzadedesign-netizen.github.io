import { readdirSync } from "node:fs";
import { join } from "node:path";

export type CollectionImage = {
  filename: string;
  src: string;
  shape: "portrait" | "wide";
};

export function getCollectionImages(): CollectionImage[] {
  const collectionDirectory = join(process.cwd(), "public", "data", "collections");

  try {
    return readdirSync(collectionDirectory)
      .filter((filename) => /\.(avif|gif|jpe?g|png|webp)$/i.test(filename))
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
