// The stage every frame from 04 to 21 is played on: the quay with the four crates at the left
// (the disk), the ledger at the right (the database). Places come from stage-geo.mjs, so they
// are the same in every frame. Blue is kept for one thing: a project's claim on a file.
import { BOOK, COL, DECK, FILES, LINK, ROW, SUM_Y, TOTAL, claimAt, rowY, strand } from "../../assets/plates/src/stage-geo.mjs";
export { BOOK, COL, DECK, FILES, LINK, ROW, SUM_Y, TOTAL, claimAt, rowY, strand };

/** 49675604 -> 49,675,604 */
export const n = (v) => v.toLocaleString("en-US");
/** The line that goes on every frame with a number from the lab. */
export const MODEL = "MODEL RUN · HARBOR'S OWN TABLES AND SQL";

export const stageCss = (sc) => `
#hud-val { color: var(--ink); }
${sc} .st { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; }
${sc} .plate-svg .K, ${sc} .crate { color: var(--ink); }
${sc} svg .front { fill: color-mix(in oklab, var(--ink) 4%, var(--bg)); }
${sc} svg .top { fill: var(--bg); }
${sc} svg .side { fill: color-mix(in oklab, var(--ink) 11%, var(--bg)); }
${sc} svg .wax, ${sc} svg .tagbox { fill: var(--surface); }
${sc} svg .petals { fill: color-mix(in oklab, var(--ink) 88%, var(--surface)); }
${sc} .ttl { position: absolute; left: 118px; top: 194px; font: var(--display-w) 56px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .hd { position: absolute; top: 300px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink2); white-space: nowrap; }
${sc} .hd.disk { left: 120px; }
${sc} .hd.db { left: ${BOOK.x}px; }
${sc} .has { position: absolute; left: 320px; top: 300px; font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: .4px; color: var(--ink2); white-space: nowrap; }
${sc} .lb { position: absolute; top: ${DECK + 38}px; text-align: center; white-space: nowrap; font: 400 18px/1 "JetBrains Mono", monospace; color: var(--ink); }
${sc} .lb b { display: block; font-weight: 500; letter-spacing: 2px; text-transform: uppercase; }
${sc} .lb span { display: block; margin-top: 9px; color: var(--ink2); }
${sc} .note { position: absolute; font: italic var(--serif-w) 26px/1.28 var(--serif); color: var(--ink2); }
${sc} .tr { position: absolute; left: ${BOOK.x}px; top: 206px; width: 720px; }
`;

export const bookCss = (sc) => `
${sc} .page { position: absolute; left: ${BOOK.x}px; top: ${BOOK.y}px; width: ${BOOK.w}px; height: ${BOOK.h}px; background: var(--surface); }
${sc} .plate-ledger .L-det { color: var(--ink2); }
${sc} .cords { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; }
${sc} .cords path { stroke: var(--link); stroke-width: 2.4; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
${sc} .cords circle { fill: var(--link); stroke: none; }
${sc} .pj { position: absolute; top: ${BOOK.y + 12}px; text-align: center; font: var(--display-w) 34px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .im { position: absolute; top: ${BOOK.y + 50}px; text-align: center; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 0; color: var(--ink); white-space: nowrap; }
${sc} .im u { position: absolute; left: -6px; right: -6px; top: 8px; height: 2.4px; background: var(--ink); transform-origin: 0 50%; }
${sc} .im > span { position: relative; display: inline-block; }
${sc} .th { position: absolute; top: ${BOOK.y + 50}px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
${sc} .fd, ${sc} .fb { position: absolute; font: 500 20px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
${sc} .fb { font-weight: 400; color: var(--ink2); text-align: right; width: 140px; left: ${COL.bytes - 140}px; }
${sc} .fd { left: ${COL.file}px; }
${sc} .us { position: absolute; font: italic var(--serif-w) 29px/1 var(--serif); color: var(--link); white-space: nowrap; }
${sc} .sl { position: absolute; left: ${COL.file}px; top: ${SUM_Y + 23}px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
${sc} .sm { position: absolute; top: ${SUM_Y + 20}px; text-align: center; font: 600 22px/1 "JetBrains Mono", monospace; font-variant-numeric: tabular-nums; color: var(--ink); white-space: nowrap; }
${sc} .rows { position: absolute; right: ${1920 - (BOOK.x + BOOK.w - 22)}px; top: ${BOOK.y + BOOK.h - 62}px; display: flex; align-items: baseline; gap: 12px; white-space: nowrap; }
${sc} .rows b { font: var(--display-w) 50px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
${sc} .rows span { font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); }
${sc} .foot { position: absolute; left: ${COL.file}px; top: ${SUM_Y + 80}px; width: 660px; font: 400 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 0; color: var(--ink2); }
`;

