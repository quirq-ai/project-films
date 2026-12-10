// Shared by the scenes (build time only; motion() stays self-contained). Copied from
// galaxy/src/scenes/_kit.mjs, with clip() taking a crop of the recording and the plate
// placement of book/src/scenes/_mount.mjs.
//
// still(): a crop of a real capture in a mount. CROP is in the file's own pixels (img is the
// file's size), M is the mount on screen (x, y, w; the height follows the crop). X and Y map
// file pixels to screen pixels for callouts; x and y map them into the mount, for callouts
// passed as `inner`, which sit inside the camera wrapper and move with the shot.
//
// clip(): a real recorded clip in a mount, cropped. CROP is in the video's pixels (vid is its
// size). The mount frame lives in the scene; the <video> cannot (a timed ancestor), so it goes
// in the scene's extra() inside an untimed wrapper laid exactly over the mount, with its own
// data-start and data-duration (and data-media-start, `from`, to trim its head). Anything that
// must sit on top of the video (callouts) goes in a timed overlay clip after it: overlay().
//
// Callouts on these light screens and on paper use the link blue (.cp).

export function still(ctx, file, img, CROP, M, { id, cls = "", inner = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" style="position:absolute;inset:0"><img src="${ctx.capture(file)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(img.w * s).toFixed(1)}px;height:${(img.h * s).toFixed(1)}px">${inner}</div></div></div>`,
    // mount-local coordinates, for callouts placed inside the camera (inner)
    x: (x) => Math.round((x - CROP.x) * s),
    y: (y) => Math.round((y - CROP.y) * s),
  };
}

export function clip(ctx, file, vid, CROP, M, { id, start, dur, from = 0 }) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    frame: `<div class="mount" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"></div>`,
    video: `<div class="vwrap" id="${id}-vw" style="position:absolute;left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px;overflow:hidden"><video class="clip" id="${id}-v" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="3"${from ? ` data-media-start="${from.toFixed(3)}"` : ""} src="${ctx.capture(file)}" muted playsinline style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(vid.w * s).toFixed(1)}px;height:${(vid.h * s).toFixed(1)}px"></video></div>`,
  };
}

export function overlay(id, start, dur, inner) {
  return `<div class="clip" id="${id}" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="4" style="position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none">${inner}</div>`;
}

/** Callout styles for scene `p` (#s04 and its overlay #s04-ov). */
export const CALLOUT_CSS = (p) => `
#${p} .cp, #${p}-ov .cp { stroke: var(--link); stroke-width: 2.4; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#${p}-ov .callout-label, #${p} .callout-label { font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); white-space: nowrap; position: absolute; }
#${p} .bd circle, #${p}-ov .bd circle { fill: var(--surface); stroke: var(--link); stroke-width: 2; }
#${p} .bd text, #${p}-ov .bd text { fill: var(--link); font: 600 17px "JetBrains Mono", monospace; }
#${p} .li, #${p}-ov .li { position: absolute; display: flex; gap: 16px; align-items: baseline; white-space: nowrap; }
#${p} .li b, #${p}-ov .li b { font: 600 18px/1 "JetBrains Mono", monospace; color: var(--link); }
#${p} .li span, #${p}-ov .li span { font: italic var(--serif-w) 31px/1.2 var(--serif); color: var(--ink2); }
`;

/** A numbered badge for a callout. */
export const badge = (id, n, x, y) => `<g class="bd" id="${id}"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 6}" text-anchor="middle">${n}</text></g>`;

/** Keyed plate groups take the ink (assets/plates/src/keyed.mjs). */
export const KEYED_CSS = (p) => `
#${p} .plate-svg .K { color: var(--ink); }
#${p} .plate-svg .K text { fill: var(--ink2); }
`;

/** Plate placement for the plate scenes: 1600x1000 at 0.9, its y 40 at screen y 150. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
