// What the scenes share, so that a thing looks the same wherever it comes back:
//
//   the five pages   one place on the map, one order in the table, one colour and one head each
//   now              the accent: the ring and the tag on the page that is open
//   the past         a woven ribbon that runs back through the pages read before
//   a reader         a mouse pointer
//   the table        rows are the open page, columns the next one; a bar is the odds in a hundred
//
// Every number comes from lab/data.json (lab/walk.py writes it).

import fs from "node:fs";
import { CATS, headSvg } from "../../assets/plates/src/cats-geo.mjs";

export { CATS };
export const DATA = JSON.parse(fs.readFileSync(new URL("../../lab/data.json", import.meta.url), "utf8"));
export const NAME = { tiger: "Tiger", lion: "Lion", leopard: "Leopard", jaguar: "Jaguar", cheetah: "Cheetah" };
export const r1 = (v) => Math.round(v * 10) / 10;

// By day and by night. Checked for every kind of colour vision, all pairs and the accent too
// (the gold is under 3:1 on paper, so a page's colour never stands without its head or name).
const DAY = { tiger: "#bf5f29", lion: "#bf9f3c", leopard: "#0f9081", jaguar: "#9a62b8", cheetah: "#8a2342" };
const NIGHT = { tiger: "#de8347", lion: "#edd46b", leopard: "#25b493", jaguar: "#ac62dc", cheetah: "#c73461" };

/** Styles for everything below, scoped to a scene. They weigh no more than one class, so a scene's
 *  own #id rules win over them. */
