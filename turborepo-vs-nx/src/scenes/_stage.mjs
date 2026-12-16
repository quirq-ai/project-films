// The stage every frame from 01 to 20 is played on: the hill town at the left (what is true), the
// price tag over the middle (the only judge), and at the right the sheet (what the tool believes) or
// the frame's own panel. Places come from town-geo.mjs, so they are the same in every frame.
//
// Colour says one thing each: blue is the change and how far it gets; warm light is a workshop at
// work, and the lamp; green is only ever a tool's own "success". Both tools always get the same.
import { P, rand } from "../../assets/plates/src/lib.mjs";
import { DESK, FRONT, LIST, ROW } from "../../assets/plates/src/front-geo.mjs";
import { HOUSE, IDS, OTHERS, PATHS, REACHED, SHEET, STREET, TAG, inked, lane, mark, onSheet, parts } from "../../assets/plates/src/town-geo.mjs";
export { HOUSE, IDS, OTHERS, PATHS, REACHED, SHEET, STREET, TAG, inked, lane, mark, onSheet, parts };

const n1 = (v) => Math.round(v * 10) / 10;
const pl = (d, sw, cls = "", id = "", st = "") => `<path pathLength="100"${id ? ` id="${id}"` : ""}${cls ? ` class="${cls}"` : ""} stroke-width="${sw}" d="${d}"${st ? ` style="${st}"` : ""}/>`;

