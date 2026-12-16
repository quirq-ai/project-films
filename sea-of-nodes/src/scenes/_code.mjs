// The code card (the function as typed) and the cards with what V8 gave the chip, and the
// ribbons that tie a typed line to V8's line for it. A ribbon says "this is that": it is neither
// the thin line ("needs") nor the thick one ("must wait").
//
// Every line of V8's is copied from lab/out.txt without its address column; the build stops if
// one is not there. "..." stands where the lab cut the lines in which V8 leaves the function.

import fs from "node:fs";

const LAB = fs.readFileSync(new URL("../../lab/out.txt", import.meta.url), "utf8");
const real = (rows) => rows.map((r) => { if (r[0] !== "..." && !LAB.includes(`  ${r[0]}`)) throw new Error(`not in lab/out.txt: ${r[0]}`); return r; });

export const CODE = ["function f(x, y) {", "  const t = x * y;", "  if (x > 0) {", "    return t + 1;", "  }", "  return 0;", "}"];
for (const l of CODE) if (!LAB.includes(l)) throw new Error(`not in lab/out.txt: ${l}`);
/** [the line, what it is, its key]. */
export const DECIMALS = real([["fcmp d2, #0.0", "the test", "test"], ["b.gt #+0x30"], ["movz x0, #0x0"], ["..."], ["ret"], ["fmul d0, d0, d1", "the multiply", "mul"], ["fmov d1, #0x70 (1.0000)"], ["fadd d0, d0, d1"]]);
export const WHOLE = real([["smull x3, w3, w5", "the multiply", "mul"], ["cmp x3, w3, sxtw"], ["b.ne #+0xb0"], ["cmp x2, #0x0 (0)", "the test", "test"], ["b.gt #+0x30"], ["movz x0, #0x0"], ["..."], ["ret"], ["adds w3, w3, #0x1 (1)"]]);
export const NEWER = real([["fmul d1, d0, d1", "the multiply", "mul"], ["fcmp d0, #0.0", "the test", "test"], ["b.gt #+0x30"], ["movz x0, #0x0"], ["..."], ["ret"], ["fmov d0, #0x70 (1.0000)"], ["fadd d0, d1, d0"]]);
/** V8's first, slower list: [its place, the line]. */
export const SLOWER = [["0", "Ldar a1"], ["2", "Mul a0, [0]"], ["5", "Star0"], ["6", "LdaZero"], ["7", "TestGreaterThan a0, [1]"], ["10", "JumpIfFalse [8] to 18"], ["12", "Ldar r0"], ["14", "AddSmi [1], [2]"], ["17", "Return"], ["18", "LdaZero"], ["19", "Return"]];
for (const [at, l] of SLOWER) if (!new RegExp(`^ +${at}  ${l.replace(/[[\]]/g, "\\$&")}$`, "m").test(LAB)) throw new Error(`not in lab/out.txt: ${at} ${l}`);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** A card's place and type sizes. */
export const card = (o) => ({ x: 120, y: 236, w: 690, f: 31, lh: 50, py: 18, px: 30, bar: 48, ...o });
/** The middle of its row i (from 0), in screen pixels. */
export const rowY = (c, i) => c.y + 2 + c.bar + c.py + c.lh * (i + 0.5);
export const bottom = (c, n) => c.y + 4 + c.bar + 2 * c.py + c.lh * n;