export const kitCss = (root) => { const s = `:where(${root})`; return `
${root} { ${CATS.map((c) => `--c-${c}: color-mix(in oklab, ${DAY[c]}, ${NIGHT[c]} calc(var(--night) * 100%));`).join(" ")} }
${CATS.map((c) => `${s} .${c} { --pc: var(--c-${c}); }`).join("\n")}
${s} .ab { position: absolute; }
${s} .ov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke-linecap: round; stroke-linejoin: round; }
${s} .hd { position: absolute; overflow: visible; fill: none; stroke: var(--ink); stroke-width: var(--sw); stroke-linecap: round; stroke-linejoin: round; }
${s} .cat .fb { fill: var(--surface); }
${s} .cat .w { fill: color-mix(in oklab, var(--pc) 36%, var(--surface)); }
${s} .cat .ns { stroke: none; }
${s} .cat .lt { stroke: none; fill: color-mix(in oklab, color-mix(in oklab, var(--pc) 9%, var(--surface)), color-mix(in oklab, var(--pc) 55%, var(--ink)) calc(var(--night) * 52%)); }
${s} .cat .pc { stroke: none; fill: color-mix(in oklab, var(--pc) 62%, var(--surface)); }
${s} .cat .d { stroke: var(--ink2); stroke-width: calc(var(--sw) * .55); }
${s} .cat .sh { opacity: .75; }
${s} .cat .k { fill: var(--ink); stroke: none; }
${s} .cat .eye { fill: color-mix(in oklab, var(--pc) 22%, color-mix(in oklab, var(--surface), var(--ink) calc(var(--night) * 100%))); }
${s} .cat .pu { stroke: none; fill: color-mix(in oklab, var(--ink), var(--bg) calc(var(--night) * 100%)); }
${s} .cat .gl { stroke: none; fill: color-mix(in oklab, var(--surface), var(--ink) calc(var(--night) * 100%)); }
${s} .cat .nl { stroke: var(--surface); stroke-width: calc(var(--sw) * .6); }
${s} .pg { position: absolute; background: var(--surface); border: 2px solid var(--ink); border-radius: 5px; box-shadow: 0 2px 5px rgba(28,27,24,.1), 0 24px 40px -22px rgba(28,27,24,.45); }
${s} .pg .pt { position: absolute; left: 0; right: 0; text-align: center; font: var(--display-w) 30px/1 var(--display); color: var(--ink); white-space: nowrap; }
${s} .pg .pl { position: absolute; height: 1.4px; background: var(--con); }
${s} .pg.blank { border-style: dashed; background: color-mix(in oklab, var(--surface) 60%, var(--bg)); box-shadow: none; }
${s} .now { position: absolute; border: 3.6px solid var(--link); border-radius: 13px; box-shadow: 0 0 0 5px color-mix(in oklab, var(--link) 16%, transparent); }
${s} .tag { position: absolute; padding: 7px 13px 7px 15px; border-radius: 7px; background: var(--link); color: var(--surface); font: 600 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; white-space: nowrap; }
${s} .lab { position: absolute; font: 500 19px/1.3 "JetBrains Mono", monospace; letter-spacing: 3.2px; color: var(--muted); white-space: nowrap; }
${s} .src { position: absolute; font: var(--serif-w) 24px/1.36 var(--serif); color: var(--muted); }
${s} .it { position: absolute; font: italic var(--serif-w) 31px/1.25 var(--serif); color: var(--ink2); white-space: nowrap; }
${s} .dis { position: absolute; font: var(--display-w) 72px/1 var(--display); color: var(--ink); white-space: nowrap; }
${s} .nu { position: absolute; font: 500 27px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; font-variant-numeric: tabular-nums; }
${s} .nil { color: color-mix(in oklab, var(--muted) 55%, var(--bg)); }
${s} .blue { color: var(--link); }
${s} .ctr { text-align: center; }
${s} .rgt { text-align: right; }
${s} .rb-o { stroke: var(--ink); }
${s} .rb-i { stroke: color-mix(in oklab, var(--ink) 15%, var(--surface)); }
${s} .rb-r { stroke: var(--ink2); opacity: .62; }
${s} .lit .rb-o { stroke: var(--link); }
${s} .lit .rb-i { stroke: color-mix(in oklab, var(--link) 22%, var(--surface)); }
${s} .lit .rb-r { stroke: var(--link); }
${s} .dr { stroke-dasharray: 100 110; stroke-dashoffset: 101; }
${s} .bd-o { stroke: var(--pc); }
${s} .bd-i { stroke: color-mix(in oklab, var(--pc) 52%, var(--bg)); }
${s} .bd .tp { fill: var(--pc); stroke: var(--pc); stroke-width: 2; }
${s} .cur path { fill: var(--link); stroke: var(--surface); stroke-width: 3; }
${s} .key .k-sh { fill: color-mix(in oklab, var(--ink) 26%, var(--bg)); stroke: none; }
${s} .key .k-rim { fill: var(--surface); stroke: var(--ink); stroke-width: 2.2; }
${s} .key .k-cap { fill: color-mix(in oklab, var(--link) 13%, var(--surface)); stroke: var(--link); stroke-width: 3.2; }
${s} .key .k-d { stroke: var(--link); stroke-width: 1.1; opacity: .6; }
${s} .key .k-ar { stroke: var(--link); }
${s} .bb { fill: var(--surface); stroke: var(--ink); stroke-width: 2.2; }
${s} .bb-g path { stroke: var(--muted); stroke-width: 3; opacity: .65; }
${s} .bb-a { fill: var(--bg); stroke: var(--line); stroke-width: 1.8; }
${s} .bb-t { font: 400 20px "JetBrains Mono", monospace; fill: var(--muted); stroke: none; }
${s} .chp { position: absolute; transform: translate(-50%, -50%); padding: 5px 10px; border-radius: 7px; background: var(--bg); border: 1.8px solid var(--pc); font: 500 23px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
${s} .tb-l { stroke: var(--line); stroke-width: 1.5; }
${s} .bar { position: absolute; transform-origin: 0 50%; background: repeating-linear-gradient(90deg, color-mix(in oklab, var(--pc) 58%, var(--bg)) 0 5px, color-mix(in oklab, var(--pc) 46%, var(--bg)) 5px 7px); }
${s} .barw { position: absolute; overflow: hidden; }
${s} .barw i { position: absolute; left: 0; top: 0; bottom: 0; right: 0; transform-origin: 0 50%; background: repeating-linear-gradient(90deg, color-mix(in oklab, var(--pc) 60%, var(--bg)) 0 5px, color-mix(in oklab, var(--pc) 44%, var(--bg)) 5px 7px); border-right: 3px solid var(--pc); }
`; };

