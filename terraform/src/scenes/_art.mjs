// What the scenes share: the film's drawings placed in screen coordinates, and the password.
//
// The password is one object from the first chapter to the last: a strip of sixteen places. Dashed
// while it is only planned, solid once it is made. Its places are empty, then dots, and the dots
// become letters in frame 17 and nowhere else.

import { MOUNT } from "../../assets/plates/src/plate.mjs";
import { STRIP, places } from "../../assets/plates/src/shapes.mjs";

export { MOUNT, STRIP, places };
export const VALUE = "xdcJMevxyoflqcL6"; // the article's lab value, shown only in frame 17 and behind the door in 18

const SHAPES = /<(path|line|circle|ellipse|rect|polyline|polygon)\b(?![^>]*pathLength)/g;
/** A keyed group of shapes. */
export const g = (key, items) => `<g class="K K-${key}">${[items].flat(9).join("").replace(SHAPES, '<$1 pathLength="100"')}</g>`;
export const art = (id, groups) => `<svg class="art" id="${id}" viewBox="0 0 1920 1080" width="1920" height="1080">${groups.join("")}</svg>`;

/** The plate's place on the screen, and the colours of every shape in this film. */
export const artCss = (sc) => `
${sc} .pw { position: absolute; left: ${MOUNT.x}px; top: ${MOUNT.y}px; width: ${MOUNT.w}px; height: ${MOUNT.h}px; }
${sc} .art { position: absolute; inset: 0; overflow: visible; fill: none; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round; color: var(--ink); }
${sc} .art path, ${sc} .art line, ${sc} .art circle, ${sc} .art ellipse, ${sc} .art rect { stroke-dasharray: 100 110; }
${sc} .plate-svg .K { color: var(--ink); }
${sc} .m { stroke: var(--ink); } ${sc} .d { stroke: var(--ink2); } ${sc} .c { stroke: var(--con); } ${sc} .a { stroke: var(--link); }
${sc} .pf { fill: var(--surface); } ${sc} .bf { fill: var(--bg); } ${sc} .if { fill: var(--ink); } ${sc} .lf { fill: var(--link); }
${sc} .tf { fill: color-mix(in oklab, var(--link) 13%, var(--surface)); } ${sc} .ns { stroke: none; }
`;

// ---------------------------------------------------------------- the strip
export const stripCss = (sc) => `
${sc} .strip { position: absolute; overflow: visible; fill: none; stroke: none; }
${sc} .strip .pl rect, ${sc} .strip .pl path { fill: color-mix(in oklab, var(--link) 5%, var(--surface)); stroke: var(--link); }
${sc} .strip .bt .body { fill: var(--surface); stroke: var(--link); }
${sc} .strip .bt .cap { fill: var(--link); stroke: var(--link); }
${sc} .strip .eye { fill: var(--surface); }
${sc} .strip .sep { stroke: color-mix(in oklab, var(--link) 60%, transparent); }
${sc} .strip .dot { fill: var(--link); }
${sc} .strip .let { fill: var(--link); font-family: "JetBrains Mono", monospace; font-weight: 600; text-anchor: middle; font-variant-ligatures: none; }
`;
/**
 * The password, with its top left corner at (x, y) and places cw wide. state: "plan" (dashed) or
 * "made" (solid); both are drawn and the scene may turn one into the other (classes pl and bt).
 * dots and letters are optional; letters sit over the dots, place by place.
 */
