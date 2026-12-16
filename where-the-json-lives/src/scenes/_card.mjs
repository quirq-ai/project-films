// The one record of the film, as the one card of the film: tag 1042, character for character as
// lab/make.py writes it (lab/out.txt, step 1), and what the two programs add to it.

export const REC = ["{", '  "tag": 1042,', '  "what": "umbrella",', '  "colour": "blue",', '  "found": "tram 4",', '  "day": "2026-01-19",', '  "shelf": 3,', '  "handle": "wooden"', "}"];
export const TROMBONE = ["{", '  "tag": 1043,', '  "what": "trombone",', '  "colour": "brass",', '  "found": "platform 2",', '  "day": "2026-01-19",', '  "shelf": 9,', '  "case": "one latch broken"', "}"];
export const CLAIMED = '  "claimed": "2026-12-16"', SEEN = '  "seen": "2026-12-16"';
/** The record with more facts after the last one. */
export const plus = (...more) => [...REC.slice(0, 7), ...[REC[7], ...more].map((l, i, all) => (i < all.length - 1 ? l.replace(/,?$/, ",") : l)), "}"];

const OVER = " data-layout-allow-overlap";
const q = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** One line: the name of the fact, then the fact. */
const ln = (t, o = "") => {
  const m = t.match(/^(\s*)("[^"]+")(: )(.*)$/);
  return m ? `${m[1]}<b${o}>${q(m[2])}</b>${m[3]}<i${o}>${q(m[4])}</i>` : q(t);
};
export const cardCss = (sc) => `
${sc} .rec { position: absolute; background: var(--surface); border: 2.2px solid var(--ink); border-radius: 7px; box-shadow: 0 2px 5px rgba(28,27,24,.07), 0 26px 50px -26px rgba(28,27,24,.42); }
${sc} .rec .rl { position: relative; white-space: pre; font-family: "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); }
${sc} .rec .rl b { font-weight: 500; color: var(--ink); } ${sc} .rec .rl i { font-style: normal; font-weight: 400; color: var(--ink2); }
${sc} .rec .rl.hot b, ${sc} .rec .rl.hot i { color: var(--link); font-weight: 600; }
${sc} .rec .rl.inkl b, ${sc} .rec .rl.inkl i { color: var(--ink); font-weight: 600; }
${sc} .rec .rl u { position: absolute; left: 2ch; bottom: 2px; height: 2.6px; background: var(--link); transform-origin: 0 50%; }
${sc} .rec .rl s { position: absolute; left: -8px; right: -8px; top: 1px; bottom: 1px; border-radius: 4px; background: color-mix(in oklab, var(--link) 15%, transparent); text-decoration: none; }
`;
/** A card. o: { x, y, w, font, lh, pad, lines, hot: [line numbers in blue], ink: [in strong ink], u: [line numbers whose name gets an underline], s: true for a reading bar behind each line, under: true if another card lies on top of it, cls } */
export const card = (id, { x, y, w, font = 22, lh = 32, pad = [20, 24], lines = REC, hot = [], ink = [], u = [], s = false, under = false, cls = "", style = "" }) =>
  `<div class="rec ${cls}" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;padding:${pad[0]}px ${pad[1]}px;${style}">${lines.map((t, i) => {
    const name = (t.match(/"[^"]+"/) ?? [""])[0];
    return `<div class="rl${hot.includes(i) ? " hot" : ""}${ink.includes(i) ? " inkl" : ""}" id="${id}-l${i}" style="font-size:${font}px;line-height:${lh}px;height:${lh}px">${s ? `<s id="${id}-s${i}"></s>` : ""}<span id="${id}-t${i}"${under ? OVER : ""}>${ln(t, under ? OVER : "")}</span>${u.includes(i) ? `<u id="${id}-u${i}" style="width:${name.length}ch"></u>` : ""}</div>`;
  }).join("")}</div>`;
export const cardH = (lines, { lh = 32, pad = [20, 24] } = {}) => lines.length * lh + 2 * pad[0] + 4.4;
