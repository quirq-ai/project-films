// The stage of frames 02 to 17: the world plate at 1:1, with the things that move laid over it in
// the same pixels. Places come from world-geo.mjs, the heron from the lab (lab/draw.mjs), so the
// drawing on the wagon, on the notice and on the phone is the file the lab really sent.

import { NOTICE, SLIPS, BOOK, STOP, RAIL, EASEL, PHONE, wirePath } from "../../assets/plates/src/world-geo.mjs";
import { heron } from "../../lab/draw.mjs";

export { NOTICE, SLIPS, BOOK, STOP, RAIL, EASEL, PHONE, wirePath };
const P = `pathLength="100"`;

/** Parts of the plate that only some frames show. Everything else is always there. */
const SOMETIMES = ["standin", "join", "joinacc", "sidingacc", "branch", "branchacc", "bufferr", "night", "dark", "place", "wing", "ghsign", "gitsign"];

const gone = {};
export const worldCss = (sc, { show = [], hide = [] } = {}) => {
  gone[sc.slice(1)] = [...SOMETIMES.filter((k) => !show.includes(k)), ...hide];
  return `
${sc} .cam { position: absolute; inset: 0; transform-origin: 0 0; }
${sc} .pw, ${sc} .ov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
${sc} .plate-svg .f, ${sc} .ov .f { fill: var(--bg); stroke: none; }
${sc} .plate-svg .s, ${sc} .ov .s { fill: var(--surface); }
${sc} .plate-svg .s, ${sc} .plate-svg .m, ${sc} .plate-svg .t { color: var(--ink); }
${sc} .plate-svg .d { color: var(--ink2); }
${sc} .plate-svg .c { color: var(--con); }
${sc} .plate-svg .a { color: var(--link); }
${sc} .ov { fill: none; stroke: var(--ink); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
${sc} .ov text { stroke: none; fill: var(--ink); }
${sc} .ov .a { stroke: var(--link); }
${sc} .ov .d { stroke: var(--ink2); stroke-width: 1.2; }
${sc} .ov .sh { fill: var(--ink); stroke: none; opacity: 0.09; }
${sc} .ov text.mu { fill: var(--muted); }
${sc} .ov text.li { fill: var(--link); }
${sc} .ov .pen { stroke-dasharray: 100 110; }
${sc} .ov .msg { stroke: var(--link); stroke-width: 7; stroke-dasharray: 9 17 34 17 9 17 34 17 9 4000; }
${sc} .ov .hr { overflow: hidden; }
${sc} .hr .pg { fill: color-mix(in oklab, #fbf8ef calc(100% - var(--night) * 16%), #000); }
${sc} .small { position: absolute; left: 120px; top: 196px; font: 400 17px/1.3 "JetBrains Mono", monospace; letter-spacing: 2.2px; color: var(--ink2); white-space: nowrap; }
${sc} .small::before { content: ""; display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--link); margin-right: 14px; vertical-align: 2px; }
${sc} .card { position: absolute; left: 120px; top: 234px; padding: 12px 28px 14px; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 34px 60px -30px rgba(28,27,24,.42); font: 400 21px/30px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
${sc} .card .ps { color: var(--link); }
${sc} .card .q { color: var(--ink2); }
${sc} .card .l { color: var(--link); }
${sc} .card div { height: 30px; }
`;
};

/** A part that a frame never shows is left out of its page, not only hidden. */
const without = (svg, names) => {
  for (const name of names) {
    const from = svg.search(new RegExp(`<g class="K K-${name}"`));
    if (from < 0) throw new Error(`no part "${name}" in the plate`);
    let depth = 0, at = from;
    do {
      const open = svg.indexOf("<g", at), close = svg.indexOf("</g>", at);
      if (open >= 0 && open < close) { depth++; at = open + 2; } else { depth--; at = close + 4; }
    } while (depth > 0);
    svg = svg.slice(0, from) + svg.slice(at);
  }
  return svg;
};

/** The stage: the plate, then `over` (SVG marks in the same pixels) on top of it. */
export const world = (ctx, p, over = "", cls = "") => `<div class="cam ${cls}" id="${p}-cam" data-layout-allow-overlap><div class="pw">${without(ctx.plate("world"), gone[p])}</div><svg class="ov" id="${p}-ov" viewBox="0 0 1920 1080">${over}</svg></div>`;

/** Text on your computer's screen, at the left above the wire. Lines: [class, text, id?]; "c" is typed after a prompt. */
export const card = (ctx, id, lines, style = "") => `<div class="card" id="${id}"${style ? ` style="${style}"` : ""}>${lines.map(([c, s], i) => c === "c" ? `<div id="${id}-l${i}"><span class="ps">$ </span><span id="${id}-c${i}" data-text="${ctx.esc(s).replace(/"/g, "&quot;")}">${ctx.esc(s)}</span></div>` : `<div class="${c}" id="${id}-l${i}">${ctx.esc(s)}</div>`).join("")}</div>`;

/** An exception or a label in small print, always in the same place under the figure's line. */
export const small = (id, text) => `<div class="small" id="${id}">${text}</div>`;