/** Give every line of a drawing the length that k.draw needs. */
export const drawable = (svg) => svg.replace(/<(path|circle|ellipse|line|rect)\b(?![^>]*pathLength)/g, '<$1 pathLength="100"');

/** A head, centred at (x, y), `size` pixels wide. */
export const head = ({ id = "", k, x, y, size, lod = size > 130 ? 2 : size > 66 ? 1 : 0, sw = size > 200 ? 2.5 : size > 90 ? 2 : 1.7, cls = "", style = "" }) =>
  `<svg class="hd ${k} ${cls}"${id ? ` id="${id}"` : ""} style="left:${r1(x - size / 2)}px;top:${r1(y - size / 2)}px;--sw:${r1((sw * 220) / size * 10) / 10}px;${style}" width="${size}" height="${size}" viewBox="-110 -110 220 220">${headSvg(k, { lod })}</svg>`;

/** A page with its name, its picture and a line or two of text. (x, y) is its middle. */
export function page({ id, k, x, y, w = 150, h = 158, cls = "", style = "", lod, sw, lines = 1, t = Math.round(w * 0.19), top = 10, size, inner = "" }) {
  const s = size ?? Math.round(Math.min(w * 0.8, h - top - t - 8 - lines * 9)), b = 2;
  const ls = Array.from({ length: lines }, (_, i) => `<i class="pl" style="left:${r1(w * 0.1)}px;width:${r1(w * (i === lines - 1 ? 0.52 : 0.78))}px;bottom:${9 + (lines - 1 - i) * 9}px"></i>`).join("");
  return `<div class="pg ${k ?? "blank"} ${cls}" id="${id}" style="left:${r1(x - w / 2)}px;top:${r1(y - h / 2)}px;width:${w}px;height:${h}px;${style}" data-layout-allow-overlap>${k ? `<b class="pt" style="top:${top}px;font-size:${t}px" data-layout-allow-overlap>${NAME[k]}</b>${head({ k, x: w / 2 - b, y: top + t + s / 2 + 1, size: s, lod, sw })}${ls}` : ""}${inner}</div>`;
}

/** The ring around what counts as now. (x, y) is its middle. */
export const now = ({ id, x, y, w, h, tag = "NOW", tagAt = "top", gap = 9 }) =>
  `<div class="now" id="${id}" style="left:${r1(x - w / 2 - gap)}px;top:${r1(y - h / 2 - gap)}px;width:${r1(w + 2 * gap)}px;height:${r1(h + 2 * gap)}px" data-layout-allow-overlap></div>${tag ? `<div class="tag" id="${id}-t" style="left:${r1(x)}px;top:${r1(tagAt === "top" ? y - h / 2 - gap - 19 : y + h / 2 + gap - 14)}px;transform:translateX(-50%)" data-layout-allow-overlap>${tag}</div>` : ""}`;

/** The past. `d` runs from the open page back to a cut end; W is how wide the ribbon is. Pull it
 *  out with tl.fromTo("#<id>-m", { strokeDashoffset: 101 }, { strokeDashoffset: 0 }). */
