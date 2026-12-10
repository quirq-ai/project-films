// Shared by the scenes (build time only; motion() stays self-contained).
//
// mount(): a crop of a real capture in a mount. CROP is in the capture's 1x pixels (IW wide:
// 1600 for the hub and the simulator stills, 1920 for the clip's stills; the 2x file is used
// for sharpness), M is the mount on screen (x, y, w; the height follows the crop). X and Y map
// capture pixels to screen pixels for callouts. A camera, if any, moves the inner .cam
// wrapper, never the mount's clip. (Book's helper, with the capture width as a parameter.)
//
// clip(): a real recorded clip, cropped the same way. The mount frame lives in the scene; the
// <video> cannot (a timed ancestor), so it goes in the scene's extra() inside an untimed
// wrapper laid exactly over the mount, with its own data-start and data-duration (galaxy's
// _kit.mjs, with a crop). overlay() is a timed layer above it for anything on top.

export function mount(ctx, file, CROP, M, { id, cls = "", extra = "", IW = 1600, attrs = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const img = (f, c = "") => `<img class="${c}" src="${ctx.capture(f)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(IW * s).toFixed(1)}px;height:auto">`;
  const files = Array.isArray(file) ? file : [file];
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" ${attrs} style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" style="position:absolute;inset:0">${files.map((f, i) => img(f, `im${i}`)).join("")}${extra}</div></div></div>`,
  };
}

// Preview builds (--only) show a still of the clip instead: scripts/frame.mjs cannot load video
// (its virtual-time screenshot never completes). The full build always carries the video.
const PREVIEW = process.argv.includes("--only");

export function clip(ctx, file, CROP, M, { id, start, dur, VW = 1920, attrs = "", still = null }) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const pos = `position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(VW * s).toFixed(1)}px;height:auto`;
  const media = PREVIEW && still
    ? `<img id="${id}-v" src="${ctx.capture(still)}" alt="" style="${pos}">`
    : `<video class="clip" id="${id}-v" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="3" src="${ctx.capture(file)}" muted playsinline style="${pos}"></video>`;
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    frame: `<div class="mount" id="${id}" ${attrs} style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"></div>`,
    video: `<div class="vwrap" id="${id}-vw" ${attrs} style="position:absolute;left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px;overflow:hidden">${media}</div>`,
  };
}

export function overlay(id, start, dur, inner) {
  return `<div class="clip" id="${id}" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="4" style="position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none">${inner}</div>`;
}

/** Plate placement for the plate scenes: 1600x1000 at 0.9, its y 40 at screen y 150. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };

/** Keyed plate groups take their tone's colour; text inside them is never stroked. */
export const KEYED_CSS = (p) => `
#${p} .plate-svg .K { color: var(--ink); }
#${p} .plate-svg .K text { fill: var(--ink2); stroke: none; }
`;

// The hook's clip and the ghosts that call back to it: the 3D view of the 1920x1200 recording,
// below its control bar (the ship stays inside this band for the whole clip).
export const SIM = { CROP: { x: 0, y: 228, w: 1620, h: 696 }, M: { x: 168, y: 200, w: 1583 } };