// ---------------------------------------------------------------- colours
export const stageCss = (sc) => `
${sc} { --lamp: color-mix(in oklab, oklch(0.88 0.15 90), oklch(0.86 0.15 80) calc(var(--night) * 100%)); --ok: color-mix(in oklab, oklch(0.56 0.15 150), oklch(0.80 0.18 150) calc(var(--night) * 100%)); }
${sc} .st, ${sc} .st > svg { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; }
${sc} .st svg { stroke-linecap: round; stroke-linejoin: round; }
${sc} .plate-svg .K { color: var(--ink); }
${sc} .L-det, ${sc} .plate-hill .L-det { color: color-mix(in oklab, var(--ink2) calc(100% - var(--night) * 38%), var(--bg)); }
${sc} .slope { fill: color-mix(in oklab, var(--ink) 5%, var(--bg)); } ${sc} .s2 { fill: color-mix(in oklab, var(--ink) 6.5%, var(--bg)); } ${sc} .s1 { fill: color-mix(in oklab, var(--ink) 8%, var(--bg)); }
${sc} .wall, ${sc} .board { fill: var(--surface); }
${sc} .roof { fill: color-mix(in oklab, var(--ink) 15%, var(--bg)); }
${sc} .stone, ${sc} .door, ${sc} .wood { fill: color-mix(in oklab, var(--ink) 9%, var(--bg)); }
${sc} .glass { fill: color-mix(in oklab, var(--ink) calc(32% - var(--night) * 30%), var(--bg)); }
${sc} .leaf { fill: color-mix(in oklab, var(--ink) 12%, var(--bg)); }
${sc} .le { stroke: color-mix(in oklab, var(--ink) 70%, var(--bg)); fill: none; stroke-dasharray: 100 110; }
${sc} .li { stroke: color-mix(in oklab, var(--ink) calc(var(--night) * 17%), var(--bg)); fill: none; stroke-dasharray: 100 110; }
${sc} .lb { stroke: var(--link); fill: none; stroke-dasharray: 100 110; }
${sc} .lw { fill: var(--lamp); stroke: none; }
${sc} .halo { opacity: calc(0.16 + var(--night) * 0.84); }
${sc} .halo stop, ${sc} .hstop { stop-color: var(--lamp); }
${sc} .rb rect { fill: var(--link); stroke: var(--ink); } ${sc} .rb text { fill: var(--surface); }
${sc} .puff { fill: color-mix(in oklab, var(--ink) calc(3% + var(--night) * 20%), var(--surface)); }
${sc} .pap { fill: var(--surface); }
${sc} .tagp { fill: var(--surface); }
${sc} svg text { stroke: none; }
${sc} .ttl { position: absolute; left: 118px; top: 196px; font: var(--display-w) 50px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .mem { position: absolute; right: 86px; top: 206px; text-align: right; white-space: nowrap; }
${sc} .mem .ml { font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
${sc} .mem .mv { margin-top: 10px; font: var(--display-w) 52px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
${sc} .nt { position: absolute; left: 1172px; top: 208px; padding: 1px 0 1px 15px; border-left: 2.6px solid var(--link); font: 500 18px/1.36 "JetBrains Mono", monospace; letter-spacing: .3px; color: var(--ink); white-space: nowrap; }
${sc} .mono { font-family: "JetBrains Mono", monospace; }
${sc} .it { font: italic var(--serif-w) 30px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
${sc} .tool { font: var(--display-w) 50px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .abs { position: absolute; white-space: nowrap; }
${sc} .pk rect { fill: var(--ink); stroke: var(--ink); } ${sc} .pk text { fill: var(--surface); }
${sc} .dk { stroke: var(--ink); fill: none; stroke-dasharray: 100 110; }
${sc} .tc { position: absolute; background: var(--surface); border: 2px solid var(--ink); border-radius: 8px; box-shadow: 0 16px 34px -24px rgba(20, 16, 10, calc(.5 + var(--night) * .4)); }
${sc} .tc .th { display: flex; align-items: center; gap: 7px; height: 34px; padding: 0 14px; border-bottom: 1.5px solid var(--line); font: 500 16px/1 "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
${sc} .tc .th i { display: block; width: 9px; height: 9px; border-radius: 50%; border: 1.5px solid var(--muted); } ${sc} .tc .th span { margin-left: 8px; }
${sc} .tc .tb { padding: 12px 16px 13px; font: 500 17px/1.48 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
${sc} .sky .tb { padding: 14px 16px 14px; font-size: 17px; line-height: 1.42; }
${sc} .ck { position: absolute; width: 44px; height: 44px; overflow: visible; } ${sc} .ck circle { fill: var(--ok); } ${sc} .ck path { fill: none; stroke: var(--surface); stroke-width: 4.6; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
${sc} .tool2 { position: absolute; top: 420px; font: var(--display-w) 50px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .should { left: 928px; top: 411px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--link); }
${sc} .bl { font: 500 19px/1 "JetBrains Mono", monospace; color: var(--ink); }
${sc} .bs { font: var(--display-w) 40px/1 var(--display); color: var(--ink); }
${sc} .ax path { stroke: var(--ink2); stroke-width: 1.6; } ${sc} .ax text { fill: var(--muted); }
${sc} .len { position: absolute; height: 25px; background: var(--ink); transform-origin: 0 50%; }
${sc} .tw { position: absolute; top: 432px; width: 388px; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 10px; }
${sc} .tw .nm2 { position: absolute; left: 24px; top: 18px; font: var(--display-w) 56px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .tw .ver { position: absolute; right: 22px; top: 42px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); }
${sc} .tw .hr { position: absolute; left: 24px; right: 22px; height: 1.6px; background: var(--line); }
${sc} .pn .body { fill: var(--surface); } ${sc} .pn .lead { fill: var(--ink); } ${sc} .pn.blue .lead, ${sc} .pn.blue .body { fill: var(--link); } ${sc} .pn .cone { fill: color-mix(in oklab, var(--ink) 9%, var(--surface)); } ${sc} .pn .rub { fill: color-mix(in oklab, var(--ink) 24%, var(--bg)); }
`;