export function strip(id, x, y, cw, { state = "made", dots = false, letters = false } = {}) {
  const { ch, cap, w } = STRIP(cw), r = Math.round(cw * 0.22), sw = Math.max(1.8, cw * 0.07), n = (v) => Math.round(v * 10) / 10;
  const px = places(0, cw), L = `M${cap} 0H${r}Q0 0 0 ${r}V${ch - r}Q0 ${ch} ${r} ${ch}H${cap}Z`, Rr = `M${w - cap} 0H${w - r}Q${w} 0 ${w} ${r}V${ch - r}Q${w} ${ch} ${w - r} ${ch}H${w - cap}Z`;
  const seps = Array.from({ length: 17 }, (_, i) => `M${cap + cw * i} ${n(sw)}V${n(ch - sw)}`).join("");
  return `<svg class="strip" id="${id}" style="left:${x}px;top:${y}px" width="${w}" height="${ch}" viewBox="0 0 ${w} ${ch}">
<g class="pl"${state === "plan" ? "" : ' style="opacity:0"'}><rect x="0" y="0" width="${w}" height="${ch}" rx="${r}" stroke-width="${n(sw)}" stroke-dasharray="${n(cw * 0.3)} ${n(cw * 0.2)}"/><path class="sep" style="fill:none" stroke-width="${n(sw * 0.62)}" stroke-dasharray="${n(cw * 0.16)} ${n(cw * 0.16)}" d="${seps}"/></g>
<g class="bt"${state === "made" ? "" : ' style="opacity:0"'}><rect class="body" x="0" y="0" width="${w}" height="${ch}" rx="${r}" stroke-width="${n(sw)}"/><path class="sep" stroke-width="${n(sw * 0.62)}" d="${seps}"/><path class="cap" stroke-width="${n(sw)}" d="${L}"/><path class="cap" stroke-width="${n(sw)}" d="${Rr}"/><circle class="eye" cx="${n(cap / 2)}" cy="${n(ch / 2)}" r="${n(cw * 0.11)}"/><circle class="eye" cx="${n(w - cap / 2)}" cy="${n(ch / 2)}" r="${n(cw * 0.11)}"/></g>
${dots ? `<g class="dots">${px.map((p) => `<circle class="dot" cx="${n(p)}" cy="${n(ch / 2)}" r="${n(cw * 0.15)}"/>`).join("")}</g>` : ""}
${letters ? `<g class="lets">${px.map((p, i) => `<text class="let" x="${n(p)}" y="${n(ch / 2 + cw * 0.3)}" font-size="${n(cw * 0.84)}" data-layout-allow-overlap>${VALUE[i]}</text>`).join("")}</g>` : ""}
</svg>`;
}

// ---------------------------------------------------------------- cards of text
/** A terminal or a sheet of code. font and lh in px. */
export const cardCss = (sc, { font = 28, lh = 44, pad = 20, padX = 34 } = {}) => `
${sc} .term { position: absolute; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
${sc} .bar { height: 44px; display: flex; align-items: center; gap: 11px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
${sc} .bar i { width: 12px; height: 12px; border-radius: 50%; border: 1.6px solid var(--ink2); flex: none; }
${sc} .bar span { margin-left: 14px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .body { padding: ${pad}px ${padX}px; font: 400 ${font}px/${lh}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
${sc} .ln { height: ${lh}px; white-space: pre; }
${sc} .ps { color: var(--link); }
${sc} .q { color: var(--ink2); }
${sc} .hl { position: relative; display: inline-block; height: ${lh}px; vertical-align: top; }
${sc} .hl u { position: absolute; left: 0; right: 0; bottom: ${Math.round(lh * 0.06)}px; height: 3px; background: var(--link); transform-origin: 0 50%; }
`;
export const bar = (label = "") => `<div class="bar"><i></i><i></i><i></i><span>${label}</span></div>`;
export const typed = (id, s) => `<span id="${id}" data-text="${s.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">${s}</span>`;

/** The one line the film is about, in the one place it is shown: frames 01 and 20. */
export const PLAN = { x: 360, y: 494, w: 1200, h: 172 };
export const planCss = (sc) => `${cardCss(sc, { font: 40, lh: 54, pad: 8, padX: 64 })}
${sc} .plan { left: ${PLAN.x}px; top: ${PLAN.y}px; width: ${PLAN.w}px; height: ${PLAN.h}px; }
`;
export const planCard = (p, label) => `<div class="term plan" id="${p}-plan">${bar(label)}<div class="body"><div class="ln" id="${p}-l0"><span class="ps">$ </span>${typed(`${p}-cmd`, "terraform plan")}</div><div class="ln" id="${p}-l1">Plan: <span class="hl">3 to add<u id="${p}-u"></u></span>, 0 to change, 0 to destroy.</div></div></div>`;
