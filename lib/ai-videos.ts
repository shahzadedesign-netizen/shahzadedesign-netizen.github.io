import { existsSync, readdirSync } from "node:fs";
import { extname, join, parse } from "node:path";

const aiVideoDirectory = join(process.cwd(), "public", "data", "ai-videos");
const videoExtensions = new Set([".mp4", ".webm"]);
const posterExtensions = [".webp", ".jpg", ".jpeg", ".png"];

export type AIVideo = {
  src: string;
  filename: string;
  poster: string;
};

export function getAIVideos(): AIVideo[] {
  if (!existsSync(aiVideoDirectory)) return [];

  const entries = readdirSync(aiVideoDirectory, { withFileTypes: true });
  const filenames = new Map(
    entries
      .filter((entry) => entry.isFile())
      .map((entry) => [entry.name.toLowerCase(), entry.name]),
  );

  return entries
    .filter((entry) => entry.isFile() && videoExtensions.has(extname(entry.name).toLowerCase()))
    .sort((first, second) => first.name.localeCompare(second.name, undefined, { numeric: true, sensitivity: "base" }))
    .flatMap((entry) => {
      const basename = parse(entry.name).name;
      const posterCandidate = posterExtensions
        .map((extension) => `${basename}${extension}`)
        .find((filename) => filenames.has(filename.toLowerCase()));
      const posterName = posterCandidate
        ? filenames.get(posterCandidate.toLowerCase())
        : undefined;
      if (!posterName) return [];
      const publicPath = (filename: string) => `/data/ai-videos/${encodeURIComponent(filename)}`;

      return [{
        src: publicPath(entry.name),
        filename: entry.name,
        poster: publicPath(posterName),
      }];
    });
}
