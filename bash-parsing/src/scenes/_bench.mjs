// What stands on the workbench under the line, each thing always in its own place: the switch that
// says what a space is, the drawer called file, the cutter with the value on it, and the press that
// is cp. Frames 10, 12 and 18 lay the same slip under the same blade.

import { SLIP, CUT, TIP, TABLE, MOUNT, QUOTE } from "../../assets/plates/src/stage-geo.mjs";

// The switch plate is drawn about its pivot (800, 852): put the pivot at x, y and scale it.
export const switchBox = (x, y, s = 1) => `left:${x - 800 * s}px;top:${y - 852 * s}px;width:${1600 * s}px;height:${1000 * s}px`;
export const SWITCH = { x: 1430, y: 846 };
export const switchCss = (r) => `
${r} .sw { position: absolute; }
${r} .plate-switch .K { color: var(--ink); }
${r} .plate-switch .K text { fill: currentColor; }
${r} .plate-switch .K-lever { color: var(--link); }
${r} .plate-switch .L-lbl { color: var(--ink); }
`;

// The slip that comes out of the drawer and lies under the blade.
const boxL = SLIP.x - SLIP.pad, boxW = SLIP.ch * 12 + SLIP.pad * 2;
export const DRAWER_SLIP = { x: 150, y: 553 }; // where it stands when it has come up out of the slot
export const slipCss = (r) => `
${r} .slip { position: absolute; left: ${boxL}px; top: ${SLIP.top}px; width: ${boxW}px; height: ${SLIP.h}px; box-sizing: border-box; background: var(--surface); border: 2.6px solid var(--link); border-radius: 5px; box-shadow: 0 16px 26px -14px rgba(28,27,24,.5); }
${r} .slip span { position: absolute; left: ${SLIP.pad - 2.6}px; top: 0; font: 600 ${SLIP.font}px/${SLIP.h - 6}px "JetBrains Mono", monospace; color: var(--link); white-space: pre; }
`;

// On the table: the value whole, its two halves, the date that joins it, and the two quote marks.
const half = SLIP.x + SLIP.ch * 2, rest = SLIP.x + SLIP.ch * 3; // where "my" ends and "notes.txt" begins
export const HALF = { aW: half - boxL + 7, bL: rest - 7, bW: boxL + boxW - rest + 7 };
export const cutterCss = (r) => `${slipCss(r)}
${r} .plate-cutter .K-guard, ${r} .plate-cutter .K-guard-post, ${r} .plate-cutter .K-guard-ext { color: var(--link); }
${r} .plate-cutter .K-blade { color: var(--ink); }
${r} .slip.a { width: ${HALF.aW}px; } ${r} .slip.b { left: ${HALF.bL}px; width: ${HALF.bW}px; }
${r} .slip.b span { left: ${rest - HALF.bL - 2.6}px; }
${r} .slip.long { left: ${boxL - QUOTE.ext}px; width: ${boxW + QUOTE.ext}px; }
${r} .qt { position: absolute; top: ${SLIP.top}px; width: ${QUOTE.w}px; height: ${SLIP.h}px; box-sizing: border-box; border: 2.6px solid var(--link); border-radius: 4px; background: var(--link); color: var(--surface); text-align: center; font: 700 44px/${SLIP.h - 2}px "JetBrains Mono", monospace; }
${r} .qt.l { left: ${QUOTE.l}px; } ${r} .qt.r { left: ${QUOTE.r}px; }
${r} .well { position: absolute; left: 110px; top: 500px; width: 480px; height: 147px; overflow: hidden; }
`;
/** The slip and what can happen to it. o.quotes, o.halves, o.long: which parts this scene needs. */
export const slips = (p, o = {}) => `${o.halves ? `<div class="slip a" id="${p}-ha"><span>my</span></div><div class="slip b" id="${p}-hb"><span>notes.txt</span></div>` : ""}<div class="slip" id="${p}-slip" data-layout-allow-overlap><span data-layout-allow-overlap>my notes.txt</span></div>${o.long ? `<div class="slip long" id="${p}-long" data-layout-allow-overlap><span data-layout-allow-overlap>16 Dec my notes.txt</span></div>` : ""}${o.quotes ? `<div class="qt l" id="${p}-ql">&quot;</div><div class="qt r" id="${p}-qr">&quot;</div>` : ""}`;

