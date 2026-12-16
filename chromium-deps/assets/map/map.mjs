// The map of Chrome: every C and C++ file that Chromium's Linux builder made on 11 Dec 2026, one
// mark each, in the same place in every frame that shows it (08, 12, 15). A plot is a folder.
//
//   node assets/map/map.mjs
//
// Reads two public build logs (lab/records.py names the builds; the logs are kept in
// .hyperframes/research, outside the film) and draws, once, in plain PNG:
//   base-day, base-night   all 82,000 marks
//   lit                    the 106 files compiled on 3 Dec, for the new PDFium
//   burn-00 ... burn-NN    the 73,418 compiled on 11 Dec, in the order they were finished
//   burnt                  all of those at once
// and map.json: where the plots, their names and the 106 are.

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const logs = path.resolve(here, "../../.hyperframes/research");
const KINDS = new Set(["CXX", "CC", "OBJCXX", "OBJC"]);
const seconds = (s) => { const m = /^(?:(\d+)m)?([\d.]+)s$/.exec(s); return m ? Number(m[1] ?? 0) * 60 + Number(m[2]) : 0; };

/** Files looked up, found on the shelf, and when each was finished. */
function read(name) {
  const all = new Set(), hit = new Set(), done = new Map();
  for (const l of fs.readFileSync(path.join(logs, name), "utf8").split("\n")) {
    const m = /^\[\d+\/\d+\]\s+(\S+) (\S) (\S+) (.*)$/.exec(l);
    if (!m || !KINDS.has(m[3])) continue;
    if (m[2] === "S") all.add(m[4]);
    else if (m[2] === "c") hit.add(m[4]);
    else if (m[2] === "F") done.set(m[4], seconds(m[1]));
  }
  return { all, hit, done };
}
const dec11 = read("compile-linux-8955669.txt"), dec3 = read("compile-linux-8897834.txt");
const ran3 = [...dec3.all].filter((o) => !dec3.hit.has(o));
const ran11 = [...dec11.all].filter((o) => !dec11.hit.has(o));
if (dec11.all.size !== 82000 || ran11.length !== 73418 || ran3.length !== 106) throw new Error("the logs do not give the film's numbers");
for (const o of ran3) if (!dec11.all.has(o)) throw new Error("not on the map: " + o);

