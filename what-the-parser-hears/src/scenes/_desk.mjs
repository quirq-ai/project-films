// What lies in the band under the stage in more than one frame: the parsers' slips with the counter
// HEARD YOU beside them (07, 09, 13, 16), a program's own window (09, 13, 17, 18), and the two books
// (05, 06).
import { BOOK, EDITION } from "../../assets/plates/src/stage-geo.mjs";
export { BOOK, EDITION };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

// ------------------------------------------------------------------ the counter
export const heardCss = (r) => `
${r} .heard { position: absolute; left: 110px; top: 636px; width: 330px; height: 220px; }
${r} .heard .l { position: absolute; left: 0; top: 0; font: 600 23px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--ink); white-space: nowrap; }
${r} .heard .r { position: absolute; left: 0; top: 36px; width: 320px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
${r} .heard .n { position: absolute; left: -4px; top: 42px; width: 170px; font: var(--display-w) 196px/.9 var(--display); letter-spacing: -8px; color: var(--link); white-space: nowrap; }
${r} .heard .o { position: absolute; left: 178px; top: 128px; font: var(--display-w) 74px/1 var(--display); color: var(--ink); white-space: nowrap; }
`;
/** label: HEARD NORWAY in 07 and 09 (two of those ten get the account wrong), HEARD YOU in 13 and 16. */
export const heard = (p, n, of, label = "HEARD YOU") => `<div class="heard" id="${p}-heard"><div class="l" data-layout-allow-overlap>${label}</div><div class="r"></div><div class="n" id="${p}-n" data-layout-allow-overlap>${n}</div><div class="o">of ${of}</div></div>`;

// ------------------------------------------------------------------ the ten slips (07, 09)
// In the order the lab asked them. Names in plain text.
export const TEN = [
  ["PyYAML", "6.0.3", "false"], ["ruamel.yaml", "0.18.6", "NO"], ["Psych", "3.1.0, Ruby", "false"], ["js-yaml", "4.1.1", "NO"], ["yaml", "2.8.1, JavaScript", "NO"],
  ["YAML::XS", "0.82, Perl", "NO"], ["YAML::PP", "0.026, Perl", "NO"], ["YAML", "1.30, Perl", "NO"], ["Docker Compose", "2.34.0", "NO"], ["kubectl", "1.32.2", "false", "NO"],
];
const SX = 470, SW = 256, SG = 15, SY = [634, 758], SH = 112;
export const slipAt = (i) => ({ x: SX + (i % 5) * (SW + SG), y: SY[Math.floor(i / 5)], w: SW, h: SH });
export const slipsCss = (r) => `
${r} .slip { position: absolute; box-sizing: border-box; background: var(--surface); border: 2px solid var(--ink); border-radius: 4px; box-shadow: 0 14px 24px -18px rgba(28,27,24,.6); }
${r} .slip::before { content: ""; position: absolute; left: 10px; right: 10px; top: 5px; height: 5px; background: radial-gradient(circle, var(--ink) 0 1.7px, transparent 2.2px) 0 50% / 13px 5px repeat-x; opacity: .55; }
${r} .slip .s1 { position: absolute; left: 13px; top: 17px; font: 600 20px/1 "JetBrains Mono", monospace; letter-spacing: -.2px; color: var(--ink); white-space: nowrap; }
${r} .slip .s2 { position: absolute; left: 13px; top: 43px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: -.3px; color: var(--muted); white-space: nowrap; }
${r} .slip .s3 { position: absolute; right: 14px; bottom: 5px; font: italic 500 45px/1.05 var(--serif); color: var(--ink); white-space: nowrap; }
${r} .slip .s3.no { color: var(--link); font-weight: 600; }
${r} .slip.two .s2 { left: auto; right: 13px; top: 20px; } ${r} .slip.two .s3 { left: 13px; right: auto; font-size: 38px; bottom: 3px; } ${r} .slip.two .s3.b { left: 143px; }
${r} .slip .h { position: absolute; left: 14px; top: 42px; font: italic var(--serif-w) 18px/1 var(--serif); color: var(--ink2); white-space: nowrap; } ${r} .slip .h.b { left: 143px; }
${r} .slip .cut { position: absolute; left: 130px; top: 42px; bottom: 0; width: 1.6px; background: var(--ink); transform-origin: 50% 0; }
`;
const says = (id, t, both, cls = "") => `<span class="s3 ${cls}${t === "false" ? " no" : ""}" id="${id}a">${t}</span>${both && t === "false" ? `<span class="s3 ${cls}" id="${id}b" style="opacity:0" data-layout-allow-overlap>NO</span>` : ""}`;
/** Ids: s0 to s9; an answer has its slip's id with an "a", kubectl's second one is s10a. both: where one
 *  says false, the NO it says later is there too, hidden (an id with a "b"). */
