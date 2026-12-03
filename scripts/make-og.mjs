// Builds the link previews for WhatsApp, Facebook, X and LinkedIn shares:
//   public/og.png          the home page (and the fallback)
//   public/og/<page>.jpg   one per inner page: its name in French and English, what it covers, and a piece of the
//                          studio's work shown whole (src/lib/meta.ts points each page at its own)
// The site has one URL per page for both languages, and share previews only read the
// static HTML, so the images carry French and English together.
// Run: node scripts/make-og.mjs   (needs Playwright with Chromium; NODE_PATH can point at a global install)

import { mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

// require() so a globally installed Playwright works too (NODE_PATH="$(npm root -g)").
const { chromium } = createRequire(import.meta.url)("playwright");

const root = new URL("..", import.meta.url);
const font = readFileSync(new URL("node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf", root)).toString("base64");

// Home card: the studio's name on the left, one piece from each of the four crafts on the right.
const TILES = [
  { label: "Photo", art: "work/photo-26.webp", pos: "50% 30%" },
  { label: "Vidéo · Video", art: "films/showreel-poster.webp", pos: "50% 50%" },
  { label: "Design", art: "work/design-34.webp", pos: "50% 50%" },
  { label: "Web", art: "web/real-anareka-desk.webp", pos: "0% 0%" },
];
const tile = (t) => `<div class="tile" style="background-image:url(${dataUri(t.art)});background-position:${t.pos}"><span>${t.label}</span></div>`;

const html = () => `<!doctype html><html><head><style>
@font-face { font-family: Geist; src: url(data:font/ttf;base64,${font}); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #ffc400; color: #0e0e0e; font-family: Geist; display: flex; overflow: hidden; }
.left { width: 500px; padding: 56px 40px 52px 56px; display: flex; flex-direction: column; justify-content: space-between; }
.egc { font-size: 92px; color: #fff; margin: 0 0 -30px 6px; line-height: 1.2; }
.studio { font-size: 150px; letter-spacing: -6px; line-height: 1.2; }
.place { font-size: 17px; letter-spacing: 3px; text-transform: uppercase; opacity: .55; margin-bottom: 18px; }
.line { font-size: 27px; line-height: 1.3; }
.lang { display: inline-block; width: 34px; font-size: 15px; letter-spacing: 2px; opacity: .55; }
.line + .line { margin-top: 8px; }
.grid { width: 700px; padding: 28px 28px 28px 0; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 12px; }
.tile { position: relative; border-radius: 6px; background-size: cover; background-color: #0e0e0e; overflow: hidden; }
.tile span { position: absolute; left: 12px; bottom: 12px; background: #0e0e0e; color: #fff; font-size: 20px; padding: 6px 12px 7px; border-radius: 3px; }
</style></head><body>
  <div class="left">
    <div><div class="egc">egc</div><div class="studio">studio.</div></div>
    <div>
      <div class="place">Abidjan · Côte d'Ivoire</div>
      <div class="line"><span class="lang">FR</span>Photo, vidéo, design et web</div>
      <div class="line"><span class="lang">EN</span>Photo, video, design and web</div>
    </div>
  </div>
  <div class="grid">${TILES.map(tile).join("")}</div>
</body></html>`;

// One card per inner page. `art` is a file under public/ shown whole (never cropped) on the dark panel.
const PAGES = {
  photo: { fr: "Photo", en: "Photo", frTag: "Portraits, cérémonies, événements", enTag: "Portraits, ceremonies, events", art: "work/photo-26.webp" },
  reel: { fr: "Films", en: "Films", frTag: "Mariages, clips, reportages", enTag: "Weddings, music videos, coverage", art: "films/showreel-poster.webp" },
  design: { fr: "Design graphique", en: "Graphic design", frTag: "Affiches, logos, visuels", enTag: "Posters, logos, visuals", art: "work/design-34.webp" },
  web: { fr: "Sites web", en: "Websites", frTag: "Vitrines, portfolios, WhatsApp intégré", enTag: "Showcase sites, portfolios, WhatsApp built in", art: "web/real-anareka-desk.webp" },
  work: { fr: "Travaux", en: "Work", frTag: "Photos, films, affiches et sites", enTag: "Photos, films, posters and sites", art: "work/photo-27.webp" },
  about: { fr: "À propos", en: "About", frTag: "Egu, photographe, vidéaste, infographiste", enTag: "Egu, photographer, videographer, designer", art: "egu.webp" },
  contact: { fr: "Contact", en: "Contact", frTag: "Réponse sous 24 h par WhatsApp", enTag: "Reply within 24 h on WhatsApp", art: null },
};

const dataUri = (file) => `data:image/webp;base64,${readFileSync(new URL(`public/${file}`, root)).toString("base64")}`;

const card = (p) => `<!doctype html><html><head><style>
@font-face { font-family: Geist; src: url(data:font/ttf;base64,${font}); }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; display: flex; background: #ffc400; color: #0e0e0e; font-family: Geist; overflow: hidden; }
.left { width: ${p.art ? 700 : 1200}px; padding: 64px 64px 56px; display: flex; flex-direction: column; justify-content: space-between; }
.mark { font-size: 64px; letter-spacing: -2px; line-height: 1; }
.mark b { font-weight: 400; color: #fff; margin-right: 10px; }
.fr { font-size: ${p.fr.length > 10 ? 84 : 112}px; letter-spacing: -4px; line-height: 1; }
.en { font-size: 44px; opacity: .6; margin-top: 10px; letter-spacing: -1px; }
.tags { font-size: 28px; line-height: 1.35; }
.tags span { display: block; }
.tags .e { opacity: .6; }
.place { font-size: 18px; letter-spacing: 3px; text-transform: uppercase; opacity: .55; margin-bottom: 14px; }
.right { width: 500px; position: relative; background: #0e0e0e; overflow: hidden; }
.right .bg { position: absolute; inset: -40px; background-size: cover; background-position: center; filter: blur(28px) brightness(.55); }
.right img { position: absolute; inset: 28px; width: calc(100% - 56px); height: calc(100% - 56px); object-fit: contain; }
</style></head><body>
  <div class="left">
    <div class="mark"><b>egc</b>studio.</div>
    <div><div class="fr">${p.fr}</div>${p.en === p.fr ? "" : `<div class="en">${p.en}</div>`}</div>
    <div><div class="place">Abidjan · Côte d'Ivoire</div><div class="tags"><span>${p.frTag}</span><span class="e">${p.enTag}</span></div></div>
  </div>
  ${p.art ? `<div class="right"><div class="bg" style="background-image:url(${dataUri(p.art)})"></div><img src="${dataUri(p.art)}" alt=""></div>` : ""}
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html());
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: fileURLToPath(new URL("public/og.png", root)) });
console.log("public/og.png written");

mkdirSync(new URL("public/og/", root), { recursive: true });
for (const [key, p] of Object.entries(PAGES)) {
  await page.setContent(card(p));
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => {}))));
  await page.screenshot({ path: fileURLToPath(new URL(`public/og/${key}.jpg`, root)), type: "jpeg", quality: 82 });
  console.log(`public/og/${key}.jpg written`);
}
await browser.close();
