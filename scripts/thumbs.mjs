// Turns each source image in assets/<dir>/ into small WebP files in
// public/<dir>/ (480px and 960px wide, 16:9), so the site serves plain static
// images and nothing is resized at request time. Runs before dev and build;
// files that are already up to date are skipped.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const DIRS = ["devrel", "shipped"];
const WIDTHS = [480, 960]; // keep in sync with lib/thumbs.ts

let made = 0;
let total = 0;
for (const dir of DIRS) {
  const src = path.join("assets", dir);
  const out = path.join("public", dir);
  await mkdir(out, { recursive: true });
  const files = (await readdir(src)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  total += files.length * WIDTHS.length;

  for (const file of files) {
    const input = path.join(src, file);
    const srcTime = (await stat(input)).mtimeMs;
    const base = file.replace(/\.[^.]+$/, "");
    for (const width of WIDTHS) {
      const output = path.join(out, `${base}-${width}.webp`);
      const outTime = await stat(output).then((s) => s.mtimeMs, () => 0);
      if (outTime >= srcTime) continue;
      await sharp(input)
        .resize(width, Math.round((width * 9) / 16), { fit: "cover" })
        .webp({ quality: 72 })
        .toFile(output);
      made++;
    }
  }
}
console.log(`thumbs: ${made} written, ${total - made} up to date`);
