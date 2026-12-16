// The stage: how the film's sheets are coloured, the line with the key, and the parts of the wide sheet.
// Ink is what is built. What is only proposed is blue and dashed, in every frame.
import { at } from "../../assets/plates/src/kit.mjs";
import { mark, markAt } from "../../assets/plates/src/parts.mjs";
import { BOOK } from "../../assets/plates/src/market-geo.mjs";
import { boardCss, dress } from "./_board.mjs";

export const sheetCss = (sc) => `
${sc} .plate-svg .K { color: var(--ink); }
${sc} .plate-svg .bg { fill: var(--bg); }
${sc} .plate-svg .pa { fill: var(--surface); }
${sc} .plate-svg .s1 { fill: color-mix(in oklab, var(--ink) 5%, var(--bg)); }
${sc} .plate-svg .s2 { fill: color-mix(in oklab, var(--ink) 16%, var(--bg)); }
${sc} .plate-svg .s3 { fill: color-mix(in oklab, var(--ink) 46%, var(--bg)); }
${sc} .plate-svg .k { fill: currentColor; }
${sc} .plate-svg .no { stroke: none; }
${sc} .plate-svg .thin { color: var(--con); stroke: var(--con); }
${sc} .plate-svg text { fill: currentColor; stroke: none; }
${sc} .plate-svg .serif { font-family: var(--serif); font-weight: var(--serif-w); }
${sc} .plate-svg .glow { fill: color-mix(in oklab, var(--surface) calc(100% - var(--night) * 100%), color-mix(in oklab, var(--ink) 13%, var(--bg))); }
${sc} .plate-svg .bulb { fill: color-mix(in oklab, var(--surface) calc(var(--lit, 1) * 100%), color-mix(in oklab, var(--ink) 42%, var(--bg))); }
${sc} .plate-svg .K-hall, ${sc} .plate-svg .K-cords, ${sc} .plate-svg .K-bulbs, ${sc} .plate-svg .pr { color: var(--link); }
${sc} .plate-svg .lite { fill: color-mix(in oklab, var(--link) calc(var(--bulbs, 0) * 100%), var(--bg)); }
${boardCss(sc)}
${sc} .own { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
${sc} .own .hd { stroke: var(--ink); }
${sc} .ttl { position: absolute; left: 118px; top: 200px; font: var(--display-w) 56px/1.04 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .sm { position: absolute; font: 400 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
${sc} .say { position: absolute; font: italic var(--serif-w) 30px/1.16 var(--serif); color: var(--ink2); white-space: nowrap; }
${sc} .say.c, ${sc} .sm.c { transform: none; text-align: center; }
${sc} .b { color: var(--link); }
${sc} .fig { white-space: nowrap; }
${sc} .fig .ky { display: inline-flex; align-items: center; gap: 12px; margin-left: 32px; color: var(--ink2); }
${sc} .fig .ky.p { margin-left: 18px; color: var(--link); }
${sc} .fig .ky svg { width: 44px; height: 8px; overflow: visible; }
${sc} .fig .ky path { stroke: currentColor; stroke-width: 3; fill: none; stroke-linecap: round; }
`;

/** The line over a frame, and from frame 06 on the key: what is built, and what is only proposed. */
export const KEY = `<span class="ky"><svg viewBox="0 0 44 8"><path d="M1 4H43"/></svg>BUILT</span><span class="ky p"><svg viewBox="0 0 44 8"><path d="M1 4H11M17 4H27M33 4H43"/></svg>PROPOSED</span>`;
export const fig = (ctx, n, title, key = true) => `<div class="fig"><span>FIG. ${n}</span><i></i><span>${ctx.esc(title)}</span>${key ? KEY : ""}</div>`;

/** The parts of a sheet, by name. */
export const partsOf = (ctx, plate) => Object.fromEntries([...ctx.plate(plate).matchAll(/<g class="K K-([\w-]+)">\n[\s\S]*?\n<\/g>(?=\n<g class="K K-|\n<\/svg>)/g)].map((m) => [m[1], m[0]]));
/** A drawing made of named parts and of things of the scene's own, in painting order. */
export function stage(ctx, plate, id, list, more = "") {
  const have = partsOf(ctx, plate);
  const body = list.flat(9).map((x) => { if (x.startsWith("<")) return dress(x); if (!have[x]) throw new Error(`no part "${x}" on ${plate}`); return have[x]; }).join("\n");
  return `<svg class="plate-svg own" id="${id}" viewBox="0 0 1920 1080" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"${more}>${body}</svg>`;
}
/** The states in the small book: one mark a row, filled for done, half for in progress, empty for waiting. */
export const bookMarks = (id, states) => `<g class="K" id="${id}">${[...states].map((c, i) => `<g id="${id}${i}">${mark(at(BOOK.x, BOOK.y), ...markAt(i), 4.4, c).join("")}</g>`).join("")}</g>`;
export const BENCHES = (n) => [`cone-${n}`, `rays-${n}`, `desk-${n}`, `sheet-${n}`, `art-${n}`, `lamp-${n}`];
export const WORKSHOP = ["workshop", ...BENCHES("poster"), ...BENCHES("map"), ...BENCHES("letters")];
export const OFFICE = ["cone-book", "office", "stand", "book", "rows", "book-lamp", "chain", "pen"];