/** The quay alone, with no crate in its markup (hidden text would still count in the check). */
export const bareQuay = (ctx, p) => `<div class="st" id="${p}-quay">${ctx.plate("quay").replace(/<g class="K [\s\S]*(?=<\/svg>)/, "")}</div>`;

/** The disk: the quay and its four crates, with their names and sizes on the wall below. */
export const quay = (ctx, p, { labels = true, has = "4 files + 4 links of 71 bytes", head = true } = {}) => `<div class="st" id="${p}-quay">${ctx.plate("quay")}</div>
${head ? `<div class="hd disk" id="${p}-hdisk">ON THE DISK</div>` : ""}${has ? `<div class="has" id="${p}-has">${has}</div>` : ""}
${labels ? FILES.map((f, i) => `<div class="lb" id="${p}-lb${i}" style="left:${f.x - 20}px;width:${f.w + 40}px"><b>${f.name}</b><span>${n(f.bytes)} bytes</span></div>`).join("\n") : ""}`;

/** The database: the ledger. dev and release say which columns have an image and its claims. */
export function ledger(ctx, p, { dev = true, release = false, rows = null, sums = true } = {}) {
  const col = (c, s) => `left:${COL[c].x0}px;width:${COL[c].x1 - COL[c].x0}px;${s ?? ""}`;
  const on = { dev, release };
  const pr = ["dev", "release"].filter((c) => on[c]);
  const head = pr.map((c) => `<div class="pj" id="${p}-${c}" style="${col(c)}">${c}</div><div class="im" id="${p}-${c}-im" style="${col(c)}"><span>beacon:1.0<u id="${p}-${c}-x"></u></span></div>`).join("");
  const files = FILES.map((f, i) => `<div class="fd" id="${p}-f${i}" style="top:${rowY(i) - 16}px">${f.short}</div><div class="fb" id="${p}-b${i}" style="top:${rowY(i) - 16}px">${n(f.bytes)}</div>`).join("");
  const uses = pr.map((c) => FILES.map((f, i) => `<div class="us" id="${p}-${c}-u${i}" style="left:${claimAt(i, c)[0] + 18}px;top:${rowY(i) - 21}px">uses</div>`).join("")).join("");
  const cords = pr.map((c) => FILES.map((f, i) => `<path pathLength="100" id="${p}-${c}-s${i}" d="${strand(i, c)}"/><circle id="${p}-${c}-o${i}" cx="${claimAt(i, c)[0]}" cy="${claimAt(i, c)[1]}" r="5.5"/>`).join("")).join("");
  const sum = sums ? `<div class="sl" id="${p}-sl">HARBOR COUNTS, IN BYTES</div>${pr.map((c) => `<div class="sm" id="${p}-${c}-sum" style="${col(c)}">${n(TOTAL)}</div>`).join("")}` : "";
  return `<div class="hd db" id="${p}-hdb">IN THE DATABASE</div>
<div class="page" id="${p}-page"></div><div class="st" id="${p}-book">${ctx.plate("ledger")}</div>
<svg class="cords" id="${p}-cords" viewBox="0 0 1600 1000">${cords}</svg>
<div class="th" id="${p}-th" style="left:${COL.file}px">FILE</div><div class="th" id="${p}-tb" style="left:${COL.bytes - 140}px;width:140px;text-align:right">BYTES</div>
${head}${files}${uses}${sum}
${rows === null ? "" : `<div class="rows" id="${p}-rows"><b id="${p}-rn">${rows}</b><span>ROWS</span></div>`}`;
}
