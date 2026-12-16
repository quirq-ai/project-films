// What the scenes share: the photo print, the card, the list of eight numbers, the machine.
// The same four things in every frame, always drawn the same way. See the CSS for their colours:
// the accent belongs to what is hidden and to the guess about it.

import { roomSvg, CARD, PLACE } from "../../assets/plates/src/room-geo.mjs";
import { machineSvg } from "../../assets/plates/src/machine-geo.mjs";

export { CARD, PLACE };
const n = (v) => Math.round(v * 100) / 100;
export const num = (v, d = 2) => (v < 0 || Object.is(v, -0) ? "-" : "+") + Math.abs(v).toFixed(d);

/** Styles for everything below, scoped to a scene. */
export const kitCss = (s) => `
${s} { --pbg: color-mix(in oklab, var(--ink) 4%, var(--bg)); }
${s} .pr { position: absolute; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.12), 0 34px 60px -28px rgba(28,27,24,.5); border-radius: 2px; }
${s} .pr .pic { position: absolute; background: var(--pbg); overflow: hidden; }
${s} .en { position: absolute; left: 0; top: 0; overflow: visible; fill: none; stroke: var(--ink); stroke-linecap: round; stroke-linejoin: round; }
${s} .en .fb { fill: var(--pbg); }
${s} .en .m { stroke-width: var(--sw); }
${s} .en .d { stroke-width: calc(var(--sw) * .52); stroke: var(--ink2); }
${s} .en .s { opacity: .6; }
${s} .en .lf path { stroke-width: calc(var(--sw) * .62); }
${s} .mach { --pbg: var(--bg); }
${s} .cd { position: absolute; background: var(--surface); border: 2.6px solid var(--link); border-radius: 10px; box-shadow: 0 2px 4px rgba(28,27,24,.14), 0 18px 30px -14px rgba(28,27,24,.5); }
${s} .cd svg.bk { position: absolute; inset: 7px; width: calc(100% - 14px); height: calc(100% - 14px); border: 1.4px solid var(--link); border-radius: 5px; }
${s} .cd .q { position: absolute; border-radius: 50%; background: var(--surface); border: 2px solid var(--link); display: grid; place-items: center; font-family: var(--display); font-weight: var(--display-w); line-height: 1; color: var(--link); }
${s} .ls { position: absolute; background: var(--surface); border: 2.6px solid var(--link); border-radius: 10px; box-shadow: 0 2px 4px rgba(28,27,24,.1), 0 18px 30px -16px rgba(28,27,24,.4); display: flex; flex-direction: column; padding: 5px 0; }
${s} .ls i { flex: 1; min-height: 0; display: grid; place-items: center; font-family: "JetBrains Mono", monospace; font-style: normal; font-weight: 500; line-height: 1; color: var(--ink); white-space: pre; position: relative; }
${s} .ls i + i { border-top: 1.2px solid var(--line); }
${s} .ls i b { font-weight: 500; }
${s} .en .blk { fill: var(--ink); stroke: none; }
${s} .en .c { stroke: var(--con); stroke-width: 1.2; }
${s} .dr path, ${s} .dr rect, ${s} .dr circle, ${s} .dr line, ${s} .dr ellipse { stroke-dasharray: 100 110; }
${s} .lab { position: absolute; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
${s} .it { position: absolute; font: italic var(--serif-w) 32px/1.22 var(--serif); color: var(--ink2); white-space: nowrap; }
${s} .src { position: absolute; font: var(--serif-w) 23px/1.36 var(--serif); color: var(--muted); }
${s} .dis { position: absolute; font: var(--display-w) 72px/1.04 var(--display); color: var(--ink); white-space: nowrap; }
${s} .blue { color: var(--link); }
${s} .ctr { text-align: center; }
${s} .ov { position: absolute; left: 0; top: 0; overflow: visible; }
`;

/** Let every stroke of a drawing be drawn on (k.draw needs pathLength 100). */
export const drawable = (svg) => svg.replace(/<(path|rect|circle|line|ellipse)\b(?![^>]*pathLength)/g, '<$1 pathLength="100"');

