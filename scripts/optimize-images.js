import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
import sharp from "sharp";
import { projectsData } from "../src/data/portfolioData.js";

const sources = [...new Set(projectsData.flatMap(project => [project.image, ...(project.gallery || [])]).filter(Boolean))];
const manifest = {};
let originalBytes = 0, fullBytes = 0, mobileBytes = 0;
for (const source of sources) {
  const input = path.join("public", source);
  const metadata = await sharp(input).metadata();
  const stem = source.replace(/\.[^.]+$/, "");
  const variants = [];
  for (const width of [...new Set([320, 480, 640, 960, metadata.width].filter(width => width <= metadata.width))].sort((a, b) => a - b)) {
    const url = width === metadata.width ? `${stem}.webp` : `${stem}-${width}w.webp`;
    const output = path.join("public", url);
    try { await fs.access(output); } catch {
      await sharp(input).resize({ width, withoutEnlargement: true }).webp({ lossless: true, effort: 6 }).toFile(output);
    }
    const expected = await sharp(input).resize({ width, withoutEnlargement: true }).raw().toBuffer();
    const actual = await sharp(output).raw().toBuffer();
    assert.ok(expected.equals(actual), `Pixel mismatch: ${url}`);
    variants.push({ url, width, bytes: (await fs.stat(output)).size });
  }
  manifest[source] = { src: `${stem}.webp`, srcSet: variants.map(v => `${v.url} ${v.width}w`).join(", "), width: metadata.width, height: metadata.height };
  originalBytes += (await fs.stat(input)).size;
  fullBytes += variants.at(-1).bytes;
  mobileBytes += variants[0].bytes;
}
await fs.writeFile("src/data/portfolioImages.json", `${JSON.stringify(manifest, null, 2)}\n`);
console.log(JSON.stringify({ images: sources.length, originalBytes, fullBytes, mobileBytes, validation: "All variants match decoded source pixels at the same dimensions" }, null, 2));
