// Makes the film's pictures from the lab's page, with the Google Chrome already on this Mac.
// No window, a scratch home folder, no network. Writes assets/captures/.
//
//   node lab/pictures.mjs
//
// closed.png, open.png   the view before and after the click (lab/before.png, lab/after.png)
// all.png                the view with all 1,000 cards open, for frame 15
// tall.png               the open page, 3,000 pixels of it, for the scroll in frame 12
// wrong.png              the same view with one pixel too much space (lab/broken.png)
// diff.png               the dots that differ between the two, and nothing else
// dots.png               the first letters of the answer, every dot drawn 14 times its size
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, "../assets/captures");
const scratch = path.resolve(here, "../.hyperframes/lab-homes");
fs.mkdirSync(out, { recursive: true });
fs.mkdirSync(scratch, { recursive: true });

fs.copyFileSync(path.join(here, "before.png"), path.join(out, "closed.png"));
fs.copyFileSync(path.join(here, "after.png"), path.join(out, "open.png"));
fs.copyFileSync(path.join(here, "broken.png"), path.join(out, "wrong.png"));

const home = fs.mkdtempSync(path.join(scratch, "home-"));
const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  userDataDir: path.join(home, "profile"),
  env: { PATH: "/usr/bin:/bin", HOME: home, CFFIXED_USER_HOME: home, TMPDIR: os.tmpdir(), LANG: "en_US.UTF-8" },
  args: ["--no-first-run", "--disable-background-networking", "--disable-component-update", "--disable-sync",
    "--lang=en-US", "--hide-scrollbars", "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"],
});
try {
  const p = await browser.newPage();
  await p.setViewport({ width: 800, height: 3000, deviceScaleFactor: 2 });
  await p.goto("file://" + path.join(here, "expected.html"));
  await p.screenshot({ path: path.join(out, "tall.png") });
  await p.setViewport({ width: 800, height: 600, deviceScaleFactor: 2 });
  await p.goto("file://" + path.join(here, "page.html"));
  await p.evaluate(() => { for (const c of document.querySelectorAll(".card")) c.className = "card open"; });
  await p.screenshot({ path: path.join(out, "all.png") });
} finally {
  await browser.close();
  fs.rmSync(home, { recursive: true, force: true });
}

const raw = async (f) => { const { data, info } = await sharp(path.join(here, f)).removeAlpha().raw().toBuffer({ resolveWithObject: true }); return { data, w: info.width, h: info.height }; };
const a = await raw("expected.png"), b = await raw("broken.png");
const px = Buffer.alloc(a.w * a.h * 4);
let n = 0;
for (let i = 0; i < a.w * a.h; i++) {
  const d = [0, 1, 2].some((c) => a.data[i * 3 + c] !== b.data[i * 3 + c]);
  if (!d) continue;
  n++;
  px.set([245, 242, 234, 255], i * 4);
}
await sharp(px, { raw: { width: a.w, height: a.h, channels: 4 } }).png().toFile(path.join(out, "diff.png"));
console.log(`dots that differ: ${n.toLocaleString("en-US")} of ${(a.w * a.h).toLocaleString("en-US")}`);

// The answer's first letters: 84 by 46 dots of open.png, each drawn as a round dot of its own
// darkness; where the page is white only the dot's place is drawn.
const o = await raw("after.png");
const X = 204, Y = 222, NX = 84, NY = 46, D = 14;
let s = "";
for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) {
  const v = 1 - o.data[((Y + y) * o.w + X + x) * 3] / 255;
  s += v < 0.04
    ? `<circle cx="${x * D + D / 2}" cy="${y * D + D / 2}" r="1.3" fill="#2a52c4" fill-opacity=".3"/>`
    : `<circle cx="${x * D + D / 2}" cy="${y * D + D / 2}" r="${D * 0.47}" fill="#2a52c4" fill-opacity="${Math.min(1, 0.12 + v * 0.95).toFixed(2)}"/>`;
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${NX * D}" height="${NY * D}">${s}</svg>`;
await sharp(Buffer.from(svg)).png().toFile(path.join(out, "dots.png"));
for (const f of fs.readdirSync(out)) { const m = await sharp(path.join(out, f)).metadata(); console.log(`${f}  ${m.width} x ${m.height}  ${(fs.statSync(path.join(out, f)).size / 1024).toFixed(0)} KB`); }
