// The page the whole film is about, and the five numbers on it. The text is read from the lab's own
// file, so the screen can't drift from what the browsers were given.
//
// The numbers are given out once, in frame 01, and stay on their lines: 1 on line 4, 2 on 5, 3 on 6,
// 4 on 8, 5 on 11. A full disc is a mistake waiting; a hollow one has been dealt with. In every frame
// the disc sits at the left end of its line.
//
//   mini()   the file as a small sheet in the left column, with the five discs (04, 08, 09, 14 to 17)
//   strip()  the line in question, large, pulled out of the sheet (08, 09, 14 to 17)
//   card()   the whole file, readable (01)

import fs from "node:fs";

export const FILE = fs.readFileSync(new URL("../../lab/kettle.html", import.meta.url), "utf8").trimEnd().split("\n");
export const AT = { 1: 4, 2: 5, 3: 6, 4: 8, 5: 11 }; // mistake -> line
export const OF = Object.fromEntries(Object.entries(AT).map(([n, l]) => [l, +n])); // line -> mistake
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** The wrong part of each line. */
export const BAD = { 1: "</h2>", 2: "</b>", 3: "€", 4: "emial", 5: "false" };
/** A line of the file, with one or more parts wrapped: marks = [[text, class, id?, nth?]]. The id goes
 *  to a wash and underline behind the part, which starts hidden: fade it in on the word. */
export function code(line, marks = []) {
  const s = typeof line === "number" ? FILE[line - 1] : line;
  const cuts = marks.map(([t, cls, id, nth = 0]) => {
    let at = -1;
    for (let i = 0; i <= nth; i++) at = s.indexOf(t, at + 1);
    if (at < 0) throw new Error(`"${t}" is not in: ${s}`);
    return { at, t, cls, id };
  }).sort((a, b) => a.at - b.at);
  let out = "", p = 0;
  for (const c of cuts) {
    out += esc(s.slice(p, c.at)) + `<span class="${c.cls}">${c.id ? `<u id="${c.id}"></u>` : ""}${esc(c.t)}</span>`;
    p = c.at + c.t.length;
  }
  return out + esc(s.slice(p));
}

export const washCss = (sc) => `
${sc} .bad { position: relative; }
${sc} .bad u { position: absolute; left: -.08em; right: -.08em; top: .02em; bottom: -.06em; border-bottom: .075em solid var(--link); background: color-mix(in oklab, var(--link) 15%, transparent); opacity: 0; }
`;

// ---------------------------------------------------------------- the discs
/** A disc centred on x, y. `spent` starts it hollow. The scene empties it by fading #<id>-f. */
export const disc = (n, id, x, y, d = 44, spent = false) =>
  `<span class="dn" id="${id}" style="left:${x - d / 2}px;top:${y - d / 2}px;--d:${d}px"><b>${n}</b><i id="${id}-f" data-n="${n}"${spent ? ' class="spent"' : ""}></i></span>`;
export const discCss = (sc) => `
${sc} .dn { position: absolute; width: var(--d); height: var(--d); }
${sc} .dn b, ${sc} .dn i { position: absolute; inset: 0; display: grid; place-content: center; border-radius: 50%; box-sizing: border-box; font: 600 calc(var(--d) * .56)/1 "JetBrains Mono", monospace; }
${sc} .dn b { border: max(2.5px, calc(var(--d) * .055)) solid var(--link); color: var(--link); background: var(--bg); }
${sc} .dn i { background: var(--link); color: var(--surface); }
${sc} .dn i::before { content: attr(data-n); }
${sc} .dn i.spent { opacity: 0; }
`;

