// A crop of a real capture in a mount. The captures are 1440 CSS pixels wide (the 2x file
// is used for sharpness). CROP is in those 1x pixels ({ x, y, w, h }), M is the mount on
// screen ({ x, y, w }: the height follows the crop). X and Y map capture pixels to screen
// pixels for callouts. Several files stack in the same mount (for a crossfade); the camera,
// if any, moves the inner .cam wrapper, never the mount's clip.

const CAP_W = 1440;

export function mount(ctx, file, CROP, M, { id, cls = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const files = Array.isArray(file) ? file : [file];
  const img = (f, i) => `<img class="im${i}" data-layout-allow-overflow src="${ctx.capture(f)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(CAP_W * s).toFixed(1)}px;height:auto;max-width:none">`;
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" style="position:absolute;inset:0">${files.map(img).join("")}</div></div></div>`,
  };
}

/** Plate placement used by the full-frame plate scenes: 1600x1000 at scale 1. */
export const plateBox = (left, top, s = 1) => `position:absolute;left:${left}px;top:${top}px;width:${1600 * s}px;height:${1000 * s}px`;
