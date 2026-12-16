import fs from "node:fs/promises";
import { Buffer } from "node:buffer";
import assert from "node:assert/strict";

// Preserve the existing Google Fonts families and weights, served from our CDN.
const url = "https://fonts.googleapis.com/css2?family=Inter:wght@300..900&family=Outfit:wght@300..800&family=Space+Grotesk:wght@300..700&display=swap";
const response = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36" } });
assert.ok(response.ok, "Font stylesheet request failed");
let css = await response.text();
await fs.mkdir("public/fonts", { recursive: true });
const preloads = [];
for (const block of css.matchAll(/\/\* ([^*]+) \*\/\s*(@font-face\s*\{[^}]+\})/g)) {
  const family = block[2].match(/font-family: '([^']+)'/)[1];
  const remote = block[2].match(/url\(([^)]+)\)/)[1];
  const filename = `${family.toLowerCase().replaceAll(" ", "-")}-${block[1]}.woff2`;
  const fontResponse = await fetch(remote);
  assert.ok(fontResponse.ok, `Font download failed: ${filename}`);
  await fs.writeFile(`public/fonts/${filename}`, Buffer.from(await fontResponse.arrayBuffer()));
  css = css.replaceAll(remote, `/fonts/${filename}`);
  if (block[1] === "latin" && family !== "Space Grotesk") preloads.push(`/fonts/${filename}`);
}
assert.equal(preloads.length, 2, "Expected critical Latin Inter and Outfit fonts");
await fs.writeFile("public/fonts/fonts.css", css);
for (const family of ["inter", "outfit", "spacegrotesk"]) {
  const license = await fetch(`https://raw.githubusercontent.com/google/fonts/main/ofl/${family}/OFL.txt`);
  assert.ok(license.ok, `License download failed: ${family}`);
  await fs.writeFile(`public/fonts/${family}-OFL.txt`, await license.text());
}
await fs.writeFile("public/fonts/README.md", "Google Fonts: Inter, Outfit, and Space Grotesk, under the SIL Open Font License.\nSource stylesheet: " + url + "\nRegenerate with node scripts/vendor-fonts.js.\n");
console.log(JSON.stringify({ preloads, files: (await fs.readdir("public/fonts")).length }));
