// A crop of a real capture in a mount. CROP is in the capture's 1x pixels (capW wide; the 2x
// file is used for sharpness), M is the mount on screen (x, y, w; the height follows the crop).
// X and Y map capture pixels to screen pixels for callouts. The camera, if any, moves the inner
// .cam wrapper, never the mount's clip.

export function mount(ctx, file, CROP, M, { id, cls = "", extra = "", capW = 1600 } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const img = (f, c = "") => `<img class="${c}" src="${ctx.capture(f)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(capW * s).toFixed(1)}px;height:auto">`;
  const files = Array.isArray(file) ? file : [file];
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" style="position:absolute;inset:0">${files.map((f, i) => img(f, `im${i}`)).join("")}${extra}</div></div></div>`,
  };
}

/** Plate placement shared by the plate scenes: 1600x1000 at 0.95, its origin at screen (150, 70),
 *  so the plates' content (x 70 to 1540, y 96 to 850) lands inside the safe area. */
export const PL = { s: 0.95, x: 150, y: 70, w: 1520, h: 950 };
export const PX = (x) => Math.round(PL.x + x * PL.s);
export const PY = (y) => Math.round(PL.y + y * PL.s);
