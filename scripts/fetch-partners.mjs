import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";

const root = resolve(import.meta.dirname, "..");
const outDir = resolve(root, "src/assets/partners");
await mkdir(outDir, { recursive: true });

const base = "https://raw.githubusercontent.com/islamzab47-commits/qarari-assets/main/";
const files = [
  ["cph", "01- CPH.png"],
  ["cad", "02- CAD.png"],
  ["saidi", "03- SAIDI.png"],
  ["rowad", "ROWAD.png"],
  ["proflane", "05- PROFLANE.png"],
  ["leader", "06- LEADER.png"],
  ["tiscoba", "07- TISCOBA.png"],
  ["ima", "08- IMA.png"],
  ["a3yan", "a3yanguerrara.png"],
  ["caame", "14- CAAME.png"],
  ["elwissam", "ELWISSAM PNG.png"],
  ["ntb", "09- NTB.png"],
  ["assly", "ASSLY.png"],
  ["san", "11- SAN WATER.png"],
  ["borsan", "12- Borsan.png"],
  ["inourar", "13- INOURAR.png"],
  ["uveds", "Uveds.png"],
  ["yapap", "15- YAPAP.png"],
  ["gsp", "16- GSP.png"],
];

for (const [slug, file] of files) {
  try {
    const res = await fetch(base + encodeURIComponent(file));
    if (!res.ok) throw new Error(String(res.status));
    const buffer = Buffer.from(await res.arrayBuffer());
    await sharp(buffer)
      .resize({ width: 480, withoutEnlargement: true })
      .png({ compressionLevel: 9 })
      .toFile(resolve(outDir, `${slug}.png`));
    console.log(`${slug}.png`);
  } catch (error) {
    console.error(`${slug}: ${error.message}`);
  }
}