// Names on the shelves of the press.
export const shelfTop = (n) => 566 + (n - 1) * 72;
export const nameCss = (r) => `
${r} .nm { position: absolute; left: 1318px; height: 48px; box-sizing: border-box; padding: 0 15px; background: var(--surface); border: 2.4px solid var(--link); border-radius: 4px; font: 600 30px/43px "JetBrains Mono", monospace; color: var(--link); white-space: pre; }
${r} .st { position: absolute; left: 1400px; top: 785px; width: 200px; text-align: center; font: 500 19px/30px "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
${r} .plate-press .L-lbl { color: var(--ink); }
${r} .plate-press .K-r3 { color: var(--ink); }
${r} .plate-press .K-r3 text { fill: currentColor; }
${r} .plate-press .K-bar { color: var(--ink); }
`;
export const name = (id, n, text) => `<div class="nm" id="${id}" style="top:${shelfTop(n) + 5}px" data-layout-allow-overlap>${text}</div>`;

// Small print: what is true beside the picture. One style for all of it.
export const smallCss = (r) => `
${r} .small { position: absolute; font: 500 19px/31px "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; padding-left: 18px; border-left: 3px solid var(--link); }
${r} .lab { position: absolute; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${r} .say { position: absolute; font: italic var(--serif-w) 38px/1.15 var(--serif); color: var(--link); white-space: nowrap; }
`;
export { SLIP, CUT, TIP, TABLE, MOUNT, QUOTE };

// A row of larger type, for a piece of text the film takes out of the line. Spaces are blank sorts;
// each has the mark of a character on top, which the scene fades in (id-t<i>).
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
export const tilesCss = (r) => `
${r} .tiles { position: absolute; }
${r} .tiles i { position: absolute; top: 0; box-sizing: border-box; border-radius: 3px; text-align: center; font-family: "JetBrains Mono", monospace; font-style: normal; font-weight: 500; color: var(--ink); background: linear-gradient(var(--surface) 90%, color-mix(in oklab, var(--ink) 13%, var(--surface)) 90%); box-shadow: inset 0 0 0 1.2px color-mix(in oklab, var(--ink) 38%, var(--bg)); }
${r} .tiles i.sp { background: repeating-linear-gradient(-45deg, color-mix(in oklab, var(--ink) 26%, transparent) 0 1.4px, transparent 1.4px 7px), color-mix(in oklab, var(--ink) 4%, var(--bg)); }
${r} .tiles i.sp b { position: absolute; inset: 0; border-radius: 3px; background: linear-gradient(var(--surface) 90%, color-mix(in oklab, var(--ink) 13%, var(--surface)) 90%); box-shadow: inset 0 0 0 1.2px color-mix(in oklab, var(--ink) 38%, var(--bg)); }
${r} .tiles i.sp b::after { content: ""; position: absolute; left: 22%; right: 22%; bottom: 24%; height: 12%; border: 3px solid var(--link); border-top: 0; }
`;
export function tiles(id, text, { x, y, cell, h, font }) {
  const s = [...text].map((ch, i) => {
    const at = `left:${i * cell}px;width:${cell}px;height:${h}px;font-size:${font}px;line-height:${h * 0.92}px`;
    return ch === " " ? `<i class="sp" id="${id}-c${i}" style="${at}"><b id="${id}-t${i}"></b></i>` : `<i id="${id}-c${i}" style="${at}">${esc(ch)}</i>`;
  }).join("");
  return `<div class="tiles" id="${id}" style="left:${x}px;top:${y}px;width:${cell * text.length}px;height:${h}px" data-layout-allow-overlap>${s}</div>`;
}

// The Enter key of frames 01 and 19: its cap (id) goes down by 12 when it is pressed.
export const keyCss = (r) => `
${r} .key { position: absolute; width: 236px; height: 150px; }
${r} .key .base { position: absolute; left: 0; top: 14px; width: 236px; height: 136px; box-sizing: border-box; border: 2.6px solid var(--ink); border-radius: 20px; background: color-mix(in oklab, var(--ink) 16%, var(--surface)); }
${r} .key .kcap { position: absolute; left: 0; top: 0; width: 236px; height: 132px; box-sizing: border-box; border: 2.6px solid var(--ink); border-radius: 20px; background: var(--surface); }
${r} .key .kcap::before { content: ""; position: absolute; left: 13px; right: 13px; top: 9px; bottom: 19px; border: 1.4px solid var(--line); border-radius: 12px; }
${r} .key .kcap span { position: absolute; left: 34px; top: 40px; font: 500 33px/1 "JetBrains Mono", monospace; color: var(--ink); }
${r} .key .kcap svg { position: absolute; right: 30px; top: 37px; width: 42px; height: 42px; fill: none; stroke: var(--link); stroke-width: 3.2; stroke-linecap: round; stroke-linejoin: round; }
`;
export const key = (id, x, y) => `<div class="key" id="${id}" style="left:${x}px;top:${y}px"><div class="base"></div><div class="kcap" id="${id}-cap"><span>Enter</span><svg viewBox="0 0 42 42"><path d="M34 9V21H9M17 12L8 21L17 30"/></svg></div></div>`;