// ---------------------------------------------------------------- smoke
const cloud = (r, n, s) => {
  const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + s, q = r * (0.84 + 0.24 * rand(i, s + 1)); return [q * Math.cos(a), q * 0.84 * Math.sin(a)]; });
  return pts.map((p, i) => { const [x, y] = pts[(i + 1) % n], c = n1(Math.hypot(x - p[0], y - p[1]) * 0.55); return `${i ? "" : `M${P(...p)}`}A${c},${c} 0 0 1 ${P(x, y)}`; }).join("") + "Z";
};
const PUFFS = 6;
/** Smoke over a chimney. The motion helper X.smoke moves the puffs; k makes it larger. */
export const smoke = (p, id, k = 1, at) => {
  const [x, y] = at ?? parts(id).chimney;
  return `<g class="smk" id="${p}-sm-${id}" data-x="${n1(x)}" data-y="${n1(y)}" data-k="${k}">${Array.from({ length: PUFFS }, (_, i) => {
    const s = i * 5 + Math.max(0, IDS.indexOf(id)) * 3 + 2, r = 11;
    return `<g class="pf" opacity="0">${`<path class="puff" stroke-width="1.5" d="${cloud(r, 6 + (i % 2), s)}"/><path stroke-width="1" d="M${P(-r * 0.45, r * 0.1)}q${P(r * 0.3, -r * 0.55)} ${P(r * 0.72, -r * 0.08)}M${P(r * 0.02, r * 0.46)}q${P(r * 0.34, -r * 0.2)} ${P(r * 0.5, r * 0.02)}"/>`}</g>`;
  }).join("")}</g>`;
};

// ---------------------------------------------------------------- the lamp
/** A table lamp standing at (0, 0), h high. */
export const lampArt = (h) => {
  const u = h / 100;
  const q = (d) => d.replace(/-?[\d.]+/g, (v) => n1(Number(v) * u));
  return { shade: q("M-17,-100L17,-100L34,-56L-34,-56Z"), lines: q("M-9,-100L-18,-56M0,-100L0,-56M9,-100L18,-56"), base: q("M-3,-56L-3,-46Q-12,-40 -11,-27Q-10,-12 -4,-9L-4,-5Q-18,-4 -20,0L20,0Q18,-4 4,-5L4,-9Q10,-12 11,-27Q12,-40 3,-46L3,-56Z"), glow: q("M-44,-78L-58,-84M44,-78L58,-84M-40,-50L-54,-42M40,-50L54,-42M0,-112L0,-126") };
};
const LAMP = (() => { const [x, y, w, h] = parts("shop").win; return [x + w * 0.6, y + h - 1, 34]; })();

