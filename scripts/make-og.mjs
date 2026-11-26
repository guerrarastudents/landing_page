import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";

const root = resolve(import.meta.dirname, "..");
const logo = await sharp(await readFile(resolve(root, "public/logo/horizontal-white.svg")))
  .resize({ width: 620 })
  .png()
  .toBuffer();

await sharp({
  create: {
    width: 1200,
    height: 630,
    channels: 4,
    background: { r: 27, g: 59, b: 175, alpha: 1 },
  },
})
  .composite([{ input: logo, gravity: "center" }])
  .png()
  .toFile(resolve(root, "public/og.png"));

console.log("og.png");