/** The drawing, `w` wide, 3 to 4. `bold` thickens its lines when it is small. `pen`: can be drawn on. */
export function heronArt({ x, y, w, leg = 84, id = "", bold = 1.5, pen = false }) {
  const thick = (s) => s.replace(/stroke-width="([\d.]+)"/g, (_, n) => `stroke-width="${+(n * bold).toFixed(1)}"`);
  const mark = (s) => (pen ? s.replace(/<(path|circle)\b(?![^>]*stroke-dasharray)/g, `<$1 class="pen" ${P}`) : s);
  const body = mark(thick(`<path d="M470 696C474 600 462 520 480 430M500 694C500 610 520 560 512 480M528 698C524 640 538 590 546 540" stroke="#7d8b5a" stroke-width="8"/><path d="M480 430q-9 -42 4 -72q13 32 -4 72Z" fill="#7a5a38" stroke="#2b2a27" stroke-width="3"/>${heron(leg).replace("<g ", `<g ${id ? `id="${id}-bird" ` : ""}`)}<path d="M60 700h150M236 704h190M452 702h96M110 726h120M270 728h210M190 752h160" stroke="#9db7bd" stroke-width="7"/>`));
  return `<svg class="hr" fill="none"${id ? ` id="${id}"` : ""} x="${x}" y="${y}" width="${w}" height="${(w * 4) / 3}" viewBox="0 0 600 800"><rect class="pg" width="600" height="800" stroke="none"/>${body}<rect class="edge" x="5" y="5" width="590" height="790" stroke="#2b2a27" stroke-width="${+(9 * Math.min(1.6, 126 / w)).toFixed(1)}"/></svg>`;
}

/** A wagon with the drawing on it; 0,0 is the middle of its wheels on the rail. Move it with its transform. */
export const wagon = (id, { leg = 84, name = "heron" } = {}) => {
  const wheel = (x, i) => `<g id="${id}-w${i}" transform="translate(${x} -14)"><circle class="f" r="14"/><circle r="14"/><circle r="3.6"/><path class="d" d="M0 -11V11M-11 0H11M-7.8 -7.8L7.8 7.8M-7.8 7.8L7.8 -7.8"/></g>`;
  return `<g id="${id}"><rect class="s" x="-64" y="-44" width="128" height="22" rx="2"/><path d="M-64 -30h-10M64 -30h10M-74 -37v14M74 -37v14"/><path class="d" d="M-46 -22v7h92v-7M-58 -44v22M58 -44v22"/>
  <text x="0.5" y="-27.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="16" font-weight="600" letter-spacing="0.5">${name}</text>
  <path d="M-58 -44v-34M58 -44v-34"/>${heronArt({ x: -52, y: -182.7, w: 104, leg, id: `${id}-art`, bold: 1.7 })}${wheel(-38, 0)}${wheel(38, 1)}</g>`;
};

/** The pull request as it hangs on GitHub's board (NOTICE). */
export const notice = (id, { leg = 84, state = "OPEN", n = 7 } = {}) => {
  const { x, y, w, h } = NOTICE, mono = `font-family="JetBrains Mono, monospace"`;
  return `<g id="${id}"><rect class="sh" x="${x + 6}" y="${y + 8}" width="${w}" height="${h}" rx="2"/><rect class="s" x="${x}" y="${y}" width="${w}" height="${h}" rx="2" stroke-width="2.4"/>
  <path class="d" d="M${x + 18} ${y + 64}H${x + w - 18}"/><circle class="s" cx="${x + w / 2}" cy="${y + 4}" r="8"/><circle cx="${x + w / 2}" cy="${y + 4}" r="2.4"/>
  <text x="${x + 18}" y="${y + 50}" font-family="Instrument Serif, serif" font-size="42">Add the heron</text>
  ${heronArt({ x: x + 18, y: y + 80, w: 128, leg, id: `${id}-art`, bold: 1.5 })}
  <text class="mu" x="${x + 162}" y="${y + 96}" ${mono} font-size="13.5" letter-spacing="1.6">PULL REQUEST</text>
  <text x="${x + 158}" y="${y + 188}" font-family="Instrument Serif, serif" font-size="118" id="${id}-n" data-layout-allow-overlap>${n}</text>
  <text x="${x + 162}" y="${y + 217}" ${mono} font-size="15.6" font-weight="600"><tspan class="li" id="${id}-br" fill="var(--link)">heron</tspan><tspan fill="var(--muted)" font-weight="400"> into main</tspan></text>
  <g id="${id}-st"><rect class="a" x="${x + 162}" y="${y + 231}" width="${state.length * 12.2 + 22}" height="30" rx="15"/><text class="li" x="${x + 174}" y="${y + 251.5}" ${mono} font-size="16" font-weight="600" letter-spacing="2">${state}</text></g></g>`;
};