// ---------------------------------------------------------------- the town
/** What can be laid over the houses. Each option takes a list of parts, or true for all twelve. */
export function town(ctx, p, o = {}) {
  const list = (v) => (v === true ? IDS : v ?? []);
  const bars = (id) => { const { win: [x, y, w, h], h: H } = parts(id); return H.row === 3 ? "" : `<path stroke-width="1.2" d="M${P(x + w / 2, y)}v${h}M${P(x, y + h / 2)}h${w}"/>`; };
  const lit = (id) => { const { win: [x, y, w, h] } = parts(id); return `<g class="lit" id="${p}-w-${id}"><circle class="halo"${HOUSE[id].row ? "" : ` clip-path="url(#${p}-gr)"`} cx="${n1(x + w / 2)}" cy="${n1(y + h / 2)}" r="${id === "shop" ? 120 : 78}" fill="url(#${p}-hg)" stroke="none"/><rect class="lw" x="${n1(x)}" y="${n1(y)}" width="${w}" height="${h}"/>${bars(id)}<rect stroke-width="1.5" x="${n1(x)}" y="${n1(y)}" width="${w}" height="${h}"/></g>`; };
  const reach = (id) => { const { board: [x, y, w, h], fs, h: H } = parts(id); return `<g class="rb" id="${p}-rb-${id}"><rect stroke-width="1.3" x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${h}"/><text data-layout-allow-overlap x="${H.x}" y="${n1(y + h / 2 + fs * 0.33)}" text-anchor="middle" font-size="${fs}" font-weight="${H.big || H.row === 3 ? 600 : 500}" class="mono">${id}</text></g>`; };
  const crate = (id) => { const H = HOUSE[id], x = H.x + H.w / 2 + 7, y = H.y, w = 20, h = 17; return `<g class="cp" id="${p}-cp-${id}"><path class="pap" stroke-width="1.5" d="M${P(x, y)}v${-h}h${w}v${h}Z"/><path stroke-width="1" d="M${P(x + 3, y - h)}v${h}M${P(x + w - 3, y - h)}v${h}M${P(x + 3, y - 3)}L${P(x + w - 3, y - h + 3)}"/></g>`; };
  const paper = (id) => { const { door: [x, y, w, h] } = parts(id), a = x + w / 2 - 7, b = y + h * 0.22; return `<g class="dl" id="${p}-dl-${id}"><path class="pap" stroke-width="1.2" d="M${P(a, b)}h14v16h-14Z"/><path stroke-width="1.1" d="M${P(a + 3, b + 4)}h8M${P(a + 3, b + 8)}h6M${P(a + 3, b + 12)}h8"/></g>`; };
  const blue = o.blue === true ? PATHS.map((q) => q.key) : o.blue ?? [];
  const pick = (id) => reach(id).replace('class="rb"', 'class="pk"').replace(`${p}-rb-`, `${p}-pk-`);
  const L = lampArt(LAMP[2]);
  const lamp = `<g transform="translate(${n1(LAMP[0])} ${n1(LAMP[1])})"><path class="pap" stroke-width="1.4" d="${L.shade}"/><path class="pap" stroke-width="1.2" d="${L.base}"/></g>`;
  const lampOn = `<g id="${p}-lampon" transform="translate(${n1(LAMP[0])} ${n1(LAMP[1])})"><path class="lw" d="${L.shade}"/><path stroke-width="1.4" d="${L.shade}"/><path stroke-width="1" d="${L.glow}"/></g>`;
  return `<div class="st town" id="${p}-town">${ctx.plate("hill")}
<svg viewBox="0 0 1600 1000" fill="none" stroke="currentColor" id="${p}-lanes"><g class="edges">${PATHS.map((q) => pl(lane(q), 9.8, "le", `${p}-le-${q.key}`)).join("")}</g><g class="inner">${PATHS.map((q) => pl(lane(q), 7, "li", `${p}-li-${q.key}`)).join("")}</g><g>${PATHS.filter((q) => blue.includes(q.key)).map((q) => pl(lane(q), 5, "lb", `${p}-lb-${q.key}`)).join("")}${PATHS.filter((q) => (o.dark ?? []).includes(q.key)).map((q) => pl(lane(q), 7.6, "dk", `${p}-dk-${q.key}`)).join("")}</g></svg>
${ctx.plate("houses")}
<svg viewBox="0 0 1600 1000" fill="none" stroke="currentColor"><defs><radialGradient id="${p}-hg"><stop class="hstop" offset="0" stop-opacity="0.55"/><stop class="hstop" offset="0.4" stop-opacity="0.2"/><stop class="hstop" offset="1" stop-opacity="0"/></radialGradient><clipPath id="${p}-gr"><rect x="0" y="0" width="1600" height="${STREET[0]}"/></clipPath></defs>
${lamp}${list(o.lit).map(lit).join("")}${list(o.lit).includes("shop") || o.lamp ? lampOn : ""}${list(o.reach).map(reach).join("")}${list(o.pick).map(pick).join("")}${list(o.copies).map(crate).join("")}${list(o.lists).map(paper).join("")}${o.over ?? ""}${[...list(o.smoke)].reverse().map((id) => smoke(p, id, id === "shop" ? 1.35 : 1)).join("")}${o.flag ? flag(p, o.flag) : ""}</svg></div>`;
}

/** The weathervane on the shop's roof: it points at the tool that is spoken of (frames 01 and 20), and at rest
 *  it points at you: the second group is the arrow seen from the front. */
