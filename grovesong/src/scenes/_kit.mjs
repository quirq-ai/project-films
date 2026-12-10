// Shared by the grovesong scenes (build time only; motion() stays self-contained). Copied from
// galaxy/src/scenes/_kit.mjs and extended: clips take a crop of the recording, a media
// offset (data-media-start) and an optional still under the video for the moments before it
// starts.
//
// still(): a crop of a real capture in a mount. CROP is in the file's own pixels, M is the
// mount on screen (x, y, w; the height follows the crop). X and Y map file pixels to screen
// pixels for callouts.
//
// clip(): a real recorded clip in a mount. The recordings are 1280x800 (CAP); CROP is in those
// pixels. The mount frame lives in the scene; the <video> cannot (a timed ancestor), so it
// goes in the scene's extra() inside an untimed wrapper laid exactly over the mount, with its
// own data-start and data-duration. Anything that must sit on top of the video (callouts)
// goes in a timed overlay clip after it: overlay().
//
// Callouts over the dark app use a light stroke (.cl); on paper they use the link blue (.cp).

export const CAP = { w: 1280, h: 800 };

export function still(ctx, file, img, CROP, M, { id, layers = [] } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const im = (f, cls = "") =>
    `<img class="${cls}" src="${ctx.capture(f)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(img.w * s).toFixed(1)}px;height:${(img.h * s).toFixed(1)}px;max-width:none">`;
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" style="position:absolute;inset:0">${im(file)}${layers.map(([f, cls]) => im(f, cls)).join("")}</div></div></div>`,
  };
}

/** A recorded clip: CROP in recording pixels (1280x800), M the mount on screen. */
export function clip(ctx, file, CROP, M, { id, start, dur, mediaStart = 0, poster = null }) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const box = `left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px`;
  const place = `position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(CAP.w * s).toFixed(1)}px;height:${(CAP.h * s).toFixed(1)}px;max-width:none`;
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    frame: `<div class="mount" id="${id}" style="${box}">${poster ? `<div class="shot"><img src="${ctx.capture(poster)}" alt="" data-layout-allow-overflow style="${place}"></div>` : ""}</div>`,
    video: `<div class="vwrap" id="${id}-vw" style="position:absolute;${box};overflow:hidden"><video class="clip" id="${id}-v" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="3" data-media-start="${mediaStart.toFixed(3)}" src="${ctx.capture(file)}" muted playsinline data-layout-allow-overflow style="${place}"></video></div>`,
  };
}

export function overlay(id, start, dur, inner) {
  return `<div class="clip" id="${id}" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="4" style="position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none">${inner}</div>`;
}

/** Callout styles for scene `p` (#s04 and its overlay #s04-ov). */
export const CALLOUT_CSS = (p) => `
#${p} .cl, #${p}-ov .cl { stroke: #a9c2ff; stroke-width: 2.6; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#${p} .cp, #${p}-ov .cp { stroke: var(--link); stroke-width: 2.2; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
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

/** Plate placement for the plate scenes: 1600x1000 at 0.84. */
export const PL = { s: 0.84, x: 520, y: 100, w: 1344, h: 840 };
