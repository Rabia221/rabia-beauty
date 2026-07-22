import "server-only";

import { readdir } from "node:fs/promises";
import path from "node:path";

export type CategoryImageOption = {
  src: string;
  label: string;
  filename: string;
};

const ALLOWED_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"]);

function labelFromFilename(filename: string) {
  return path
    .basename(filename, path.extname(filename))
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export async function getCategoryImageLibrary(): Promise<CategoryImageOption[]> {
  const directory = path.join(process.cwd(), "public", "images", "categories");

  try {
    const files = await readdir(directory, { withFileTypes: true });

    return files
      .filter((file) => file.isFile() && ALLOWED_EXTENSIONS.has(path.extname(file.name).toLowerCase()))
      .map((file) => ({
        filename: file.name,
        src: `/images/categories/${file.name}`,
        label: labelFromFilename(file.name),
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  } catch {
    return [];
  }
}