export const vane = (p) => `<g><path stroke-width="3" d="M752,281V170"/><circle class="pap" stroke-width="2" cx="752" cy="162" r="5"/><path stroke-width="2" d="M738,222h28M752,209v26"/><circle class="pap" stroke-width="1.8" cx="752" cy="222" r="3.6"/>
<g id="${p}-vane"><path class="pap" stroke-width="2.2" d="M702,184H790V173L824,187L790,201V190H702L709,187Z"/><path class="pap" stroke-width="2.2" d="M684,171h22l11,16l-11,16h-22l10,-16Z"/><path stroke-width="1.2" d="M692,175l8,12l-8,12M796,181v12M802,183.500v7"/></g>
<g id="${p}-vanef"><path stroke-width="2.2" d="M744,179l-7,-7M760,179l7,-7M744,195l-7,7M760,195l7,7"/><circle class="pap" stroke-width="2.2" cx="752" cy="187" r="11.500"/><circle cx="752" cy="187" r="3.2" stroke="none" style="fill: var(--ink)"/></g></g>`;

/** The flag on the tax's house: the tax in force, 20 or 21 percent. */
export const POLE = [190, 790, 676];
export function flag(p, now) {
  const [x, y0, y1] = POLE, w = 78, h = 50, d = `M${P(x, y1 + 6)}C${P(x - w * 0.3, y1 - 2)} ${P(x - w * 0.62, y1 + 15)} ${P(x - w, y1 + 5)}V${y1 + 5 + h}C${P(x - w * 0.62, y1 + 15 + h)} ${P(x - w * 0.3, y1 - 2 + h)} ${P(x, y1 + 6 + h)}Z`;
  const t = (v, on) => `<g id="${p}-f${v}"${on ? "" : ' opacity="0"'}><path class="${v === 21 ? "fl21" : "pap"}" stroke-width="2" d="${d}" ${v === 21 ? 'style="fill: var(--link)"' : ""}/><text x="${x - w / 2}" y="${y1 + 45}" text-anchor="middle" font-size="41" class="display" ${v === 21 ? 'style="fill: var(--surface)"' : 'style="fill: var(--ink)"'}>${v}%</text></g>`;
  return `<g id="${p}-flag"><path stroke-width="3" d="M${P(x, y0)}V${y1}"/><circle stroke-width="1.6" class="pap" cx="${x}" cy="${y1 - 3}" r="3.4"/>${t(20, now === 20)}${t(21, now === 21)}</g>`;
}

// ---------------------------------------------------------------- the price tag
export function tag(p, now, o = {}) {
  const { x, y, w, h, hole: [hx, hy] } = TAG, L = lampArt(138), c = 44;
  const body = `M${P(x + c, y)}H${x + w - 10}Q${P(x + w, y)} ${P(x + w, y + 10)}V${y + h - 10}Q${P(x + w, y + h)} ${P(x + w - 10, y + h)}H${x + c}L${P(x, y + h - c)}V${y + c}Z`;
  const inner = `M${P(x + c + 3, y + 7)}H${x + w - 12}Q${P(x + w - 7, y + 7)} ${P(x + w - 7, y + 12)}V${y + h - 12}Q${P(x + w - 7, y + h - 7)} ${P(x + w - 12, y + h - 7)}H${x + c + 3}L${P(x + 7, y + h - c - 3)}V${y + c + 3}Z`;
  const num = (v) => `<text data-layout-allow-overlap id="${p}-n${v}" x="1009" y="380" text-anchor="middle" font-size="172" class="display" style="fill: var(--ink)" ${now === v ? "" : 'opacity="0"'}>${v}</text>`;
  return `<div class="st" id="${p}-tagw"><svg viewBox="0 0 1600 1000" fill="none" stroke="currentColor"><path id="${p}-string" pathLength="100" stroke-width="1.7" stroke-dasharray="100 110" d="M${P(LAMP[0] + 3, LAMP[1] - 17)}C${P(LAMP[0] + 34, LAMP[1] + 4)} ${P(hx - 34, hy + 34)} ${P(hx, hy)}"/>
<g id="${p}-tag"><path class="tagp" stroke-width="2.6" d="${body}"/><path stroke-width="1" d="${inner}"/><circle stroke-width="1.6" class="hole" cx="${hx}" cy="${hy}" r="11"/><circle stroke-width="2" cx="${hx}" cy="${hy}" r="5.5" style="fill: var(--bg)"/>
<g transform="translate(867 384)"><path class="lw" id="${p}-tl" d="${L.shade}"/><path stroke-width="2.1" d="${L.shade}"/><path stroke-width="1" d="${L.lines}"/><path stroke-width="1.9" class="pap" d="${L.base}"/></g>
<text x="919" y="244" font-size="15" letter-spacing="2" font-weight="500" class="mono" style="fill: var(--ink2)">THE LAMP COSTS</text>
${num(120)}${num(121)}${o.extra ?? ""}</g></svg></div>`;
}

