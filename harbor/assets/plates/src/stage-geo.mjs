// The one stage of this film, in screen pixels: a quay with the four files of beacon at the
// left, the harbour master's ledger at the right. Every frame from 04 to 21 takes its places
// from here, so a crate or a row can never sit somewhere else in another frame. The plates are
// mounted at 0,0 and full size: a plate's numbers are the screen's numbers.
//
// Names, digests and sizes are read from the lab's output, never typed.
import fs from "node:fs";
import { P, rand } from "./lib.mjs";

const out = fs.readFileSync(new URL("../../../lab/out.txt", import.meta.url), "utf8");
const full = Object.fromEntries([...out.matchAll(/^ {6}(layer 1|layer 2|settings|list)\s+sha256:([0-9a-f]{64})$/gm)].map((m) => [m[1], m[2]]));
const size = Object.fromEntries([...out.matchAll(/^ {3}(layer 1|layer 2|settings|list)\s+([\d,]+) bytes/gm)].map((m) => [m[1], Number(m[2].replace(/,/g, ""))]));

/** The top of the quay: every crate stands on this line. */
export const DECK = 782;
export const SEAL = { y: 688, r: 40 };
export const TAG = { y: 738, h: 27, w: 144 };

const file = (key, name, x, w, h) => ({ key, name, digest: full[name], short: full[name].slice(0, 12), bytes: size[name], x, w, h, cx: x + w / 2, top: DECK - h });
export const FILES = [file("c1", "layer 1", 130, 260, 230), file("c2", "layer 2", 436, 172, 156), file("c3", "settings", 640, 172, 156), file("c4", "list", 844, 172, 156)];
export const TOTAL = FILES.reduce((s, f) => s + f.bytes, 0);
export const LINK = 71; // one link file on the disk, in bytes (lab/out.txt: 4 links of 284)
if (FILES.some((f) => f.digest?.length !== 64 || !f.bytes)) throw new Error("lab/out.txt does not give all four files");

/** The ledger: one open page. Rows are files, and each project has a column for its claims. */
export const BOOK = { x: 1080, y: 336, w: 720, h: 440 };
export const ROW = { top: 410, h: 44 };
export const rowY = (i) => ROW.top + ROW.h * i + ROW.h / 2;
export const COL = { file: 1118, bytes: 1440, dev: { x0: 1456, x1: 1620 }, release: { x0: 1622, x1: 1786 } };
export const SUM_Y = ROW.top + ROW.h * 4; // the double rule above the sums

/** A claim's line: from its place in the ledger, left along the row, then down to the crate. */
export function strand(i, project) {
  const f = FILES[i], rel = project === "release", y = rowY(i) + (rel ? 16 : 10.5), x = f.cx + (rel ? 4 : -4);
  const from = (rel ? COL.release.x0 : COL.dev.x0) + 22, r = 12;
  return `M${P(from, rowY(i) - 5)}V${y - 4}Q${P(from, y)} ${P(from - 4, y)}H${x + r}Q${P(x, y)} ${P(x, y + r)}V${SEAL.y - SEAL.r - 5}`;
}
/** Where a claim's dot stands in the ledger. */
export const claimAt = (i, project) => [(project === "release" ? COL.release.x0 : COL.dev.x0) + 22, rowY(i) - 6];

/** A file's seal, drawn from its digest: 16 petals round a ring, one for every four digits, each
 *  as long as its four digits are large. The same bytes always give the same seal. */
export function sealArt(cx, cy, r, digest) {
  const r0 = r * 0.15, at = (q, a) => P(cx + q * Math.cos(a), cy + q * Math.sin(a));
  let edge = "";
  const petals = Array.from({ length: 16 }, (_, i) => {
    const a = -Math.PI / 2 + (i / 16) * Math.PI * 2, v = parseInt(digest.slice(i * 4, i * 4 + 4), 16) / 65535;
    const q = r0 + (v * 0.62 + 0.07) * r, m = r0 + (q - r0) * 0.55, b = 0.2 * (1.25 - 0.45 * v);
    return `M${at(r0, a)}Q${at(m, a - b)} ${at(q, a)}Q${at(m, a + b)} ${at(r0, a)}Z`;
  });
  for (let i = 0; i < 96; i++) {
    const a = (i / 96) * Math.PI * 2;
    edge += `${i ? "L" : "M"}${at(r * (1 + 0.018 * Math.sin(5 * a + 1) + 0.014 * Math.sin(9 * a + 2.2)), a)}`;
  }
  return { petals, edge: edge + "Z", r0, ring: r * 0.88 };
}

