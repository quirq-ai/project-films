// A small page of our own, in real Chrome, with nothing from the network: it gets the shore's
// records as a list and the map's table (label -> drawing), and draws what the table allows.
// Then it breaks the rules one at a time.
//
//   node page.mjs [picture.png]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const film = path.resolve(here, "..");
const puppeteer = (await import(pathToFileURL(createRequire(path.join(film, "package.json")).resolve("puppeteer-core")).href)).default;
const { chrome } = await import(pathToFileURL(path.join(film, "scripts/chrome.mjs")).href);

const shore = JSON.parse(execFileSync("python3", ["-I", "-B", path.join(here, "lookup.py"), "--json"], { encoding: "utf8", maxBuffer: 1e8 }));
const svg = (f) => f === "tree.svg" ? '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"><circle cx="7" cy="7" r="6" fill="#8fb574" fill-opacity=".6"/></svg>' : fs.readFileSync(path.join(here, "data/v6.1.0/symbols", path.basename(f)), "utf8").replace(/<\?xml.*?\?>/, "");
const rows = (when) => [...new Map(shore.records.filter((r) => r[when]).map((r) => [r.label, r[when]]))].map(([l, f]) => [l, svg(f)]);
const before = rows("before"), after = rows("after");
const list = shore.records.map(({ id, lat, lon, label }) => ({ id, lat, lon, label }));

const browser = await puppeteer.launch({ executablePath: chrome(), headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1180, height: 1060 });

async function draw(table, records, how) {
  await page.setContent(`<!doctype html><title>the shore</title><style>body{margin:0;background:#f7f3e8}#map{position:relative;width:1180px;height:1060px}#map>*{position:absolute;transform:translate(-50%,-50%)}</style><div id="map"></div>`);
  return page.evaluate(({ table, records, how, box }) => {
    const map = document.getElementById("map");
    const put = (drawing, r) => {
      const el = document.createElement("div");
      el.innerHTML = drawing;
      el.dataset.label = r.label;
      el.style.left = ((r.lon - box.west) / (box.east - box.west)) * 100 + "%";
      el.style.top = ((box.north - r.lat) / (box.north - box.south)) * 100 + "%";
      map.append(el);
    };
    const known = new Map(table);
    let drawn = 0, skipped = 0, stopped = null;
    try {
      for (const r of records) {
        let drawing = known.get(r.label);
        if (how === "trust" && r.drawing) drawing = r.drawing;
        if (!drawing && how !== "no rule") { skipped++; continue; }
        put(drawing.trim(), r);
        drawn++;
      }
    } catch (e) { stopped = e.message; }
    return new Promise((done) => setTimeout(() => done({ drawn, skipped, stopped, total: records.length, title: document.title, gates: document.querySelectorAll('[data-label="man_made_ceremonial_gate"]').length, left: document.getElementById("map")?.childElementCount ?? 0 }), 300));
  }, { table, records, how, box: shore.box });
}

const line = (r) => `${r.drawn} of ${r.total} drawn, ${r.skipped} skipped${r.stopped ? `, then it stopped: ${r.stopped}` : ""}`;
const gate = list.find((r) => r.id === 7816444271);
console.log("6. OUR OWN SMALL PAGE, in Chrome, with the shore's single points and the map's table");
console.log(`   Chrome ${(await browser.version()).replace(/^.*\//, "")}; ${list.length} records, ${after.length} labels needed from the table`);
console.log("   table before September, unknown labels skipped:", line(await draw(before, list, "skip")));
console.log("   table now, unknown labels skipped:             ", line(await draw(after, list, "skip")));
console.log("   table now, no rule for an unknown label:       ", line(await draw(after, list, "no rule")));
// the famous gate is a shape, not a single point: our page gives it a plain box at its real place
const withBox = [...after, ["building", '<svg xmlns="http://www.w3.org/2000/svg" width="30" height="16"><rect x=".5" y=".5" width="29" height="15" fill="#d9d0c9" stroke="#b9a99c"/></svg>']];
const asIs = await draw(withBox, [...list, shore.famous.recorded], "skip");
console.log(`   the famous gate joins the list, as recorded (${shore.famous.recorded.label}): ${line(asIs)}; gates drawn: ${asIs.gates}`);
const back = await draw(withBox, [...list, shore.famous.put_back], "skip");
console.log(`   the same record on our copy, its one label put back (${shore.famous.put_back.label}): ${line(back)}; gates drawn: ${back.gates}`);
if (process.argv[2]) await page.screenshot({ path: process.argv[2] });
const bad = { ...gate, id: 1, label: "surprise", drawing: `<img src="data:," onerror="document.title='a stranger was here'; document.body.textContent='a stranger was here'">` };
const one = [...list, bad];
const safe = await draw(after, one, "skip");
console.log(`   one more record, which brings its own drawing. The page looks in the table: ${line(safe)}; the page is called "${safe.title}", ${safe.left} drawings on it`);
const trust = await draw(after, one, "trust");
console.log(`   the same record, and the page trusts its drawing: the page is now called "${trust.title}", ${trust.left} drawings left on it`);

console.log("\n7. A TABLE WRITTEN THE SHORT WAY, as a plain JavaScript object, answers to labels nobody put in it");
const odd = await page.evaluate(() => {
  const registry = { bench: () => "a bench" };
  const names = Object.getOwnPropertyNames(Object.prototype).filter((n) => registry[n]);
  const safe = new Map(Object.entries(registry));
  return { names, map: names.filter((n) => safe.get(n)).length, own: names.filter((n) => Object.hasOwn(registry, n)).length };
});
console.log(`   ${odd.names.length} labels get past the check "if (!registry[label])": ${odd.names.join(", ")}`);
console.log(`   with a Map: ${odd.map}. With Object.hasOwn: ${odd.own}`);
await browser.close();