/** An engraved photo. x, y: the picture's corner (the white border lies outside it); u: pixels per unit. */
export function print({ id, x, y, u, cup = PLACE, lod = 2, sw = 2.2, inner = "", over = "", style = "", cls = "" }) {
  const w = n(32 * u), b = n(Math.max(5, u * 0.75));
  return `<div class="pr ${cls}" id="${id}" style="left:${n(x - b)}px;top:${n(y - b)}px;width:${n(w + 2 * b)}px;height:${n(w + 2 * b)}px;${style}" data-layout-allow-overlap><div class="pic" style="left:${b}px;top:${b}px;width:${w}px;height:${w}px"><svg class="en" style="--sw:${sw}px" width="${w}" height="${w}" viewBox="0 0 ${w} ${w}">${roomSvg({ u, id, cup, lod })}</svg>${inner}</div>${over}</div>`;
}

/** The card's back: crossed lines and, unless q is 0, a question in a ring. */
export function card({ id, x, y, w, h, q = 0.5, cls = "", style = "" }) {
  const g = Math.max(9, Math.round(w / 13)), R = Math.round(Math.min(w, h) * q);
  let d = "";
  for (let k = -h; k < w; k += g) d += `M${n(k)},0L${n(k + h)},${n(h)}M${n(k + h)},0L${n(k)},${n(h)}`;
  return `<div class="cd ${cls}" id="${id}" style="left:${n(x)}px;top:${n(y)}px;width:${n(w)}px;height:${n(h)}px;${style}" data-layout-allow-overlap><svg class="bk" viewBox="0 0 ${n(w)} ${n(h)}" preserveAspectRatio="xMidYMid slice"><path d="${d}" fill="none" stroke="var(--link)" stroke-width="1.1" opacity=".5"/></svg>${R ? `<div class="q" id="${id}-q" style="left:${n((w - R) / 2 - 2.6)}px;top:${n((h - R) / 2 - 2.6)}px;width:${R}px;height:${R}px;font-size:${Math.round(R * 0.86)}px" data-layout-allow-overlap><span data-layout-allow-overlap style="transform:translateY(${Math.round(R * 0.015)}px)">?</span></div>` : ""}</div>`;
}

/** The card that hides the rest of the cup, placed on a print whose picture corner is (x, y). */
export const cupCard = ({ id, x, y, u, ...o }) => card({ id, x: x + CARD.x * u, y: y + CARD.y * u, w: CARD.w * u, h: CARD.h * u, ...o });

/** The same card's other side: eight numbers. */
export function list({ id, x, y, w, h, v, d = 2, fs, cls = "", style = "" }) {
  const size = fs ?? Math.round(h / 12.4);
  return `<div class="ls ${cls}" id="${id}" style="left:${n(x)}px;top:${n(y)}px;width:${n(w)}px;height:${n(h)}px;font-size:${size}px;${style}" data-layout-allow-overlap>${v.map((z, i) => `<i style="font-size:${size}px"><b id="${id}-${i}">${typeof z === "number" ? num(z, d) : z}</b></i>`).join("")}</div>`;
}

/** The machine in a box w wide (its drawing is 400 by 320). flip: lens to the right. */
export function machine({ id, x, y, w, flip = false, lod = 2, sw = 2.2, cls = "", style = "", draw = false }) {
  const k = w / 400, body = draw ? drawable(machineSvg({ lod })) : machineSvg({ lod });
  return `<svg class="en mach ${draw ? "dr " : ""}${cls}" id="${id}" style="left:${n(x)}px;top:${n(y)}px;--sw:${n(sw / k)}px;${style}" width="${n(w)}" height="${n(320 * k)}" viewBox="0 0 400 320"><g${flip ? ` transform="translate(400 0) scale(-1 1)"` : ""}>${body}</g></svg>`;
}
/** Where the lens looks from, and where the card comes out, for a machine mounted as above. */
export const eyeOf = ({ x, y, w, flip }) => { const k = w / 400; return [n(flip ? x + (400 - 32) * k : x + 32 * k), n(y + 188 * k)]; };
export const slotOf = ({ x, y, w, flip }) => { const k = w / 400; return [n(flip ? x + (400 - 383) * k : x + 383 * k), n(y + 190 * k)]; };
