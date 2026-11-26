import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { compress } from "wawoff2";

const root = resolve(import.meta.dirname, "..");
const outDir = resolve(root, "public/fonts");
await mkdir(outDir, { recursive: true });

const fonts = [
  ["Brand Identity/Fonts/ExpoArabic/ExpoArabic-Light.ttf", "ExpoArabic-Light.woff2"],
  ["Brand Identity/Fonts/ExpoArabic/ExpoArabic-Medium.ttf", "ExpoArabic-Medium.woff2"],
  ["Brand Identity/Fonts/ExpoArabic/ExpoArabic-SemiBold.ttf", "ExpoArabic-SemiBold.woff2"],
  ["Brand Identity/Fonts/ExpoArabic/Expo Arabic Bold.ttf", "ExpoArabic-Bold.woff2"],
  ["Brand Identity/Fonts/IBMPlexSans/IBMPlexSans-Regular.ttf", "IBMPlexSans-Regular.woff2"],
  ["Brand Identity/Fonts/IBMPlexSans/IBMPlexSans-Bold.ttf", "IBMPlexSans-Bold.woff2"],
];

for (const [src, out] of fonts) {
  const input = await readFile(resolve(root, src));
  const output = await compress(input);
  await writeFile(resolve(outDir, out), output);
  console.log(out);
}
