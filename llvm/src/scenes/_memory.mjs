// The nine trips, as frames 09 and 10 draw them: where each one goes in the cabinet (memory.mjs),
// which way the value travels, and what it is when the fifth number is added (1 + 2 + 3 + 4 = 10
// so far, so s goes from 10 to 15 and i from 4 to 5; the numbers are 1 to 1,000).
import { TRIPS } from "./_lab.mjs";
import { CAB, DRAWERS, FIFTH, MOUNT } from "../../assets/plates/src/memory-geo.mjs";

export const M = { ...MOUNT, w: 1600 * MOUNT.s, h: 1000 * MOUNT.s };
const sx = (x) => +(M.x + x * M.s).toFixed(1), sy = (y) => +(M.y + y * M.s).toFixed(1);
export const LEFT = sx(CAB.x) - 8; // where the lanes reach the cabinet

const to = { "%i": "i", "%n.addr": "n", "%a.addr": "a", "%s": "s", "%arrayidx": "number" };
const value = { i: ["4", "4", "4", "5"], n: ["1000"], a: ["start"], s: ["10", "15"], number: ["5"] };
const seen = {};
export const LANES = TRIPS.map((t, k) => {
  const home = to[t.line.match(/ptr (%[\w.]+)$/)[1]], n = (seen[home] = (seen[home] ?? -1) + 1);
  return { k, line: t.line, home, n, store: t.line.startsWith("store"), value: value[home][n], number: t.number };
});
for (const l of LANES) if (!l.value || l.number !== (l.home === "number")) throw new Error("_memory.mjs: trip " + l.k);

/** Where lane l ends: each drawer takes its lanes side by side; the number's lane runs to its box. */
export const end = (l) => {
  const d = DRAWERS.find((q) => q.id === l.home), many = LANES.filter((q) => q.home === l.home).length;
  return d ? sy(d.y + d.h / 2) + (l.n - (many - 1) / 2) * 15 : sy(FIFTH.y - 20);
};
/** The lane from (x, y) beside a row to the cabinet, with an arrow where the value arrives. */
export const lane = (l, x, y) => {
  const e = end(l), m = (x + LEFT) / 2, bend = `M${x} ${y.toFixed(1)}C${m} ${y.toFixed(1)} ${m} ${e.toFixed(1)} `;
  if (l.home === "number") {
    const bx = sx(FIFTH.x + FIFTH.w / 2);
    return { d: `${bend}${LEFT} ${e.toFixed(1)}H${bx - 10}Q${bx} ${e.toFixed(1)} ${bx} ${(e + 10).toFixed(1)}V${sy(FIFTH.y) - 3}`, head: `M${x + 12} ${(y - 7).toFixed(1)}L${x} ${y.toFixed(1)}L${x + 12} ${(y + 7).toFixed(1)}` };
  }
  return { d: `${bend}${LEFT} ${e.toFixed(1)}`, head: l.store ? `M${LEFT - 12} ${(e - 7).toFixed(1)}L${LEFT} ${e.toFixed(1)}L${LEFT - 12} ${(e + 7).toFixed(1)}` : `M${x + 12} ${(y - 7).toFixed(1)}L${x} ${y.toFixed(1)}L${x + 12} ${(y + 7).toFixed(1)}` };
};
/** What the four drawers hold before and after the fifth number, over the plate. */
export const valuesCss = (sc) => `
${sc} .vl { position: absolute; left: ${sx(1380)}px; width: ${sx(1466) - sx(1380)}px; text-align: right; font: 600 27px/34px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
`;
export const valuesHtml = (p) => DRAWERS.map((d) => {
  const t = sy(d.y + d.h / 2) - 17, v = { a: ["↓"], n: ["1000"], s: ["10", "15"], i: ["4", "5"] }[d.id];
  return v.map((q, j) => `<div class="vl" id="${p}-v${d.id}${j}" style="top:${t}px"${v.length > 1 ? " data-layout-allow-overlap" : ""}>${q}</div>`).join("");
}).join("");