/** A bug report on the board: place 0 or 1. */
export const slip = (id, place, n) => {
  const { x, y, w, h } = SLIPS[place];
  return `<g id="${id}"><rect class="sh" x="${x + 5}" y="${y + 6}" width="${w}" height="${h}" rx="2"/><rect class="s" x="${x}" y="${y}" width="${w}" height="${h}" rx="2" stroke-width="2.2"/><circle class="s" cx="${x + w / 2}" cy="${y + 2}" r="6.5"/>
  <text class="mu" x="${x + 13}" y="${y + 28}" font-family="JetBrains Mono, monospace" font-size="12.5" letter-spacing="1">BUG REPORT</text><text class="li" x="${x + 13}" y="${y + 74}" font-family="Instrument Serif, serif" font-size="54">${n}</text>
  <text x="${x + 13}" y="${y + 97}" font-family="Newsreader, serif" font-style="italic" font-size="19.5"><tspan>The wren is</tspan><tspan x="${x + 13}" dy="21">missing a wing</tspan></text></g>`;
};

/** Messages on the wire: dots and dashes, moved along it with strokeDashoffset (170 hidden at your end, -1012 gone at GitHub's). */
export const msg = (id) => `<path class="msg" id="${id}" pathLength="1000" d="${wirePath()}" stroke-dashoffset="170"/>`;

/** The reading glass of 11 and 13: 0,0 is the middle of its lens. Move it with its transform. */
export const glass = (id) => `<g id="${id}"><circle r="60" fill="var(--link)" fill-opacity="0.1" stroke="none"/><circle class="a" r="60" stroke-width="5"/><circle class="d" r="52"/><path class="d" stroke-width="2.2" d="M-38 -18Q-28 -38 -6 -43"/><path stroke-width="6" d="M44 44L53 53"/><path class="s" stroke-width="2.4" d="M48.500 60.500l12 -12l40 40q4 7.500 -2 13q-5.500 5 -12 -1Z"/><path class="d" d="M62 62l30 30"/></g>`;

/** The phone, standing in the yard, with the same page on it. `button` is the one thing to press. */
export const phone = (ctx, id, { leg = 84, state = "OPEN", after = "", button = "" } = {}) => {
  const { x, y } = PHONE, L = x + 24, mono = `font-family="JetBrains Mono, monospace"`;
  const chip = (k, s, full) => `<g id="${id}-${k}"><rect ${full ? 'fill="var(--link)" stroke="none"' : 'class="a"'} x="${L}" y="${y + 237}" width="${(s.length * 9.6 + 18).toFixed(1)}" height="24" rx="12"/><text ${full ? 'style="fill: var(--surface)"' : 'class="li"'} x="${L + 9.5}" y="${y + 253.5}" ${mono} font-size="12.8" font-weight="600" letter-spacing="1.8">${s}</text></g>`;
  return `<div class="cam" id="${id}" data-layout-allow-overlap><div class="pw">${ctx.plate("phone")}</div><svg class="ov" viewBox="0 0 1920 1080">
  <text x="${L}" y="${y + 58}" font-family="Instrument Serif, serif" font-size="28">Add the heron</text><path class="d" d="M${L} ${y + 70}H${x + 160}"/>
  ${heronArt({ x: L, y: y + 81, w: 108, leg, id: `${id}-art`, bold: 1.5 })}<text x="${L + 117}" y="${y + 118}" font-family="Instrument Serif, serif" font-size="50">7</text>
  ${chip("st", state)}${after ? chip("af", after, true) : ""}
  ${button ? `<g id="${id}-bt"><rect x="${L}" y="${y + 279}" width="136" height="44" rx="10" fill="var(--link)" stroke="none"/><text x="${L + 69.5}" y="${y + 307}" text-anchor="middle" ${mono} font-size="18" font-weight="600" letter-spacing="3" style="fill: var(--surface)">${button}</text></g>` : `<g id="${id}-ln"><path class="d" stroke-width="2" d="M${L} ${y + 287}h122M${L} ${y + 303}h134M${L} ${y + 319}h74"/></g>`}</svg></div>`;
};

/** Your friend's comment, pinned beside the pull request. */
export const remark = (id) => { const { x, y, w } = SLIPS[0]; return `<g id="${id}"><rect class="sh" x="${x + 5}" y="${y + 6}" width="${w}" height="128" rx="2"/><rect class="s" x="${x}" y="${y}" width="${w}" height="128" rx="2" stroke-width="2.2"/><circle class="s" cx="${x + w / 2}" cy="${y + 2}" r="6.5"/><text font-family="Newsreader, serif" font-style="italic" font-size="21"><tspan x="${x + 15}" y="${y + 42}">Lovely bird,</tspan><tspan x="${x + 15}" dy="27">but the legs</tspan><tspan x="${x + 15}" dy="27">are too short.</tspan></text></g>`; };

/** A number in a ring, for two things that happen one after the other. */
export const step = (id, x, y, n) => `<g id="${id}"><circle class="a" cx="${x}" cy="${y}" r="17" stroke-width="2.4" fill="var(--bg)"/><text class="li" x="${x}" y="${y + 7}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="20" font-weight="600">${n}</text></g>`;

/** The second page of the guide: the heron, once it is in. */
export const bookHeron = (id, leg) => heronArt({ x: BOOK.x + BOOK.w / 2 + 12, y: BOOK.y + 9, w: 61, leg, id, bold: 2.1 });