export const codeCss = (sc) => `
${sc} .code, ${sc} .lst { position: absolute; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.05), 0 34px 70px -34px rgba(28,27,24,.38); box-sizing: border-box; overflow: hidden; }
${sc} .cbar { height: 46px; display: flex; align-items: center; justify-content: space-between; padding: 0 22px; border-bottom: 1.5px solid var(--line); font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; box-sizing: border-box; }
${sc} .cln { position: relative; white-space: pre; font-family: "JetBrains Mono", monospace; font-weight: 500; font-variant-ligatures: none; color: var(--ink); }
${sc} .cln > span { position: relative; z-index: 1; }
${sc} .cln .tg { position: absolute; z-index: 1; right: 0; top: 0; font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); }
${sc} .cln.mul { color: var(--link); }
${sc} .st { position: absolute; z-index: 0; top: 5px; bottom: 5px; transform-origin: 0 50%; }
${sc} .st-mul, ${sc} .rb-mul { background: color-mix(in oklab, var(--link) 19%, transparent); fill: color-mix(in oklab, var(--link) 19%, transparent); }
${sc} .st-test, ${sc} .rb-test { background: color-mix(in oklab, var(--ink) 15%, transparent); fill: color-mix(in oklab, var(--ink) 15%, transparent); }
${sc} .rb { position: absolute; background: none; }
${sc} .rb svg { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; stroke: none; }
${sc} .dim { opacity: .32; }
`;

const KEYS = { 1: "mul", 2: "test" }; // the typed lines the film follows
const strip = (c, id, key) => `<i class="st st-${key}" id="${id}" style="left:${-c.px}px;right:${-c.px}px"></i>`;
/** The function, as typed: line i has the id <p>-c<i>, the strips <p>-cs-mul and <p>-cs-test. */
export function codeBox(p, c, title = "YOUR CODE") {
  const row = (s, i) => `<div class="cln" id="${p}-c${i + 1}" style="font-size:${c.f}px;line-height:${c.lh}px;height:${c.lh}px">${KEYS[i] ? strip(c, `${p}-cs-${KEYS[i]}`, KEYS[i]) : ""}<span>${esc(s).replace("x * y", `<b style="font-weight:600;color:var(--link)">x * y</b>`)}</span></div>`;
  return `<div class="code" id="${p}-code" style="left:${c.x}px;top:${c.y}px;width:${c.w}px"><div class="cbar" style="height:${c.bar}px;padding:0 ${c.px}px"><span>${title}</span></div><div style="padding:${c.py}px ${c.px}px">${CODE.map(row).join("")}</div></div>`;
}
/** What V8 gave the chip. Row i has the id <p>-v<i>; its strips are <p>-vs-mul and <p>-vs-test. */
export function listBox(p, c, title, rows, { tags = true, right = "" } = {}) {
  const row = ([s, tag, key], i) => `<div class="cln${key === "mul" ? " mul" : ""}" id="${p}-v${i + 1}" style="font-size:${c.f}px;line-height:${c.lh}px;height:${c.lh}px">${key ? strip(c, `${p}-vs-${key}`, key) : ""}<span>${esc(s)}</span>${tags && tag ? `<em class="tg" id="${p}-tg-${key}" style="font-size:${Math.round(c.f * 1.16)}px;line-height:${c.lh - 3}px">${tag}</em>` : ""}</div>`;
  return `<div class="lst" id="${p}-list" style="left:${c.x}px;top:${c.y}px;width:${c.w}px"><div class="cbar" style="height:${c.bar}px;padding:0 ${c.px}px"><span>${title}</span><span>${right}</span></div><div style="padding:${c.py}px ${c.px}px">${rows.map(row).join("")}</div></div>`;
}
/** A ribbon from a row of one card to a row of another, side to side. */
export function ribbon(id, key, [x0, y0], [x1, y1], h) {
  const top = Math.min(y0, y1) - h / 2, H = Math.abs(y1 - y0) + h, W = x1 - x0, a = y0 - top, b = y1 - top, k = W * 0.46, e = h / 2;
  const d = `M0 ${a - e}C${k} ${a - e} ${W - k} ${b - e} ${W} ${b - e}V${b + e}C${W - k} ${b + e} ${k} ${a + e} 0 ${a + e}Z`;
  return `<div class="rb" id="${id}" style="left:${x0}px;top:${top}px;width:${W}px;height:${H}px"><svg viewBox="0 0 ${W} ${H}"><path class="rb-${key}" pathLength="100" d="${d}"/></svg></div>`;
}