export function ribbon({ id, d, W = 24, cls = "", style = "", tail = true }) {
  const v = d.match(/-?[\d.]+,-?[\d.]+/g).map((q) => q.split(",").map(Number)), [a, b] = v.slice(-2), L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, h = W / 2, at = (f, q) => `${r1(b[0] + ux * f - uy * q)},${r1(b[1] + uy * f + ux * q)}`;
  const end = tail ? `<path d="M${at(3, h + 3)}L${at(-W * 0.62, 0)}L${at(3, -h - 3)}Z" fill="var(--bg)" stroke="none"/><path class="rb-o" stroke-width="2.2" d="M${at(0, h - 1)}L${at(-W * 0.62, 0)}L${at(0, -h + 1)}"/>` : "";
  return `<g class="rib ${cls}" id="${id}" style="${style}"><mask id="${id}-k" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><path id="${id}-m" class="dr" d="${d}" pathLength="100" stroke="#fff" stroke-width="${W + 6}" stroke-linecap="butt"/></mask><g mask="url(#${id}-k)" stroke-linecap="butt"><path class="rb-o" d="${d}" stroke-width="${W}"/><path class="rb-i" d="${d}" stroke-width="${r1(W - 4.4)}"/><path class="rb-r" d="${d}" stroke-width="${r1(W - 9)}" stroke-dasharray="1.5 4.6"/>${end}</g></g>`;
}

/** Clicks from one page to another, as wide as they are many. Colour: where they go. The tip
 *  (class tp) points at the page they reach. Draw with ".dr", then fade the tip in. */
export function band({ id, k, d, w, tip = true }) {
  const v = d.match(/-?[\d.]+,-?[\d.]+/g).map((q) => q.split(",").map(Number)), [a, b] = v.slice(-2), L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, h = w / 2 + 6.5, t = Math.min(19, 8 + w * 0.4), at = (f, q) => `${r1(b[0] + ux * f - uy * q)},${r1(b[1] + uy * f + ux * q)}`;
  return `<g class="bd ${k}" id="${id}"><path class="bd-o dr" d="${d}" pathLength="100" stroke-width="${r1(w)}" stroke-linecap="butt"/>${w > 9 ? `<path class="bd-i dr" d="${d}" pathLength="100" stroke-width="${r1(w - 5)}" stroke-linecap="butt"/>` : ""}${tip ? `<path class="tp" d="M${at(-1.5, h)}L${at(t, 0)}L${at(-1.5, -h)}Z"/>` : ""}</g>`;
}

/** A reader: the pointer's tip is at (0, 0); place it with a translate. */
export const pointer = ({ id, s = 1.5, cls = "" }) => `<g class="cur ${cls}" id="${id}"><path transform="scale(${s})" d="M0 0L0 22.6L5.6 17.6L9.4 26L13.6 24.2L9.8 15.9L17 15.4Z"/></g>`;

/** The Back button: a key with an arrow. The cap (#<id>-cap) goes down when it is pressed. */
export function backKey({ id, x, y, r = 46, cls = "" }) {
  const a = r * 0.46, n = r1;
  let h = "";
  for (let i = 0; i < 7; i++) { const q = r * (0.93 - i * 0.052), t0 = 0.18 + i * 0.07, t1 = 1.42 - i * 0.07; h += `M${n(Math.cos(t0) * q)},${n(Math.sin(t0) * q)}A${n(q)},${n(q)} 0 0 1 ${n(Math.cos(t1) * q)},${n(Math.sin(t1) * q)}`; }
  return `<g class="key ${cls}" id="${id}" transform="translate(${x} ${y})"><ellipse class="k-sh" cx="0" cy="${n(r * 0.16)}" rx="${n(r * 1.04)}" ry="${n(r * 1.02)}"/><circle class="k-rim" r="${n(r * 1.14)}"/><g id="${id}-cap"><circle class="k-cap" r="${r}"/><path class="k-d" d="${h}"/><path class="k-ar" stroke-width="${n(r * 0.13)}" d="M${n(a)},0H${n(-a)}M${n(-a * 0.12)},${n(-a * 0.82)}L${n(-a)},0L${n(-a * 0.12)},${n(a * 0.82)}"/></g></g>`;
}
/** A browser's bar around it: back, forward, reload and the address. (x, y) is the bar's corner. */
export function browserBar({ id, x, y, w = 600, h = 104, url = "wikipedia.org/wiki/Tiger", r = 36, reload = true }) {
  const cy = y + h / 2, bx = x + r + 20, fx = bx + r * 2 + 12, rx = reload ? fx + 62 : fx, ax = rx + 40;
  return `<rect class="bb" x="${x}" y="${y}" width="${w}" height="${h}" rx="16"/><g class="bb-g" transform="translate(${fx} ${cy})"><path d="M-14,0H14M3,-11L14,0L3,11"/></g>${reload ? `<g class="bb-g" transform="translate(${rx} ${cy})"><path d="M11.5,-7A13.5,13.5 0 1 0 13.5,2M12.5,-15V-6H3.5"/></g>` : ""}<rect class="bb-a" x="${ax}" y="${cy - 25}" width="${x + w - ax - 20}" height="50" rx="25"/><text class="bb-t" x="${ax + 24}" y="${cy + 7}">${url}</text>${backKey({ id, x: bx, y: cy, r })}`;
}

