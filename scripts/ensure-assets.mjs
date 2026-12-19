import fs from "fs";
import path from "path";

const IMAGES = [
  "nexus-logo-seal.svg",
  "paragon-falcon-mark-dark.png",
  "plate-security.jpg",
];

const BASE_URL =
  "https://raw.githubusercontent.com/xity4uu-a11y/awais-soomro-profile/main/public/images";
const outDir = path.join(process.cwd(), "public", "images");
fs.mkdirSync(outDir, { recursive: true });

for (const file of IMAGES) {
  const target = path.join(outDir, file);
  if (fs.existsSync(target) && fs.statSync(target).size > 1000) continue;
  const res = await fetch(`${BASE_URL}/${file}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${file}: ${res.status}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(target, buf);
  console.log(`Fetched ${file} (${buf.length} bytes)`);
}
