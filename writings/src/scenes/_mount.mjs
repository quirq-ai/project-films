// A crop of a real capture in a mount. CROP is in the capture's 1x pixels (1600 wide; the
// 2x file is used for sharpness), M is the mount on screen (x, y, w; the height follows the
// crop). X and Y map capture pixels to screen pixels for callouts. The camera, if any,
// moves the inner .cam wrapper, never the mount's clip.

export function mount(ctx, file, CROP, M, { id, cls = "", extra = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const img = (f, c = "") => `<img class="${c}" src="${ctx.capture(f)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(1600 * s).toFixed(1)}px;height:auto">`;
  const files = Array.isArray(file) ? file : [file];
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" style="position:absolute;inset:0">${files.map((f, i) => img(f, `im${i}`)).join("")}${extra}</div></div></div>`,
  };
}

/** Plate placement shared by the plate scenes: 1600x1000 at 0.9, its y 40 at screen y 150. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
export const PX = (x) => Math.round(PL.x + x * PL.s);
export const PY = (y) => Math.round(PL.y + y * PL.s);

/** A loupe: a small crop of a capture (CROP in 1x pixels) magnified to `L.w` wide at L.x, L.y
 *  on screen, so a mark too small to read in its mount can be read in place. Returns the box
 *  (x0, y0, x1, y1) for a ring. Style it with `.loupe`. */
export function loupe(ctx, file, CROP, L, { id } = {}) {
  const s = L.w / CROP.w;
  const h = Math.round(CROP.h * s);
  return {
    x0: L.x, y0: L.y, x1: L.x + L.w, y1: L.y + h,
    html: `<div class="loupe" id="${id}" style="left:${L.x}px;top:${L.y}px;width:${L.w}px;height:${h}px"><img src="${ctx.capture(file)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(1600 * s).toFixed(1)}px;height:auto"></div>`,
  };
}

export const LOUPE_CSS = (sid) => `#${sid} .loupe { position: absolute; overflow: hidden; background: var(--surface); border-radius: 8px; box-shadow: 0 0 0 1.5px var(--line), 0 22px 40px -18px rgba(28, 27, 24, 0.5); }`;
