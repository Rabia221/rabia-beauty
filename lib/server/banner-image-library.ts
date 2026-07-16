import "server-only";
import { readdir } from "node:fs/promises";
import path from "node:path";

export type BannerImageOption = { src: string; label: string; filename: string };
const EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"]);

function label(filename: string) {
  return path.basename(filename, path.extname(filename)).replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export async function getBannerImageLibrary(): Promise<BannerImageOption[]> {
  const directory = path.join(process.cwd(), "public", "images", "banners");
  try {
    const files = await readdir(directory, { withFileTypes: true });
    return files.filter((file) => file.isFile() && EXTENSIONS.has(path.extname(file.name).toLowerCase()))
      .map((file) => ({ filename: file.name, src: `/images/banners/${file.name}`, label: label(file.name) }))
      .sort((a, b) => a.label.localeCompare(b.label));
  } catch { return []; }
}
