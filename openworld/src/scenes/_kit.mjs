// Shared by the Open World scenes (build time only; motion() stays self-contained).
//
// still(): a crop of the one real screen in a mount. CROP is in the file's own pixels
// (openworld.jpg is 1000 x 563), M is the mount on screen (x, y, w; the height follows the
// crop). X and Y map file pixels to screen pixels for callouts. The camera, if any, moves the
// inner .cam wrapper, never the mount's clip.

export const SHOT = { file: "openworld.jpg", w: 1000, h: 563 };

export function still(ctx, CROP, M, { id, file = SHOT.file, img = SHOT, cls = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" data-layout-allow-overflow style="position:absolute;inset:0"><img src="${ctx.capture(file)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(img.w * s).toFixed(1)}px;height:${(img.h * s).toFixed(1)}px"></div></div></div>`,
  };
}

/** Callout styles for scene `p`. */
export const CALLOUT_CSS = (p) => `
#${p} .cp { stroke: var(--link); stroke-width: 2.4; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#${p} .cw { stroke: #ffffff; stroke-width: 2.8; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.55)); }
#${p} .callout-label { font: italic var(--serif-w) 29px/1.25 var(--serif); color: var(--link); white-space: nowrap; position: absolute; }
#${p} .mcap { position: absolute; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
`;

/** Keyed plate groups take their tone's colour (assets/plates/src/keyed.mjs). */
export const KEYED_CSS = (p) => `
#${p} .plate-svg .K.t-main { color: var(--ink); }
#${p} .plate-svg .K.t-det { color: var(--ink2); }
#${p} .plate-svg .K.t-con { color: var(--con); }
#${p} .plate-svg .K.t-acc { color: var(--link); }
#${p} .plate-svg .K text { paint-order: stroke; stroke: var(--bg); stroke-width: 6px; stroke-linejoin: round; }
`;

/** Plate placement for the map, clock, truck and camp plates: 1600 x 1000 at 0.8. */
export const PL = { s: 0.8, x: 560, y: 110, w: 1280, h: 800 };