/** The seven paths that the change takes: from the tax up to the shop. */
export const CHANGE = PATHS.filter((q) => REACHED.includes(q.from) && REACHED.includes(q.to)).map((q) => q.key);

/** A terminal with a tool's own last lines, word for word. The same card for both tools. */
export const term = (p, id, style, cmd, text) => `<div class="tc" id="${p}-${id}" style="${style}"><div class="th"><i></i><i></i><i></i><span>${cmd}</span></div><div class="tb">${text}</div></div>`;
/** The same, small, in the sky at the left: only the last lines, with the check beside them. */
export const last = (p, text, w = 444) => `<div class="tc sky" id="${p}-last" style="left:118px;top:262px;width:${w}px"><div class="tb">${text}</div></div>${check(p, "ok", `left:${118 + w - 60}px;top:279px`)}`;
/** The tool ended well (exit 0). */
export const check = (p, id, style) => `<svg class="ck" id="${p}-${id}" style="${style}" viewBox="0 0 44 44"><circle cx="22" cy="22" r="22"/><path pathLength="100" d="M11.5,23L19,30.5L33,14.5"/></svg>`;
/** What the tag should say, under the tag: only when it is wrong. */
export const should = (p) => `<div class="abs should" id="${p}-should">should be 121</div>`;
/** Two lengths on one scale, 124 px to a second: the same place and the same scale in 07 and 17. */
export const SEC = { x: 1010, px: 124, y: 834 };
export const lengths = (p, rows) => `<div class="st ax" id="${p}-ax"><svg viewBox="0 0 1600 1000" fill="none"><path d="M${SEC.x},${SEC.y}H${SEC.x + 6 * SEC.px}"/>${Array.from({ length: 7 }, (_, i) => `<path d="M${SEC.x + i * SEC.px},${SEC.y}v9"/><text x="${SEC.x + i * SEC.px}" y="${SEC.y + 30}" text-anchor="${i ? "middle" : "start"}" font-size="18" class="mono">${i}${i === 6 ? " s" : ""}</text>`).join("")}</svg></div>${rows.map(([id, y, name, s]) => `<div class="abs bl" style="left:${SEC.x}px;top:${y}px">${name}</div><div class="len" id="${p}-${id}" style="left:${SEC.x}px;top:${y + 29}px;width:${n1(s * SEC.px)}px"></div><div class="abs bs" id="${p}-${id}s" style="left:${n1(SEC.x + s * SEC.px + 14)}px;top:${y + 21}px">${s} s</div>`).join("")}`;
/** A pencil, its point at 0,0. X.write moves it along the lines that it draws. */
export const pencil = (p, id, blue) => `<g class="pn${blue ? " blue" : ""}" id="${p}-${id}" opacity="0"><g transform="rotate(-54)"><path class="cone" stroke-width="1.8" d="M8,-2.6L31,-9.5Q27,-6 31,-3.4Q27,0 31,3.4Q27,6 31,9.5L8,2.6Z"/><path class="lead" stroke-width="1.4" d="M0,0L10,-3.4V3.4Z"/><path class="body" stroke-width="2" d="M31,-9.5H118V9.5H31Q27,6 31,3.4Q27,0 31,-3.4Q27,-6 31,-9.5Z"/><path stroke-width="1.1" d="M31,-3.4H118M31,3.4H118"/><path class="cone" stroke-width="1.8" d="M118,-10H134V10H118Z"/><path stroke-width="1.1" d="M123,-10V10M129,-10V10"/><path class="rub" stroke-width="1.8" d="M134,-9H142Q150,-9 150,0Q150,9 142,9H134Z"/></g></g>`;