// ---------------------------------------------------------------- the plots
const strip = (o) => o.replace(/^(?:[\w.+-]+\/)?obj\//, "");
const home = (o) => strip(o).split("/").slice(0, o.includes("third_party/") ? 2 : 1).join("/");
const by = new Map();
for (const o of [...dec11.all].sort((a, b) => (strip(a) < strip(b) ? -1 : 1))) by.set(home(o), [...(by.get(home(o)) ?? []), o].length > 1 ? (by.get(home(o)).push(o), by.get(home(o))) : [o]);
const SMALL = 52; // folders with fewer files share the last plot
let plots = [], rest = [];
for (const [k, v] of by) (v.length < SMALL ? rest.push(...v) : plots.push({ k, files: v }));
plots.sort((a, b) => b.files.length - a.files.length);
plots.push({ k: "the rest", files: rest });

const P = 3, M = 2; // the pitch and the side of a mark, in px
export const MAP = { x: 120, y: 342, w: 1680, h: 534 };
const GAP = 4, HEAD = 21;
const NAMED = 1100; // folders this big carry their name in a strip of their own

// A squarified treemap in descending order; each plot asks for its marks, its gap and its name.
// the side of a square plot of marks, and room for a last row that is not full
const side = (p) => Math.sqrt(p.files.length) * P;
const need = (p, f) => (p.files.length * P * P + (p.files.length >= NAMED ? HEAD * side(p) : 0) + GAP * 2 * side(p) + P * 0.9 * side(p)) * f + 110;
function layout(f) {
  const items = plots.map((p) => ({ p, a: need(p, f) }));
  const total = items.reduce((s, i) => s + i.a, 0), k = (MAP.w * MAP.h) / total;
  items.forEach((i) => (i.a *= k));
  let x = 0, y = 0, w = MAP.w, h = MAP.h, i = 0;
  const out = [];
  while (i < items.length) {
    const side = Math.min(w, h);
    let row = [], sum = 0, best = Infinity;
    for (let j = i; j < items.length; j++) {
      const s = sum + items[j].a, r = [...row, items[j]];
      const worst = Math.max(...r.map((q) => Math.max((side * side * q.a) / (s * s), (s * s) / (side * side * q.a))));
      if (worst > best) break;
      best = worst; row = r; sum = s;
    }
    const t = sum / side;
    let at = 0;
    for (const q of row) {
      const l = q.a / t;
      out.push(w >= h ? { p: q.p, x, y: y + at, w: t, h: l } : { p: q.p, x: x + at, y, w: l, h: t });
      at += l;
    }
    if (w >= h) { x += t; w -= t; } else { y += t; h -= t; }
    i += row.length;
  }
  return out;
}
const boxes = layout(1);
let over = 0;
const placed = boxes.map(({ p, x, y, w, h }) => {
  const x0 = Math.round(x / P) * P, y0 = Math.round(y / P) * P;
  const x1 = Math.round((x + w) / P) * P, y1 = Math.round((y + h) / P) * P;
  const head = p.files.length >= NAMED ? HEAD - 1 : 0;
  const cols = Math.floor((x1 - x0 - GAP) / P), room = Math.floor((y1 - y0 - GAP - head) / P);
  const rows = Math.ceil(p.files.length / cols);
  if (rows > room) { over++; console.log("too tight:", p.k, p.files.length, `${cols} x ${room}`, "needs", rows); }
  return { k: p.k, n: p.files.length, files: p.files, x: x0, y: y0, w: cols * P - 1, h: head + rows * P - 1, head, cols };
});
console.log(`${plots.length} plots, ${placed.reduce((s, p) => s + p.n, 0).toLocaleString()} marks, ${over} too tight`);

const at = new Map();
for (const p of placed) p.files.forEach((o, i) => at.set(o, [p.x + (i % p.cols) * P, p.y + p.head + Math.floor(i / p.cols) * P]));

// ---------------------------------------------------------------- the pictures
const crcT = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (b) => { let c = 0xffffffff; for (const v of b) c = crcT[(c ^ v) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (t, d) => { const b = Buffer.concat([Buffer.from(t), d]), o = Buffer.alloc(d.length + 12); o.writeUInt32BE(d.length); b.copy(o, 4); o.writeUInt32BE(crc(b), d.length + 8); return o; };
/** A picture of marks in one colour on nothing: two palette entries, one bit a pixel. */
function png(name, files, rgb, side = M, w = MAP.w, h = MAP.h) {
  const row = Math.ceil(w / 8), raw = Buffer.alloc((row + 1) * h), off = Math.floor((side - M) / 2);
  for (const o of files) {
    const [x, y] = at.get(o);
    for (let j = 0; j < side; j++) for (let i = 0; i < side; i++) {
      const px = x + i - off, py = y + j - off;
      if (px >= 0 && py >= 0 && px < w && py < h) raw[py * (row + 1) + 1 + (px >> 3)] |= 128 >> (px & 7);
    }
  }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w); ihdr.writeUInt32BE(h, 4); ihdr.set([1, 3, 0, 0, 0], 8);
  const b = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("PLTE", Buffer.from([...rgb, ...rgb])), chunk("tRNS", Buffer.from([0, 255])), chunk("IDAT", zlib.deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
  fs.writeFileSync(path.join(here, name + ".png"), b);
  return b.length;
}
const DAY = [28, 27, 24], NIGHT = [236, 234, 227], BLUE = [42, 82, 196], BLUE_NIGHT = [157, 182, 255];
let kb = png("base-day", dec11.all, DAY) + png("base-night", dec11.all, NIGHT) + png("lit", ran3, BLUE, 4);
for (const f of fs.readdirSync(here)) if (/^burn-\d+\.png$/.test(f)) fs.rmSync(path.join(here, f));
const SLICES = 24, T0 = Math.min(...ran11.map((o) => dec11.done.get(o))), T1 = Math.max(...ran11.map((o) => dec11.done.get(o)));
const slices = Array.from({ length: SLICES }, () => []);
for (const o of ran11) slices[Math.min(SLICES - 1, Math.floor(((dec11.done.get(o) - T0) / (T1 - T0)) * SLICES))].push(o);
slices.forEach((s, i) => (kb += png("burn-" + String(i).padStart(2, "0"), s, BLUE_NIGHT)));
kb += png("burnt", ran11, BLUE_NIGHT);
console.log(`burn: ${T0.toFixed(1)} s to ${T1.toFixed(1)} s of the build, ${slices.map((s) => s.length).join(" ")}; ${(kb / 1024).toFixed(0)} KB in all`);

const pdf = placed.find((p) => p.k === "third_party/pdfium");
const lit = ran3.map((o) => ({ o: strip(o), at: at.get(o) }));
fs.writeFileSync(path.join(here, "map.json"), JSON.stringify({
  ...MAP, pitch: P, mark: M, slices: slices.map((s) => s.length), burn: [+T0.toFixed(1), +T1.toFixed(1)],
  plots: placed.map(({ k, n, x, y, w, h, head }) => ({ k: k.replace(/^third_party\//, "").replace(/^(net|buildtools)\/third_party$/, "$1 (others')"), n, x, y, w, h, head })),
  lit: lit.filter((l) => !l.o.startsWith("third_party/pdfium/")).map((l) => [l.o, ...l.at]),
  pdfium: { x: pdf.x, y: pdf.y, w: pdf.w, h: pdf.h, head: pdf.head, n: pdf.n, lit: lit.filter((l) => l.o.startsWith("third_party/pdfium/")).map((l) => l.at) },
}, null, 1));
