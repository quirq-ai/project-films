// Shared by the wildfire scenes (build time only; motion() stays self-contained).
// Copied from the galaxy film (clip, overlay, callout styles) and the book film (mount).
//
// still(): a crop of a real capture in a mount. CROP is in the file's own pixels, M is the
// mount on screen (x, y, w; the height follows the crop). X and Y map file pixels to screen
// pixels for callouts.
//
// clip(): a real recorded clip in a mount. The mount frame lives in the scene; the <video>
// cannot (a timed ancestor), so it goes in the scene's extra() inside an untimed wrapper laid
// exactly over the mount, with its own data-start and data-duration. Anything that must sit
// on top of the video (callouts) goes in a timed overlay clip after it: overlay().
//
// Callouts over the dark app use a light stroke (.cl); on paper they use the link blue (.cp).

export function still(ctx, file, img, CROP, M, { id, layers = [] } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const im = (f, cls = "") =>
    `<img class="${cls}" src="${ctx.capture(f)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(img.w * s).toFixed(1)}px;height:${(img.h * s).toFixed(1)}px">`;
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot">${im(file)}${layers.map(([f, cls]) => im(f, cls)).join("")}</div></div>`,
  };
}

export function clip(ctx, file, M, h, { id, start, dur }) {
  return {
    frame: `<div class="mount" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"></div>`,
    video: `<div class="vwrap" id="${id}-vw" style="position:absolute;left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px;overflow:hidden"><video class="clip" id="${id}-v" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="3" src="${ctx.capture(file)}" muted playsinline style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover"></video></div>`,
  };
}

export function overlay(id, start, dur, inner) {
  return `<div class="clip" id="${id}" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="4" style="position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none">${inner}</div>`;
}

/** Callout styles for scene `p` (#s04 and its overlay #s04-ov). */
export const CALLOUT_CSS = (p) => `
#${p} .cl, #${p}-ov .cl { stroke: #a9c2ff; stroke-width: 2.6; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#${p} .cp, #${p}-ov .cp { stroke: var(--link); stroke-width: 2.2; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
#${p}-ov .callout-label, #${p} .callout-label { font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); white-space: nowrap; position: absolute; }
#${p} .mcap, #${p}-ov .mcap { position: absolute; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
`;

/** Keyed plate groups take their tone's colour (assets/plates/src/keyed.mjs). */
export const KEYED_CSS = (p) => `
#${p} .plate-svg .K.t-main { color: var(--ink); }
#${p} .plate-svg .K.t-det { color: var(--ink2); }
#${p} .plate-svg .K.t-con { color: var(--con); }
#${p} .plate-svg .K.t-acc { color: var(--link); }
`;

/** A crop of a 1600-wide page capture (CROP in its 1x pixels, the 2x file for sharpness). */
export function mount(ctx, file, CROP, M, { id, cls = "", extra = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const img = (f, c = "") => `<img class="${c}" src="${ctx.capture(f)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(1600 * s).toFixed(1)}px;height:auto">`;
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" style="position:absolute;inset:0">${img(file)}${extra}</div></div></div>`,
  };
}

/** Plate placement for the full plate scenes: 1600x1000 at 0.9, its y 40 at screen y 150. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };

/** Labels set on the map itself: light italic with a soft dark halo, for the mid-tone terrain. */
export const MAP_CSS = (p) => `
#${p}-ov .ml { position: absolute; font: italic var(--serif-w) 28px/1.2 var(--serif); color: #eef3ff; white-space: nowrap; text-shadow: 0 1px 2px rgba(0,0,0,.9), 0 0 14px rgba(0,0,0,.6); }
#${p}-ov .ml.r { text-align: right; }
#${p}-ov .wl, #${p} .wl { position: absolute; display: flex; align-items: center; gap: 14px; white-space: nowrap; font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); }
#${p}-ov .wl svg, #${p} .wl svg { width: 34px; height: 34px; overflow: visible; }
#${p}-ov .wl path, #${p} .wl path { stroke: var(--link); stroke-width: 2.4; fill: none; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
`;

/** An arrowhead path segment at (x, y) pointing along angle t. */
export const head = (x, y, t, s = 13) =>
  `M${(x - s * Math.cos(t - 0.45)).toFixed(1)} ${(y - s * Math.sin(t - 0.45)).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}L${(x - s * Math.cos(t + 0.45)).toFixed(1)} ${(y - s * Math.sin(t + 0.45)).toFixed(1)}`;

/** A margin list item: a mono numeral and an italic line, in the link colour. */
export const LIST_CSS = (p) => `
#${p}-ov .li, #${p} .li { position: absolute; display: flex; gap: 14px; align-items: baseline; white-space: nowrap; }
#${p}-ov .li b, #${p} .li b { font: 600 18px/1 "JetBrains Mono", monospace; color: var(--link); }
#${p}-ov .li span, #${p} .li span { font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); }
`;

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
/** The clip index (assets/captures/clips.json), read at build time. */
export const CLIPS = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "../../assets/captures/clips.json"), "utf8"));
