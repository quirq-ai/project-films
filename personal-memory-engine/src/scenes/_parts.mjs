// What the scenes share: the house in its one place, the card in its one drawing, and the two
// or three kinds of label. The house, the yard and the rest are sheets drawn in the film's own
// pixels (assets/plates/src/sheet.mjs), so a position in a *-geo.mjs file is a position on the
// screen. Scenes import this when they are built; `motion` runs on its own and cannot.

import { esc } from "./_esc.mjs";
export { esc };

export const REMARK = ["No calls before ten.", "I walk my daughter to school."];
export const CHANGE = ["She takes the bus now.", "Nine is fine."];

// ------------------------------------------------------------------ the house
/** The house. `on` are the rooms this frame is about (full ink, the rest steps back), `hide`
 *  the parts that are not there yet. With on: "all" the whole house is in full ink. `under`
 *  puts a card behind a part, such as the wires of the tray: { tray: mini({ ... }) }. */
export const house = (ctx, p, { on = [], hide = [], under = {} } = {}) => {
  let h = ctx.plate("house");
  if (on !== "all") for (const k of on) h = h.replace(`class="K K-${k}"`, `class="K K-${k} on"`);
  for (const k of hide) h = h.replace(new RegExp(`class="K K-${k}( on)?"`), `class="K K-${k} gone"`);
  for (const [k, m] of Object.entries(under)) h = h.replace(`<g class="K K-${k}`, () => `${m}\n<g class="K K-${k}`);
  return `<div class="house${on === "all" ? " full" : ""}" id="${p}-house">${h}</div>`;
};
export const houseCss = (sc) => `
${sc} .house, ${sc} .sheet { position: absolute; inset: 0; --pencil: color-mix(in oklab, var(--ink) 50%, var(--bg)); }
${sc} .house .L-main, ${sc} .house .L-det, ${sc} .house .K { color: var(--pencil); }
${sc} .house .K.on, ${sc} .house.full .L-main, ${sc} .house.full .K { color: var(--ink); }
${sc} .house.full .L-det { color: var(--ink2); }
${sc} .house .K.gone { display: none; }
${sc} .sheet .K { color: var(--ink); }
${sc} .plate-svg .solid { fill: var(--bg); }
${sc} .plate-svg .ink { fill: currentColor; }
${sc} .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
${sc} .homelab { position: absolute; left: 122px; top: 238px; font: 500 18px/1.55 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
`;
export const homeLabel = (p) => `<div class="homelab" id="${p}-home">HOME:<br>YOUR MACHINE</div>`;

// ------------------------------------------------------------------ the card
/** The card, drawn once: a sheet with one corner folded and a rule under its date. The same
 *  drawing at every size; `me` is the remark, always in the accent. `top` starts the text under
 *  the rule instead of centring it, and `extra` is markup that moves with the card. */
export const card = ({ id, me = false, x, y, w, h, date = "", lines = [], size = 30, cls = "", attr = "", top = false, extra = "" }) => {
  const f = Math.round(Math.min(h * 0.2, 34)), ry = Math.round(size * 0.62 + 24);
  const head = date ? `<path class="r" d="M18,${ry}H${w - 18}"/>` : "";
  return `<div class="cd${me ? " me" : ""} ${cls}" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px" ${attr}>
<svg viewBox="0 0 ${w} ${h}"><path class="b" d="M1,1H${w - f}L${w - 1},${f}V${h - 1}H1Z"/><path class="f" d="M${w - f},1V${f}H${w - 1}Z"/>${head}</svg>
${date ? `<span class="d" style="top:${Math.round((ry - 17) / 2) + 1}px">${esc(date)}</span>` : ""}<div class="t" style="font-size:${size}px;${top ? "align-items:flex-start;padding-top:8px;" : ""}top:${date ? ry : 0}px;height:${date ? h - ry : h}px"><div>${lines.map((l, i) => `<span class="ln ln${i}" id="${id}-l${i}">${esc(l)}</span>`).join("")}</div></div>${extra}</div>`;
};
/** A card that is typed as it is said: every line gets a cursor right behind its last letter, as
 *  part of the line, so it stands where the letters end however wide they are. Ids: <line>-c.
 *  `who` picks one card where there are two. */