// ------------------------------------------------------------------ the map
// The same five places whenever the map is up: the tiger on the left, the cheetah on the right,
// the other three between them, so that two clicks from one to the other have three ways.
export const CARD = { w: 150, h: 158 };
export const POS = { tiger: [215, 540], lion: [530, 305], leopard: [530, 540], jaguar: [530, 775], cheetah: [845, 540] };

/** The way from one page to another on the map, from edge to edge. `o.side` shifts both ends. */
export function way(a, b, { off = 0, gap = 12, tip = 30 } = {}) {
  const [x1, y1] = POS[a], [x2, y2] = POS[b], hw = CARD.w / 2 + gap, hh = CARD.h / 2 + gap, ht = CARD.w / 2 + tip, hv = CARD.h / 2 + tip;
  const far = (a === "tiger" && b === "cheetah") || (a === "cheetah" && b === "tiger");
  if (far) {
    // below the leopard, above the jaguar
    const k = x2 > x1 ? 1 : -1, y = y1 + 117;
    return `M${r1(x1 + k * hw)},${r1(y1 + 58)}C${r1(x1 + k * (hw + 70))},${r1(y1 + 72)} ${r1(x1 + k * (hw + 90))},${y} ${r1((x1 + x2) / 2)},${y}C${r1(x2 - k * (hw + 90))},${y} ${r1(x2 - k * (hw + 70))},${r1(y2 + 72)} ${r1(x2 - k * ht)},${r1(y2 + 62)}`;
  }
  if (Math.abs(x1 - x2) < 5) {
    const k = y2 > y1 ? 1 : -1;
    if (Math.abs(y1 - y2) < 260) return `M${r1(x1 + off)},${r1(y1 + k * hh)}L${r1(x2 + off)},${r1(y2 - k * hv)}`;
    // lion and jaguar: round the leopard
    const s = off < 0 ? -1 : 1, x = x1 + s * (hw + 34);
    return `M${r1(x1 + s * hw)},${r1(y1 + k * 30)}C${x + s * 24},${r1(y1 + k * 80)} ${x + s * 24},${r1(y2 - k * 80)} ${r1(x2 + s * ht)},${r1(y2 - k * 30)}`;
  }
  const k = x2 > x1 ? 1 : -1;
  if (Math.abs(y1 - y2) < 5) return `M${r1(x1 + k * hw)},${r1(y1 + off)}L${r1(x2 - k * ht)},${r1(y2 + off)}`;
  const v = y2 > y1 ? 1 : -1, mid = Math.abs(x2 - x1) * 0.3;
  const yA = y1 + (x1 === POS.tiger[0] || x1 === POS.cheetah[0] ? v * 30 : 0) + off, yB = y2 + (x2 === POS.tiger[0] || x2 === POS.cheetah[0] ? -v * 30 : 0) + off;
  return `M${r1(x1 + k * hw)},${r1(yA)}C${r1(x1 + k * (hw + mid))},${r1(yA)} ${r1(x2 - k * (hw + mid))},${r1(yB)} ${r1(x2 - k * ht)},${r1(yB)}`;
}
/** The past of whoever has the tiger page open, while only now counts: a ghost, shaped as a question. */
export const GHOST = "M215,470C215,384 318,396 300,312S190,246 148,300";
/** Where a number sits on the way from a to b. */
export const MID = { "tiger-lion": [363, 408], "tiger-leopard": [362, 540], "tiger-jaguar": [363, 672], "tiger-cheetah": [530, 657], "lion-cheetah": [694, 408], "leopard-cheetah": [678, 540], "jaguar-cheetah": [694, 672] };
export const chip = ({ id, k, at, txt }) => `<div class="chp ${k}" id="${id}" style="left:${at[0]}px;top:${at[1]}px" data-layout-allow-overlap>${txt}</div>`;
/** The five pages in their places. */
export const mapPages = (p, o = {}) => CATS.map((k) => page({ id: `${p}-p-${k}`, k, x: POS[k][0], y: POS[k][1], ...CARD, lines: 0, ...o })).join("");
export const nowOn = (p, k, o = {}) => now({ id: `${p}-now`, x: POS[k][0], y: POS[k][1], ...CARD, ...o });