// ---------------------------------------------------------------- the small sheet
export const MINI = { x: 150, y: 214, w: 206, h: 586, y0: 46, dy: 49.5 };
export const lineY = (l) => MINI.y + MINI.y0 + (l - 1) * MINI.dy;
/** now: the mistake this frame is about (its bar takes the accent); done: the ones already dealt with. */
export function mini(id, { now = 0, done = [], lead = true } = {}) {
  const { x, y, w, h } = MINI, f = 34;
  const bars = FILE.map((s, i) => `<rect x="${x + 42}" y="${lineY(i + 1) - 3}" width="${Math.max(20, s.length * 2.72).toFixed(0)}" height="6" rx="3" class="br${OF[i + 1] === now ? " on" : OF[i + 1] ? " b" : ""}" id="${id}-l${i + 1}"/>`).join("");
  const out = now && lead ? `<path pathLength="100" class="ld" id="${id}-ld" d="M${x + w + 2} ${lineY(AT[now])}H${x + w + 26}V${STRIP.cy}H${STRIP.x - STRIP.d / 2 - 4}"/>` : "";
  return `<svg class="mini" viewBox="0 0 1920 1080"><g id="${id}"><path pathLength="100" class="sh" d="M${x} ${y}H${x + w - f}L${x + w} ${y + f}V${y + h}H${x}Z"/><path pathLength="100" class="sh" d="M${x + w - f} ${y}V${y + f}H${x + w}"/>${bars}</g>${out}</svg>
<div class="mininm" id="${id}-nm">kettle.html</div>
${Object.entries(AT).map(([n, l]) => disc(n, `${id}-d${n}`, x, lineY(l), 42, done.includes(+n))).join("")}`;
}
export const miniCss = (sc) => `
${sc} .mini { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; }
${sc} .mini .sh { fill: var(--surface); stroke: var(--ink); stroke-width: 2.2; stroke-linejoin: round; }
${sc} .mini .br { fill: color-mix(in oklab, var(--ink) 24%, transparent); }
${sc} .mini .br.b { fill: color-mix(in oklab, var(--ink) 46%, transparent); }
${sc} .mini .br.on { fill: var(--link); }
${sc} .mini .ld { stroke: var(--link); stroke-width: 2.4; stroke-dasharray: 100 110; stroke-linejoin: round; }
${sc} .mininm { position: absolute; left: ${MINI.x}px; top: ${MINI.y + MINI.h + 18}px; width: ${MINI.w}px; text-align: center; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: .5px; color: var(--ink2); }
${discCss(sc)}`;

// ---------------------------------------------------------------- the line, pulled out
export const STRIP = { x: 440, y: 214, w: 1360, h: 104, d: 70, cy: 266, tx: 122, fs: 46 };
/** Screen x of character i of the line in the strip (JetBrains Mono is 0.6 em wide). */
export const charX = (i) => STRIP.x + STRIP.tx + i * STRIP.fs * 0.6;
export const strip = (id, n, html) =>
  `<div class="strip" id="${id}"><span class="no">${AT[n]}</span><span class="code">${html}</span></div>${disc(n, `${id}-d`, STRIP.x, STRIP.cy, STRIP.d)}`;
export const stripCss = (sc) => `
${sc} .strip { position: absolute; left: ${STRIP.x}px; top: ${STRIP.y}px; width: ${STRIP.w}px; height: ${STRIP.h}px; box-sizing: border-box; background: var(--surface); border: 2px solid var(--line); border-radius: 6px; box-shadow: 0 30px 50px -34px rgba(28,27,24,.45); }
${sc} .strip .no { position: absolute; left: 44px; top: 0; width: 56px; line-height: ${STRIP.h - 4}px; text-align: right; font-family: "JetBrains Mono", monospace; font-size: 26px; color: var(--muted); }
${sc} .strip .code { position: absolute; left: ${STRIP.tx - 2}px; top: 0; line-height: ${STRIP.h - 4}px; font-family: "JetBrains Mono", monospace; font-weight: 500; font-size: ${STRIP.fs}px; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
${sc} .strip .bad { color: var(--link); font-weight: 700; }
${washCss(sc)}`;

// ---------------------------------------------------------------- a real screen
/** A real screen, cropped: the picture's own region (in its CSS pixels) shown w pixels wide. */
export function screen(ctx, id, name, { x, y, w, crop = [0, 0, 400, 250], view = 400, cls = "" }) {
  const [cx, cy, cw, ch] = crop, s = w / cw;
  return `<div class="mount ${cls}" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${(ch * s).toFixed(1)}px"><div class="shot"><img src="${ctx.capture(name + ".png")}" alt="" style="position:absolute;left:${(-cx * s).toFixed(1)}px;top:${(-cy * s).toFixed(1)}px;width:${(view * s).toFixed(1)}px;height:auto"/></div></div>`;
}
