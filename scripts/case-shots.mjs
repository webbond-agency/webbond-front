// Downloads a screenshot of every case site into public/cases/ before the build.
// Runs on Vercel (which can reach the sites). An image that already exists is kept,
// so committed screenshots are never overwritten. A failure never breaks the build.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { CASES } from "../src/components/cases/cases-data.mjs";

const dir = new URL("../public/cases/", import.meta.url);
mkdirSync(dir, { recursive: true });

const sources = (url) => [
  `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1440&viewport.height=900&waitForTimeout=2500`,
  `https://image.thum.io/get/width/1440/crop/900/noanimate/${url}`,
];

async function grab(c) {
  const file = new URL(`${c.slug}.jpg`, dir);
  if (existsSync(file)) return console.log(`case-shots: ${c.slug} kept`);
  for (const src of sources(c.url)) {
    try {
      const res = await fetch(src, { signal: AbortSignal.timeout(45000) });
      const type = res.headers.get("content-type") || "";
      const buf = Buffer.from(await res.arrayBuffer());
      if (res.ok && type.startsWith("image/") && buf.length > 15000) {
        writeFileSync(file, buf);
        return console.log(`case-shots: ${c.slug} ok (${buf.length} bytes)`);
      }
      console.log(`case-shots: ${c.slug} ${res.status} ${type} from ${new URL(src).host}`);
    } catch (e) {
      console.log(`case-shots: ${c.slug} failed from ${new URL(src).host}: ${e.message}`);
    }
  }
}

await Promise.all(CASES.map(grab));
