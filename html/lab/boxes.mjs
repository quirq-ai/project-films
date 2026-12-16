// The boxes frame 11 draws: the first copies of the big run (lab 4) again, and what each browser
// built from each one, as nested lists. The scene draws every browser's own list.
//   node lab/boxes.mjs         writes lab/boxes.json
import fs from "node:fs";
import path from "node:path";
import { chrome, firefox, webkit } from "./browsers.mjs";
import { damage } from "./damage.mjs";
import { serve } from "./server.mjs";

const here = new URL(".", import.meta.url).pathname;
const text = fs.readFileSync(path.join(here, "kettle.html"), "utf8");
const N = 12, HITS = 10;
const LAB = `<!doctype html><meta charset="windows-1252"><title>lab</title><body>`;
const server = await serve((u) => (u.startsWith("/lab") ? ["text/html", LAB] : u.startsWith("/copy/") ? ["text/html", damage(text, HITS, Number(u.slice(6)))] : u === "/favicon.ico" ? ["image/x-icon", ""] : null));

// Runs inside the browser. A box is [name, ...what is in it]; words are just their length.
const boxes = async (count) => {
  const walk = (n) => [n.localName, ...[...n.childNodes].map((c) => (c.nodeType === 1 ? walk(c) : c.nodeType === 3 ? c.data.trim().length : 0)).filter((c) => c)];
  const out = [];
  const f = document.createElement("iframe");
  f.style.cssText = "width:800px;height:500px";
  document.body.append(f);
  for (let i = 0; i < count; i++) {
    await new Promise((ok) => { f.onload = ok; f.contentWindow.location.replace("/copy/" + i); });
    out.push(walk(f.contentDocument.documentElement));
  }
  f.remove();
  return out;
};

const out = {};
try {
  for (const start of [chrome, firefox, webkit]) {
    const b = await start(server);
    await b.open(`${server.base}/lab`);
    const r = await b.run(boxes, N);
    if (!Array.isArray(r)) throw new Error(`${b.name}: ${r}`);
    out[b.name] = r;
    console.log(b.version, "boxes per copy:", r.map((x) => JSON.stringify(x).split("[").length - 1).join(" "));
    await b.stop();
  }
} finally { server.stop(); }
const all = Object.values(out).map((r) => JSON.stringify(r));
console.log("the same in all three:", all.every((s) => s === all[0]) ? "yes" : "NO");
fs.writeFileSync(path.join(here, "boxes.json"), JSON.stringify(out) + "\n");