export const tenSlips = (p, both = false) => TEN.map(([name, ver, one, two], i) => {
  const at = slipAt(i), id = `${p}-s${i}`;
  return `<div class="slip${two ? " two" : ""}" id="${id}" style="left:${at.x}px;top:${at.y}px;width:${at.w}px;height:${at.h}px"><span class="s1">${esc(name)}</span><span class="s2">${esc(ver)}</span>${says(id, one, both)}${two ? `<i class="cut" id="${p}-cut"></i><span class="h" id="${p}-h1">given the file</span><span class="h b" id="${p}-h2">given its folder</span>${says(`${p}-s10`, two, both, "b")}` : ""}</div>`;
}).join("");

// ------------------------------------------------------------------ six pages of notes (13, 16)
export const SIX = [["tomllib", "Python 3.12"], ["tomli", "2.2.1, Python"], ["toml", "0.10.2, Python"], ["tomlkit", "0.11.1, Python"], ["smol-toml", "1.5.2, JavaScript"], ["Cargo", "1.98.1, Rust"]];
const PX = 470, PW = 212, PG = 13.6, PY = 634, PH = 232;
export const pageAt = (i) => ({ x: PX + i * (PW + PG), y: PY, w: PW, h: PH });
export const sixCss = (r) => `${slipsCss(r)}
${r} .six .ln { position: absolute; left: 0; right: 0; text-align: center; font: italic 500 31px/1 var(--serif); color: var(--ink); white-space: nowrap; }
${r} .six .ln.hot { color: var(--link); font-weight: 600; }
${r} .six hr { position: absolute; left: 12px; right: 12px; top: 70px; border: 0; height: 1.5px; background: var(--line); }
`;
export const sixSlips = (p, cafe) => SIX.map(([n, v], i) => {
  const a = pageAt(i);
  return `<div class="slip six" id="${p}-s${i}" style="left:${a.x.toFixed(1)}px;top:${a.y}px;width:${a.w}px;height:${a.h}px"><span class="s1">${n}</span><span class="s2">${v}</span><hr/><span class="ln" style="top:86px" id="${p}-s${i}c">DK&ensp;NO&ensp;SE</span><span class="ln" style="top:134px" id="${p}-s${i}n">...34567</span><span class="ln${cafe === "closed" ? " hot" : ""}" style="top:182px" id="${p}-s${i}f">cafe ${cafe === "closed" ? "closed" : "opens 7"}</span></div>`;
}).join("");

// ------------------------------------------------------------------ a program's own window
export const termCss = (r, { font = 30, lh = 46 } = {}) => `
${r} .term { position: absolute; box-sizing: border-box; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 12px; box-shadow: 0 30px 56px -34px rgba(28,27,24,.6); overflow: hidden; }
${r} .term .bar { position: absolute; left: 0; right: 0; top: 0; height: 44px; border-bottom: 1.6px solid var(--line); }
${r} .term .bar i { position: absolute; top: 16px; width: 11px; height: 11px; border-radius: 50%; border: 1.6px solid var(--ink2); box-sizing: border-box; }
${r} .term .bar b { position: absolute; left: 82px; top: 0; font: 600 18px/43px "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--ink); white-space: nowrap; }
${r} .term .bar span { position: absolute; right: 20px; top: 0; font: 500 17px/43px "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
${r} .term .ln { position: absolute; left: 26px; font: 500 ${font}px/${lh}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
${r} .term .ln em { font-style: normal; font-weight: 700; color: var(--link); } ${r} .term .ln.o2 { color: var(--ink2); font-weight: 400; } ${r} .term .ln.hot { color: var(--link); font-weight: 600; }
`;
/** lines: [[text, top, class, font size]], a part in {braces} is in the accent; ids p-<id>0, p-<id>1 ... */
export const term = (p, id, { x, y, w, h }, title, side, lines) => `<div class="term" id="${p}-${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div class="bar"><i style="left:20px"></i><i style="left:38px"></i><i style="left:56px"></i><b>${esc(title)}</b><span>${esc(side)}</span></div>${lines.map(([t, top, cls = "", fs], i) => `<div class="ln ${cls}" id="${p}-${id}${i}" style="top:${top}px${fs ? `;font-size:${fs}px` : ""}">${esc(t).replace(/\{(.+?)\}/g, "<em>$1</em>")}</div>`).join("")}</div>`;