/** FROM MEMORY: the other half of the HUD's counter, under the badge. */
export const mem = (p, v) => `<div class="mem" id="${p}-memw"><div class="ml">FROM MEMORY</div><div class="mv" id="${p}-mem">${v}</div></div>`;
/** Small print: always in the same place, right of the tag. */
export const note = (p, id, text) => `<div class="nt" id="${p}-${id}">${text}</div>`;

// ---------------------------------------------------------------- the sheet
export const sheetCss = (sc) => `
${sc} .sheet .paperf { fill: var(--surface); stroke: none; }
${sc} .sheet .L-con { opacity: .5; }
${sc} .sheet .mk path, ${sc} .sheet .mk rect { fill: var(--bg); }
${sc} .sheet .mk text { fill: var(--ink); }
${sc} .sheet .mb path, ${sc} .sheet .mb rect { fill: var(--link); } ${sc} .sheet .mb text { fill: var(--surface); }
${sc} .sheet .ik { stroke: var(--ink); fill: none; stroke-dasharray: 100 110; }
${sc} .sheet .nk { stroke: var(--link); fill: none; stroke-dasharray: 100 110; }
${sc} .sheet .hd { position: absolute; left: ${SHEET.x + 34}px; top: ${SHEET.y + 34}px; font: var(--display-w) 50px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .sheet .hs { position: absolute; left: ${SHEET.x + 36}px; top: ${SHEET.y + 92}px; font: italic var(--serif-w) 25px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
`;
const markArt = (id, cls, gid) => {
  const m = mark(id), a = m.x - m.w / 2, b = m.y - m.h, c = parts(id).k.chim > 0.5 ? m.x + m.w * 0.27 : m.x - m.w * 0.27 - 9, t = b - m.roof * 0.46;
  return `<g class="${cls}" id="${gid}"><path stroke-width="1.5" d="M${P(c, t + 6)}v-13h9v13"/><path stroke-width="2" d="M${P(a, m.y)}V${n1(b)}L${P(m.x, m.top)}L${P(a + m.w, b)}V${n1(m.y)}Z"/><text${cls === "mb" ? " data-layout-allow-overlap" : ""} x="${n1(m.x)}" y="${n1(m.y - (m.big ? 10 : 10))}" text-anchor="middle" font-size="${m.big ? 24 : 16.5}" font-weight="${m.big ? 600 : 500}" class="mono">${id}</text></g>`;
};
/** o.ink: the lines from the lists (keys, or true). o.found: lines found in the code, in blue, beside the
 *  ink if there is ink. o.full: marks that can fill, when the tool knows a part must be built. */
export function sheet(ctx, p, o = {}) {
  const keys = (v) => (v === true ? PATHS.map((q) => q.key) : v ?? []), ink = keys(o.ink), found = keys(o.found);
  const plate = ctx.plate("sheet"), cut = (cls) => plate.replace(/<g class="L-con"[\s\S]*<\/g>\s*(?=<\/svg>)/, (m) => [...m.matchAll(/<g class="K K-(\w+)"[\s\S]*?<\/g>/g)].find((x) => x[1] === cls)[0]);
  const { x, y, w, h } = SHEET;
  return `<div class="st sheet" id="${p}-sheet"><div class="st" id="${p}-paper"><svg viewBox="0 0 1600 1000"><rect class="paperf" id="${p}-paperf" x="${x}" y="${y}" width="${w}" height="${h}"/></svg>${plate.replace(/<g class="K [\s\S]*(?=<\/svg>)/, "")}
<svg viewBox="0 0 1600 1000" fill="none" stroke="currentColor">${PATHS.filter((q) => ink.includes(q.key)).map((q) => pl(inked(q), 3, "ik", `${p}-ik-${q.key}`)).join("")}${PATHS.filter((q) => found.includes(q.key)).map((q) => pl(inked(q, ink.includes(q.key) ? 6 : 0), 3.6, "nk", `${p}-nk-${q.key}`)).join("")}
${IDS.map((id) => markArt(id, "mk", `${p}-mk-${id}`)).join("")}${(o.full ?? []).map((id) => markArt(id, "mb", `${p}-mb-${id}`)).join("")}${o.over ?? ""}</svg>
${o.head === undefined ? "" : `<div class="hd" id="${p}-hd">${o.head}</div>`}${o.sub === undefined ? "" : `<div class="hs" id="${p}-hs">${o.sub}</div>`}</div>
<div class="st" id="${p}-batten">${cut("batten")}</div><div class="st" id="${p}-roll">${cut("roll")}</div></div>`;
}