/** One crate, engraved: an oblique box of planks with its seal and the first digits of its name. */
export function crateArt(f, { dx = 0, dy = 0, blank = false } = {}) {
  const x = f.x + dx, y = f.top + dy, { w, h } = f, D = 18, U = 14, b = y + h, m = 15;
  const L = (d, sw, cls = "") => `<path${cls ? ` class="${cls}"` : ""} stroke-width="${sw}" d="${d}"/>`;
  const quad = (a) => a.map((p, i) => `${i ? "L" : "M"}${P(...p)}`).join("") + "Z";
  let planks = "", grain = "", side = "", top = "";
  const n = Math.round((h - 2 * m) / 25), ph = (h - 2 * m) / n;
  for (let i = 1; i < n; i++) planks += `M${P(x + m, y + m + ph * i)}H${x + w - m}`;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < Math.round(w / 46); j++) {
      const s = i * 13 + j * 7 + f.w, gx = x + m + 6 + rand(s, 1) * (w - 2 * m - 60), gy = y + m + ph * (i + 0.25 + 0.5 * rand(s, 2)), gl = 18 + rand(s, 3) * 34;
      grain += `M${P(gx, gy)}Q${P(gx + gl / 2, gy + (rand(s, 4) - 0.5) * 5)} ${P(Math.min(gx + gl, x + w - m - 3), gy)}`;
    }
  for (let t = 9; t < h + U - 2; t += 7) {
    const y0 = Math.min(b, y + t), x0 = x + w + (y0 === b ? Math.min(D, (y + t - b) * (D / U)) : 0);
    const yr = Math.max(y - U, y + t - U - 6), yy = y0 - (x0 - x - w) * (U / D);
    side += `M${P(x0, yy)}L${P(x + w + D, Math.min(yr, b - U))}`;
  }
  for (const t of [0.36, 0.7]) top += `M${P(x + D * t, y - U * t)}H${x + w + D * t}`;
  const nail = [[7.5, 7.5], [w - 7.5, 7.5], [7.5, h - 7.5], [w - 7.5, h - 7.5], [7.5, h / 2], [w - 7.5, h / 2]].map(([a, c]) => `<circle stroke-width="1.2" cx="${x + a}" cy="${y + c}" r="1.9"/>`).join("");
  const cx = x + w / 2, sy = SEAL.y + dy, s = blank ? null : sealArt(cx, sy, SEAL.r, f.digest);
  const body = [
    L(quad([[x, y], [x + D, y - U], [x + w + D, y - U], [x + w, y]]), 2.2, "top"),
    L(quad([[x + w, y], [x + w + D, y - U], [x + w + D, b - U], [x + w, b]]), 2.2, "side"),
    L(quad([[x, y], [x + w, y], [x + w, b], [x, b]]), 2.6, "front"),
    L(`M${P(x + m, y + m)}H${x + w - m}V${b - m}H${x + m}Z`, 1.6),
    L(`M${P(x, y)}L${P(x + m, y + m)}M${P(x + w, y)}L${P(x + w - m, y + m)}M${P(x, b)}L${P(x + m, b - m)}M${P(x + w, b)}L${P(x + w - m, b - m)}`, 1.2),
    L(planks, 1.3), L(grain, 0.8), L(side, 0.9), L(top, 1), nail,
  ].join("\n");
  const ty = TAG.y + dy;
  const seal = [
    s ? L(s.edge, 2.2, "wax") : `<circle class="wax" stroke-width="2.2" cx="${cx}" cy="${sy}" r="${SEAL.r}"/>`,
    `<circle stroke-width="1" cx="${cx}" cy="${sy}" r="${SEAL.r * 0.88}"/>`,
    s ? `<path class="petals" stroke-width="0.8" d="${s.petals.join("")}"/>` : "",
  ].join("\n");
  const tag = `<rect class="tagbox" stroke-width="1.6" x="${cx - TAG.w / 2}" y="${ty}" width="${TAG.w}" height="${TAG.h}" rx="3"/>\n<text x="${cx}" y="${ty + 20}" text-anchor="middle" font-size="18" letter-spacing="0" font-weight="500" class="mono" font-family="JetBrains Mono, ui-monospace, monospace" fill="currentColor">${blank ? "" : f.short}</text>`;
  return { body, seal, tag };
}

/** An image before it is sent: one parcel tied with string (frame 02). */
export const PARCEL = { w: 150, h: 96 };
/** A parcel standing on y, its left edge at x. */
export function parcel(x, y, name = "") {
  const { w, h } = PARCEL, t = y - h, cx = x + w / 2, D = 12, U = 9;
  return [
    `<path class="top" stroke-width="2" d="M${P(x, t)}L${P(x + D, t - U)}H${x + w + D}L${P(x + w, t)}Z"/>`,
    `<path class="side" stroke-width="2" d="M${P(x + w, t)}L${P(x + w + D, t - U)}V${y - U}L${P(x + w, y)}Z"/>`,
    `<path class="front" stroke-width="2.4" d="M${P(x, t)}H${x + w}V${y}H${x}Z"/>`,
    `<path stroke-width="1.3" d="M${cx - 3},${t}V${y}M${cx + 3},${t}V${y}M${x},${t + 34}H${x + w}M${x},${t + 40}H${x + w}M${P(cx - 3, t)}L${P(cx + D - 3, t - U)}M${P(cx + 3, t)}L${P(cx + D + 3, t - U)}"/>`,
    `<path stroke-width="1.8" d="M${cx},${t + 37}C${cx - 30},${t + 14} ${cx - 34},${t + 34} ${cx},${t + 37}C${cx + 30},${t + 14} ${cx + 34},${t + 34} ${cx},${t + 37}M${cx},${t + 37}L${cx - 15},${t + 52}M${cx},${t + 37}L${cx + 15},${t + 52}"/>`,
    `<rect class="tagbox" stroke-width="1.6" x="${cx - 63}" y="${y - 44}" width="126" height="29" rx="3"/>`,
    name ? `<text x="${cx}" y="${y - 23}" text-anchor="middle" font-size="19" letter-spacing="0" font-weight="500" class="mono" font-family="JetBrains Mono, ui-monospace, monospace" fill="currentColor">${name}</text>` : "",
  ].join("\n");
}