// ------------------------------------------------------------------ the two editions of the list (05, 06)
// yaml.org/type/bool.html, 18 Jan 2005: 22 spellings. YAML 1.2, 21 July 2009: the six in KEPT.
export const YES = [["y", "Y"], ["yes", "Yes", "YES"], ["true", "True", "TRUE"], ["on", "On", "ON"]];
export const NOS = [["n", "N"], ["no", "No", "NO"], ["false", "False", "FALSE"], ["off", "Off", "OFF"]];
export const KEPT = /^(true|false)$/i;
const CH = 16.2, GAP = 26;
const entry = (words, j) => words.slice(0, j).reduce((a, w) => a + w.length * CH + GAP, 0);
/** Where an entry stands: side 0 yes, 1 no; its row and its place in the row. */
export const entryAt = (side, r, j, ed = 0) => { const words = (side ? NOS : YES)[r]; return { x: BOOK.x + ed * EDITION + (side ? 434 : 48) + entry(words, j), y: BOOK.rows[r] - 27, w: words[j].length * CH, h: 32 }; };
export const bookCss = (r) => `
${r} .plate-codebook .P { fill: var(--surface); stroke: none; } ${r} .plate-codebook .F { fill: color-mix(in oklab, var(--ink) 9%, var(--surface)); }
${r} .en { position: absolute; font: 500 27px/32px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
${r} .en.y1 { color: var(--muted); }
${r} .bh { position: absolute; font: italic var(--serif-w) 29px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
${r} .yr { position: absolute; top: 590px; font: var(--display-w) 68px/1 var(--display); color: var(--ink); white-space: nowrap; }
`;
/** Every entry of one edition, with ids like no-NO, yes-true (second edition: 2no-NO). */
export const entries = (p, ed = 0) => [YES, NOS].map((side, sd) => `<div class="bh" id="${p}-bh${ed}${sd}" style="left:${BOOK.x + ed * EDITION + (sd ? 434 : 48)}px;top:${BOOK.rows[0] - 65}px">ways to say ${sd ? "no" : "yes"}</div>` + side.map((ws, r) => ws.map((w, j) => { const a = entryAt(sd, r, j, ed); return `<span class="en${r === 0 ? " y1" : ""}${KEPT.test(w) ? " kept" : ""}" id="${p}-${ed ? 2 : ""}${sd ? "no" : "yes"}-${w}" style="left:${a.x.toFixed(1)}px;top:${a.y}px">${w}</span>`; }).join("")).join("")).join("");

// ------------------------------------------------------------------ the word itself (04, 05)
export const tagCss = (r) => `
${r} .tag { position: absolute; left: 0; top: 0; width: 132px; height: 76px; margin: -38px 0 0 -66px; }
${r} .tag svg { position: absolute; inset: 0; width: 132px; height: 76px; overflow: visible; fill: var(--surface); stroke: var(--link); stroke-width: 3; stroke-linejoin: round; }
${r} .tag b { position: absolute; left: 24px; right: 0; top: 0; text-align: center; font: 600 50px/74px "JetBrains Mono", monospace; color: var(--link); }
${r} .tag u { position: absolute; top: 63px; height: 4px; width: 26px; background: var(--link); transform-origin: 0 50%; }
`;
/** NO on a paper tag, drawn about its own middle. marks: a line under each letter (u0, u1). */
export const tag = (id, marks) => `<div class="tag" id="${id}" data-layout-ignore><svg viewBox="0 0 132 76"><path d="M20 2H126Q130 2 130 6V70Q130 74 126 74H20L2 50V26Z"/><circle cx="18" cy="38" r="5.5" fill="none"/></svg><b>NO</b>${marks ? `<u id="${id}-u0" style="left:48px"></u><u id="${id}-u1" style="left:79px"></u>` : ""}</div>`;