// ------------------------------------------------------------------ the table
// px: pixels for one in a hundred. Each bar sits in a window `full` wide and slides in from the
// left (a transform), so its lines never stretch; its number follows its end.
export const TB = { x: 1010, y: 314, rh: 107, cw: 140, hw: 92, px: 1.75, bh: 50, hs: 66, rs: 84, full: 60 };
export const cellX = (t, c) => t.x + t.hw + c * t.cw;
export const rowY = (t, r) => t.y + r * t.rh;
export function table(p, t, { rows = CATS, values = null, cols = true, heads = true, nums = true, fs = 26 } = {}) {
  const o = [];
  if (cols) CATS.forEach((k, c) => o.push(head({ id: `${p}-ch-${c}`, k, x: cellX(t, c) + t.hs / 2 - 2, y: t.y - t.hs / 2 - 12, size: t.hs })));
  rows.forEach((k, r) => {
    const y = rowY(t, r);
    if (heads) o.push(head({ id: `${p}-rh-${r}`, k, x: t.x + t.rs / 2 - 4, y: y + t.rh / 2, size: t.rs }));
    CATS.forEach((c, i) => {
      o.push(`<div class="barw ${c}" id="${p}-w-${r}-${i}" style="left:${r1(cellX(t, i))}px;top:${r1(y + (t.rh - t.bh) / 2)}px;width:${r1(t.full * t.px)}px;height:${t.bh}px"><i id="${p}-b-${r}-${i}" style="transform:translateX(${r1(-(t.full - (values ? values[r][i] : 0)) * t.px)}px)"></i></div>`);
      if (nums) o.push(`<div class="nu${values && values[r][i] === 0 ? " nil" : ""}" id="${p}-n-${r}-${i}" style="left:${r1(cellX(t, i) + 9)}px;top:${r1(y + t.rh / 2 - fs / 2)}px;font-size:${fs}px;transform:translateX(${r1((values ? values[r][i] : 0) * t.px)}px)">${values ? Math.round(values[r][i]) : 0}</div>`);
    });
  });
  return o.join("");
}
/** What the columns are: one line over the heads. */
export const tableLabel = (id, t, txt = "THE NEXT PAGE, IN A HUNDRED CLICKS") => `<div class="lab" id="${id}" style="left:${cellX(t, 0)}px;top:${t.y - t.hs - 44}px">${txt}</div>`;
/** The thin rules between the rows. */
export const tableRules = (t, n = 5) => Array.from({ length: n + 1 }, (_, i) => `<path class="tb-l" d="M${t.x},${r1(rowY(t, i))}H${r1(t.x + t.hw + 5 * t.cw - 8)}"/>`).join("");