// ---------------------------------------------------------------- the price's workshop, close up
export const frontCss = (sc) => `
${sc} .front .K-left, ${sc} .front .K-right { color: var(--ink); }
${sc} .front .room { fill: color-mix(in oklab, var(--ink) 26%, var(--bg)); } ${sc} .front .iron { fill: color-mix(in oklab, var(--ink) 34%, var(--bg)); } ${sc} .front .hole { fill: var(--ink); }
${sc} .front .L-main path:not([class]) { fill: none; }
${sc} .front text { font-family: "JetBrains Mono", monospace; font-weight: 500; fill: var(--ink); white-space: pre; }
${sc} .front .small { fill: var(--muted); }
${sc} .front .ul { stroke: var(--link); fill: none; stroke-width: 3.6; stroke-dasharray: 100 110; } ${sc} .front .ui { stroke: var(--ink); fill: none; stroke-width: 3; stroke-dasharray: 100 110; }
${sc} .slip { position: absolute; left: 224px; top: 792px; padding: 5px 16px 7px; background: var(--surface); border: 2px solid var(--ink); border-radius: 3px; font: italic var(--serif-w) 31px/1.15 var(--serif); color: var(--ink); white-space: nowrap; }
`;
/** The list on the door and the code in the window. Each line is [id, text]; an empty text waits. */
export function front(ctx, p, { list, code, over = "" }) {
  const lines = (rows, x, ys, size) => rows.map(([id, t], i) => (t ? `<text id="${p}-${id}" x="${x}" y="${ys[i]}" font-size="${size}">${t.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text>` : "")).join("");
  const plate = ctx.plate("front"), leaves = [...plate.matchAll(/<g class="K K-(left|right)"[\s\S]*?<\/g>/g)].map((m) => m[0]), rest = leaves.reduce((a, g) => a.replace(g, ""), plate);
  return `<div class="st front" id="${p}-front">${rest}<svg viewBox="0 0 1600 1000" fill="none" stroke="currentColor">
<text x="336" y="384" text-anchor="middle" font-size="46" style="font-weight:600">price</text>
<text class="small" x="${LIST.x + LIST.w / 2}" y="${LIST.y + 35}" text-anchor="middle" font-size="16.5" letter-spacing="1">package.json</text>${lines(list, LIST.x + 15, ROW.list, 19.5)}
${lines(code, DESK.x + 13, ROW.code, 18.8)}${over}${leaves.join("")}</svg></div>`;
}
/** A line under a line of writing: under(p, "u2", "list", 1, 2, 18) goes under characters 2 to 18 of the list's second line. */
export const under = (p, id, where, row, a, b, cls = "ul") => {
  const [x, size] = where === "list" ? [LIST.x + 15, 19.5] : [DESK.x + 13, 18.8];
  return `<path id="${p}-${id}" class="${cls}" pathLength="100" d="M${n1(x + a * size * 0.6)},${ROW[where][row] + 8}H${n1(x + b * size * 0.6)}"/>`;
};
export { DESK, FRONT, LIST, ROW };
