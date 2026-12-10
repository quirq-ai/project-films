// Shared by the atlas scenes (build time only; motion() stays self-contained). After Book's
// _mount.mjs and the trees kit.
//
// mount(): a crop of real captures in a mount. CROP is in the capture's 1x pixels (1600 x 1000;
// the 2x files are used for sharpness), M is the mount on screen (x, y, w; the height follows
// the crop). Several files stack as layers (.im0, .im1, ...) for a scene to cross-fade between
// states. X and Y map capture pixels to screen pixels for callouts. A camera, if any, moves the
// inner .cam wrapper, never the mount's clip.
//
// clip(): a real recorded clip laid exactly over a mount. The <video> cannot sit in the scene
// (a timed ancestor), so it goes in the scene's extra() with its own data-start and duration.
//
// Callouts over the dark app use a light stroke (.cl); labels and rows sit on the paper.

export function mount(ctx, files, CROP, M, { id, cls = "", extra = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const list = Array.isArray(files) ? files : [files];
  const img = (f, i) =>
    `<img class="im${i}" src="${ctx.capture(f)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(1600 * s).toFixed(1)}px;height:${(1000 * s).toFixed(1)}px">`;
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" style="position:absolute;inset:0;transform-origin:0 0">${list.map(img).join("")}${extra}</div></div></div>`,
  };
}

export function clip(ctx, file, M, h, { id, start, dur }) {
  return `<div class="vwrap" id="${id}-vw" style="position:absolute;left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px;overflow:hidden;opacity:0"><video class="clip" id="${id}-v" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="3" src="${ctx.capture(file)}" muted playsinline style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover"></video></div>`;
}

/** Callouts that must sit over a clip: a timed overlay after it (track 4). */
export function overlay(id, start, dur, inner) {
  return `<div class="clip" id="${id}" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="4" style="position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none">${inner}</div>`;
}

/** Callout styles for scene `p` (and its overlay #p-ov): light rings over the dark app, link blue on paper. */
export const CALLOUT_CSS = (p) => `
#${p} .cl, #${p}-ov .cl { stroke: color-mix(in oklab, var(--link) 45%, white); stroke-width: 2.6; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#${p} .cp, #${p}-ov .cp { stroke: var(--link); stroke-width: 2.2; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
#${p} .callouts { pointer-events: none; }
#${p} .col { position: absolute; left: 1400px; width: 410px; }
#${p} .row { position: absolute; left: 0; width: 410px; }
#${p} .row .k { font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#${p} .row .v { margin-top: 12px; font: italic var(--serif-w) 34px/1.15 var(--serif); color: var(--ink); white-space: nowrap; }
#${p} .row .v b { font-weight: inherit; color: var(--link); }
#${p} .mcap { position: absolute; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
`;

/** Plate placement shared by the plate scenes: 1600x1000 at 0.9, its y 40 at screen y 150. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
