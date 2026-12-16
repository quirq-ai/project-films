// The two pictures of our own page that the film shows (frame 07), taken in real Chrome with nothing
// from the network. Same page and same rules as page.mjs; here the buildings on the shore come too,
// with their real outlines, so that the place can be recognised. The sea and the road are only the
// page's background. Then one more record arrives, which brings a drawing of its own.
//
//   node pictures.mjs        writes ../assets/captures/lab-shore.png and lab-stranger.png
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url)), film = path.resolve(here, "..");
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(pathToFileURL(path.join(film, "scripts/chrome.mjs")).href);
const geo = await import(pathToFileURL(path.join(film, "assets/plates/src/shore-geo.mjs")).href);
const shore = JSON.parse(execFileSync("python3", ["-I", "-B", path.join(here, "lookup.py"), "--json"], { encoding: "utf8", maxBuffer: 1e8 }));

// the window is the film's plan of the shore, at half size in CSS pixels, below a bar of 40
const BAR = 40, W = geo.PW / 2, H = (geo.PH - BAR) / 2;
const half = ([x, y]) => [+(x / 2).toFixed(1), +((y - BAR) / 2).toFixed(1)];
const spot = (r) => half(geo.px([(r.lon - 132.3168) * 91973.6, (34.2985 - r.lat) * 111132]));
const sign = (f) => f === "tree.svg" ? '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"><circle cx="7" cy="7" r="5.6" fill="#8fb574" fill-opacity=".75"/></svg>' : fs.readFileSync(path.join(here, "data/v6.1.0/symbols", path.basename(f)), "utf8").replace(/<\?xml.*?\?>/, "").replace("<svg ", '<svg fill="#734a08" ');
const table = [...new Map(shore.records.filter((r) => r.before).map((r) => [r.label, r.before]))].map(([l, f]) => [l, sign(f)]);
const list = [...geo.BUILDINGS.map((b) => ({ label: "building", shape: b.p.map(half) })), ...shore.records.map((r) => ({ label: r.label, at: spot(r) }))];
const line = (p) => "M" + p.map((q) => half(q).join(",")).join("L");
const [a, b, c] = geo.COAST, coast = [...b, ...c.slice(1), ...a.slice(1)], end = coast[coast.length - 1];
const sea = line([...coast, [-900, end[1]], [-900, -900], [coast[0][0], -900]]) + "Z";
const roads = geo.ROADS.filter((r) => ["residential", "unclassified", "secondary"].includes(r.k)).map((r) => line(r.p)).join("");

const browser = await puppeteer.launch({ executablePath: chrome(), headless: true });
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 4 });
async function draw(records, trust) {
  await page.setContent(`<!doctype html><title>the shore</title><style>body{margin:0;background:#f4f0e6}svg{overflow:visible;display:block}#map{position:relative;width:${W}px;height:${H}px;overflow:hidden}#map>*{position:absolute}.p{transform:translate(-50%,-50%) scale(.8)}</style><div id="map"><svg width="${W}" height="${H}"><path d="${sea}" fill="#b5d3dd"/><path d="${roads}" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/></svg></div>`);
  return page.evaluate(({ table, records, trust }) => {
    const map = document.getElementById("map"), known = new Map(table);
    known.set("building", (r) => `<svg width="1" height="1"><path d="M${r.shape.map((p) => p.join(",")).join("L")}Z" fill="#ddd3c8" stroke="#b5a595" stroke-width=".6"/></svg>`);
    let drawn = 0, skipped = 0;
    for (const r of records) {
      let drawing = known.get(r.label);
      if (trust && r.drawing) drawing = r.drawing;
      if (!drawing) { skipped++; continue; }
      const el = document.createElement("div");
      el.innerHTML = typeof drawing === "function" ? drawing(r) : drawing;
      if (r.at) { el.className = "p"; el.style.left = r.at[0] + "px"; el.style.top = r.at[1] + "px"; }
      map.append(el);
      drawn++;
    }
    return new Promise((done) => setTimeout(() => done({ drawn, skipped, total: records.length, title: document.title, left: document.getElementById("map")?.childElementCount ?? 0 }), 300));
  }, { table, records, trust });
}
fs.mkdirSync(path.join(film, "assets/captures"), { recursive: true });
const shot = (n) => page.screenshot({ path: path.join(film, "assets/captures", n) });
const gone = "document.title='a stranger was here';document.body.innerHTML='<p style=&quot;font:700 44px/1.15 Helvetica,Arial,sans-serif;margin:0;padding:96px 40px&quot;>a stranger<br>was here</p>'";
const one = { label: "surprise", at: [150, 60], drawing: `<img src="data:," onerror="${gone}">` };
console.log("\n8. THE PICTURES OF OUR OWN PAGE, with the table of before September");
const fine = await draw([...list, one], false);
await shot("lab-shore.png");
console.log(`   ${fine.total} records, one of them with a drawing of its own. The page looks in the table: ${fine.drawn} drawn, ${fine.skipped} skipped; the page is called "${fine.title}"`);
const bad = await draw([...list, one], true);
await shot("lab-stranger.png");
console.log(`   the same list, and the page trusts that drawing: the page is now called "${bad.title}", ${bad.left} drawings left on it`);
await browser.close();
