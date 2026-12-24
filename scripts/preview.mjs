// Client preview page (/preview): what it features, kept encrypted because this repo is public.
//
//   PREVIEW_KEY=... npm run preview:pack     preview-src/  -> src/preview-pack/  (commit this one)
//   PREVIEW_KEY=... npm run preview:unpack   src/preview-pack/ -> preview-src/   (git-ignored, edit here)
//
// Packing also draws each screen into its device frame (scripts/preview-frames.html), which needs Playwright.
// It isn't a dependency of the site: install it globally, or run "npm i --no-save playwright".
//
// PREVIEW_KEY is 64 hex characters and lives in Netlify's environment variables, next to PREVIEW_PASSWORD.
// preview-src/preview.json lists the screens in page order; see README, "Client preview page".
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

const SRC = "preview-src";
const PACK = "src/preview-pack";
const key = Buffer.from(process.env.PREVIEW_KEY ?? "", "hex");
if (key.length !== 32) {
  console.error("Set PREVIEW_KEY (64 hex characters) first.");
  process.exit(1);
}

// file layout: 12-byte iv, 16-byte auth tag, ciphertext. src/lib/preview.ts reads the same.
const seal = (buf) => {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", key, iv);
  const body = Buffer.concat([c.update(buf), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), body]);
};
const open = (buf) => {
  const d = createDecipheriv("aes-256-gcm", key, buf.subarray(0, 12), { authTagLength: 16 });
  d.setAuthTag(buf.subarray(12, 28));
  return Buffer.concat([d.update(buf.subarray(28)), d.final()]);
};

/** Draws every screen inside its desktop or iPhone frame, on a transparent ground. Returns WebP buffers. */
async function frame(screens, images) {
  const { chromium } = createRequire(import.meta.url)("playwright");
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 1400 }, deviceScaleFactor: 2 });
  await page.goto(new URL("./preview-frames.html", import.meta.url).href);
  const out = [];
  for (const [i, s] of screens.entries()) {
    await page.evaluate(([screen, data]) => window.show(screen, data), [s, `data:image/webp;base64,${images[i].toString("base64")}`]);
    const png = await page.locator("#device").screenshot({ omitBackground: true });
    const webp = await page.evaluate(async (data) => {
      const img = new Image();
      img.src = data;
      await img.decode();
      const c = document.createElement("canvas");
      const k = 1700 / img.height;
      c.width = Math.round(img.width * k);
      c.height = 1700;
      const x = c.getContext("2d");
      x.imageSmoothingQuality = "high";
      x.drawImage(img, 0, 0, c.width, c.height);
      return c.toDataURL("image/webp", 0.92).split(",")[1];
    }, `data:image/png;base64,${png.toString("base64")}`);
    out.push(Buffer.from(webp, "base64"));
  }
  await browser.close();
  return out;
}

if (process.argv[2] === "pack") {
  const manifest = JSON.parse(readFileSync(join(SRC, "preview.json"), "utf8"));
  for (const s of manifest.screens) {
    if (!["desktop", "phone"].includes(s.device)) throw new Error(`${s.file}: device must be "desktop" or "phone"`);
    if (!s.file.endsWith(".webp")) throw new Error(`${s.file}: save screens as .webp`);
  }
  const images = manifest.screens.map((s) => readFileSync(join(SRC, s.file)));
  const mockups = await frame(manifest.screens, images);
  // changes whenever the picture does, so browsers never show an old one after a swap
  manifest.screens.forEach((s, i) => { s.v = createHash("sha256").update(mockups[i]).update(key).digest("hex").slice(0, 10); });
  mkdirSync(PACK, { recursive: true });
  for (const f of readdirSync(PACK)) if (f.endsWith(".enc")) rmSync(join(PACK, f));
  writeFileSync(join(PACK, "manifest.enc"), seal(Buffer.from(JSON.stringify(manifest))));
  images.forEach((img, i) => writeFileSync(join(PACK, `screen-${i}.enc`), seal(img)));
  mockups.forEach((img, i) => writeFileSync(join(PACK, `mockup-${i}.enc`), seal(img)));
  console.log(`Packed ${images.length} screens into ${PACK}`);
} else if (process.argv[2] === "unpack") {
  const manifest = JSON.parse(open(readFileSync(join(PACK, "manifest.enc"))).toString());
  mkdirSync(SRC, { recursive: true });
  writeFileSync(join(SRC, "preview.json"), JSON.stringify(manifest, null, 2) + "\n");
  manifest.screens.forEach((s, i) => writeFileSync(join(SRC, s.file), open(readFileSync(join(PACK, `screen-${i}.enc`)))));
  console.log(`Unpacked ${manifest.screens.length} screens into ${SRC}`);
} else {
  console.error("Usage: node scripts/preview.mjs pack|unpack");
  process.exit(1);
}
