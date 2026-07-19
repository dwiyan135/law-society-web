import { stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const requiredAssets = [
  "brand/law-society-logo.png",
  "media/homepage/hero/city.jpg",
  "media/homepage/hero/lady-justice.png",
  "media/homepage/hero/maroon-shape.svg",
  "decorations/paper/torn-top.png",
  "decorations/paper/torn-bottom.png",
  "decorations/paper/torn-section.png",
  "decorations/paper/texture-primary.png",
  "decorations/paper/texture-secondary.png",
  "media/homepage/functions/closure.jpg",
  "media/homepage/functions/pro-bono.jpg",
  "media/homepage/functions/library.jpg",
  "media/homepage/functions/directory.jpg",
  "media/homepage/anniversary/group.jpg",
  "media/homepage/roadmap/road-to-2027.jpg",
  "media/press/fallback-01.jpg",
  "media/press/fallback-02.jpg",
  "media/press/fallback-03.jpg",
  "media/homepage/career/background.jpg",
  "media/homepage/career/person.png",
  "media/homepage/career/phone.png",
  "decorations/navigation/scales.png",
];

const assetDirectory = path.join(process.cwd(), "public");
const missing = [];

for (const fileName of requiredAssets) {
  try {
    const metadata = await stat(path.join(assetDirectory, fileName));
    if (!metadata.isFile() || metadata.size < 100) missing.push(fileName);
  } catch {
    missing.push(fileName);
  }
}

if (missing.length > 0) {
  console.error("FIGMA_ASSETS_VERIFY_FAILED");
  for (const fileName of missing) console.error(` - ${fileName}`);
  process.exitCode = 1;
} else {
  console.log(`FIGMA_ASSETS_VERIFY_PASS (${requiredAssets.length} files)`);
}
