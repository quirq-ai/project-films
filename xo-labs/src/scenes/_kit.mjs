// Shared by the scenes (build time only; motion() stays self-contained). From
// xo-builders/src/scenes/_kit.mjs (still, clip, overlay, PL), with galaxy's keyed tones and
// xo-space's dark-screen halo and XO mark.
//
// still(): a crop of a real capture in a mount. CROP is in the file's own pixels (img is the
// file's size), M is the mount on screen (x, y, w; the height follows the crop). X and Y map
// file pixels to screen pixels; x and y map them into the mount, for callouts passed as
// `inner`, which sit inside the camera wrapper (`${id}-cam`) and move with the shot.
//
// clip(): a real recorded clip in a mount, cropped. CROP is in the video's pixels (vid is its
// size). The mount frame lives in the scene; the <video> cannot (a timed ancestor), so it goes
// in the scene's extra() inside an untimed wrapper laid over the mount, with its own
// data-start, data-duration and data-media-start (`from`). Between the wrapper and the video
// sits an untimed camera (`${id}-vcam`, origin top left) that a scene may push in. Anything on
// top of the video (callouts) goes in a timed overlay clip after it: overlay().
//
// The site is dark, so callouts over it are drawn twice: a halo in the surface colour under
// the link stroke (two()).

export function still(ctx, file, img, CROP, M, { id, cls = "", inner = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" data-layout-allow-overflow style="position:absolute;inset:0"><img src="${ctx.capture(file)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(img.w * s).toFixed(1)}px;height:${(img.h * s).toFixed(1)}px;max-width:none">${inner}</div></div></div>`,
    x: (x) => +((x - CROP.x) * s).toFixed(1),
    y: (y) => +((y - CROP.y) * s).toFixed(1),
  };
}

export function clip(ctx, file, vid, CROP, M, { id, start, dur, from = 0 }) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  return {
    s,
    h,
    X: (x) => +(M.x + (x - CROP.x) * s).toFixed(1),
    Y: (y) => +(M.y + (y - CROP.y) * s).toFixed(1),
    frame: `<div class="mount" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"></div>`,
    video: `<div class="vwrap" id="${id}-vw" style="position:absolute;left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px;overflow:hidden"><div id="${id}-vcam" data-layout-allow-overflow style="position:absolute;left:0;top:0;width:${M.w}px;height:${h}px;transform-origin:0 0"><video class="clip" id="${id}-v" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="3"${from ? ` data-media-start="${from.toFixed(3)}"` : ""} src="${ctx.capture(file)}" muted playsinline style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(vid.w * s).toFixed(1)}px;height:${(vid.h * s).toFixed(1)}px"></video></div></div>`,
  };
}

export function overlay(id, start, dur, inner) {
  return `<div class="clip" id="${id}" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="4" style="position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none">${inner}</div>`;
}

/** A callout shape twice: a surface-coloured halo, then the link stroke on top (id on the top one). */
export const two = (tag, attrs, id) =>
  `<${tag} pathLength="100" class="cp halo" id="${id}-h" ${attrs}/><${tag} pathLength="100" class="cp" id="${id}" ${attrs}/>`;

/** Callout styles for scene `p` (#s05 and its overlay #s05-ov). */
export const CALLOUT_CSS = (p) => `
#${p} .cp, #${p}-ov .cp { stroke: var(--link); stroke-width: 2.6; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#${p} .cp.halo, #${p}-ov .cp.halo { stroke: var(--surface); stroke-width: 7; opacity: 0.9; }
#${p} .callout-label, #${p}-ov .callout-label { font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); white-space: nowrap; position: absolute; }
#${p} .tag, #${p}-ov .tag { position: absolute; display: flex; gap: 14px; align-items: baseline; padding: 9px 14px 8px; border-radius: 6px; background: var(--surface); box-shadow: 0 0 0 1.5px var(--line); font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#${p} .tag b, #${p}-ov .tag b { font-weight: 500; color: var(--link); }
`;

/** Keyed plate groups take the theme's tones (assets/plates/src/keyed.mjs). */
export const KEYED_CSS = (p) => `
#${p} .plate-svg .K.t-main { color: var(--ink); }
#${p} .plate-svg .K.t-det { color: var(--ink2); }
#${p} .plate-svg .K.t-con { color: var(--con); }
#${p} .plate-svg .K.t-acc { color: var(--link); }
#${p} .plate-svg .K text { fill: currentColor; }
`;

/** Plate placement for the plate scenes: 1600x1000 at 0.9, its y 40 at screen y 150. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };

/** The XO mark (the product's chevrons, from brand/xo-logo.svg), one colour, drawable. */
export const MARK = (cls = "") =>
  `<svg class="xo-mark ${cls}" viewBox="20 150 455 200" fill="none" aria-hidden="true">` +
  [
    "36.99 165.84 118.47 247.31 31.16 334.61",
    "244.91 165.84 163.44 247.31 250.74 334.61",
    "328.12 165.06 246.65 246.53 333.95 333.84",
    "380.51 165.06 461.99 246.53 374.68 333.84",
  ]
    .map((p) => `<polyline pathLength="100" points="${p}"/>`)
    .join("") +
  `</svg>`;

export const MARK_CSS = (s) => `
${s} .xo-mark { display: block; overflow: visible; }
${s} .xo-mark polyline { stroke: var(--ink); stroke-width: 17; stroke-miterlimit: 10; stroke-dasharray: 100 110; }
`;