export const typed = (html, who = "") => html.replace(/<span class="ln ln(\d)" id="([^"]+)">([^<]*)<\/span>/g, (m, i, id, t) => !id.startsWith(who) ? m : `<span class="ln ln${i}"><span id="${id}">${t}</span><i class="cur" id="${id}-c"></i></span>`);
export const cardCss = (sc) => `
${sc} .cd { position: absolute; color: var(--ink); }
${sc} .cd > svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
${sc} .cd .b { fill: var(--surface); stroke: currentColor; stroke-width: 2.4; stroke-linejoin: round; }
${sc} .cd .f { fill: color-mix(in oklab, currentColor 14%, var(--surface)); stroke: currentColor; stroke-width: 2; stroke-linejoin: round; }
${sc} .cd .r { fill: none; stroke: currentColor; stroke-width: 1.3; opacity: 0.5; }
${sc} .cd.me { color: var(--link); }
${sc} .cd.me .b { fill: color-mix(in oklab, var(--link) 9%, var(--surface)); }
${sc} .cd .d { position: absolute; left: 20px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
${sc} .cd.me .d { color: var(--link); }
${sc} .cd .t { position: absolute; left: 20px; right: 14px; display: flex; align-items: center; font-family: var(--serif); font-weight: var(--serif-w); line-height: 1.22; color: var(--ink); white-space: nowrap; }
${sc} .cd .ln { display: block; height: 1.22em; }
${sc} .cd .cur { display: inline-block; position: relative; width: 0; height: 0; }
${sc} .cd .cur::after { content: ""; position: absolute; left: 3px; bottom: -0.2em; width: calc(1.6px + 0.042em); height: 1em; background: var(--ink); }
${sc} .cd.me .cur::after { background: var(--link); }
`;
/** The same card, small, inside the house: centred on its own origin, placed by the scene. */
export const mini = ({ id = "", me = false, x = 0, y = 0, w = 40, h = 27, cls = "", o = 1 }) => {
  const a = w / 2, b = h / 2, f = h * 0.3;
  return `<g class="mc${me ? " me" : ""} ${cls}" ${id ? `id="${id}"` : ""} transform="translate(${x},${y})"${o === 1 ? "" : ` opacity="${o}"`}><path class="b" d="M${-a},${-b}H${a - f}L${a},${f - b}V${b}H${-a}Z"/><path class="f" d="M${a - f},${-b}V${f - b}H${a}Z"/><path class="w" d="M${-a + w * 0.15},${-b + h * 0.42}H${a - w * 0.34}M${-a + w * 0.15},${-b + h * 0.7}H${a - w * 0.2}"/></g>`;
};
export const miniCss = (sc) => `
${sc} .mc { color: var(--ink); }
${sc} .mc path { stroke-dasharray: none; stroke: currentColor; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
${sc} .mc .b { fill: var(--surface); } ${sc} .mc .f { fill: color-mix(in oklab, currentColor 25%, var(--surface)); stroke-width: 1.4; } ${sc} .mc .w { fill: none; stroke-width: 1.7; }
${sc} .mc.me { color: var(--link); }
${sc} .mc.me .b { fill: color-mix(in oklab, var(--link) 22%, var(--surface)); }
`;
/** The remark's own drawer: the front takes the accent once the card is in it. */
export const drawerFront = ({ id, x, y, w, h, me = true }) => `<g class="df${me ? " me" : ""}" id="${id}"><rect x="${x + 1.5}" y="${y + 1.5}" width="${w - 3}" height="${h - 3}"/><path class="h" d="M${x + 8},${y + 6}h16v7h-16Z"/><path class="l" d="M${x + 10.5},${y + 9.5}h11"/><circle cx="${x + 16}" cy="${y + 21}" r="2.4"/></g>`;
export const drawerCss = (sc) => `
${sc} .df { color: var(--ink); } ${sc} .df.me { color: var(--link); }
${sc} .df rect { fill: color-mix(in oklab, currentColor 24%, var(--bg)); stroke: currentColor; stroke-width: 2.2; }
${sc} .df .h { fill: var(--surface); stroke: currentColor; stroke-width: 1.1; } ${sc} .df .l { stroke: currentColor; stroke-width: 3; stroke-linecap: round; } ${sc} .df circle { fill: none; stroke: currentColor; stroke-width: 1.2; }
`;

// ------------------------------------------------------------------ words beside the drawings
export const wordsCss = (sc) => `
${sc} .tag { position: absolute; font: 500 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--muted); white-space: nowrap; }
${sc} .fine { position: absolute; font: 400 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 0.2px; color: var(--muted); white-space: nowrap; }
${sc} .say { position: absolute; font: italic var(--serif-w) 31px/1.25 var(--serif); color: var(--ink2); white-space: nowrap; }
${sc} .say.hot, ${sc} .tag.hot { color: var(--link); }
${sc} .ttl { position: absolute; font: var(--display-w) 56px/1.04 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .ov .go { fill: none; stroke: var(--ink); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
${sc} .ov .hot { fill: none; stroke: var(--link); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
${sc} .ov .one { stroke-dasharray: 100 110; }
`;
export const css = (sc) => houseCss(sc) + cardCss(sc) + miniCss(sc) + drawerCss(sc) + wordsCss(sc);

/** A sheet with only some of its groups, for a drawing that stands partly in front of a card. */
export const only = (ctx, plate, keys) => ctx.plate(plate).replace(/<g class="K K-(\w+)"[\s\S]*?\n<\/g>/g, (m, k) => (keys.includes(k) ? m : ""));

/** One group of a sheet, to be placed and moved by the scene inside its own svg. */
export const group = (ctx, plate, key) => ctx.plate(plate).match(new RegExp(`<g class="K K-${key}"[\\s\\S]*?\\n</g>`))[0];

/** An arrow's head at the end of a line, for paths that are drawn on: its own element. */
export const head = (x, y, deg, s = 12) => {
  const r = (deg * Math.PI) / 180, p = (q) => `${(x + s * Math.cos(r + q)).toFixed(1)},${(y + s * Math.sin(r + q)).toFixed(1)}`;
  return `M${p(Math.PI - 0.42)}L${x},${y}L${p(Math.PI + 0.42)}`;
};
