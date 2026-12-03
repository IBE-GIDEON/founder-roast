import { readFile } from "node:fs/promises";
import path from "node:path";

type OgFont = { name: string; data: Buffer; weight: 400 | 600 | 800; style: "normal" };

let cache: OgFont[] | null = null;

/** Loads bundled Inter WOFF fonts from assets/fonts for next/og ImageResponse. */
export async function loadOgFonts(): Promise<OgFont[]> {
  if (cache) return cache;
  const dir = path.join(process.cwd(), "assets", "fonts");
  const load = async (weight: 400 | 600 | 800): Promise<OgFont> => ({
    name: "Inter",
    data: await readFile(path.join(dir, `inter-${weight}.woff`)),
    weight,
    style: "normal",
  });
  try {
    cache = await Promise.all([load(400), load(600), load(800)]);
    return cache;
  } catch {
    return [];
  }
}
