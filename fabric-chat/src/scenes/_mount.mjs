// A crop of a real screenshot in a mount. The film's screens are the repo's own screenshots
// (docs/screens/*.png, 2160x1350), so CROP is in those pixels and the image is never shown
// larger than one source pixel per screen pixel (M.w <= CROP.w keeps it sharp). M is the
// mount on screen (x, y, w; the height follows the crop). X and Y map source pixels to screen
// pixels for callouts. The camera, if any, moves the inner .cam wrapper, never the mount's clip.

export const SRC_W = 2160;

export function mount(ctx, file, CROP, M, { id, cls = "", extra = "", srcW = SRC_W } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const img = (f, c = "") => `<img class="${c}" src="${ctx.capture(f)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(srcW * s).toFixed(1)}px;height:auto">`;
  const files = Array.isArray(file) ? file : [file];
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" style="position:absolute;inset:0">${files.map((f, i) => img(f, `im${i}`)).join("")}${extra}</div></div></div>`,
  };
}

/** A rounded rectangle callout around source pixels [x0, y0, x1, y1], padded on screen. */
export function ring(m, id, [x0, y0, x1, y1], pad = 7, rx = 9) {
  const a = m.X(x0) - pad, b = m.Y(y0) - pad, c = m.X(x1) + pad, d = m.Y(y1) + pad;
  return { svg: `<rect pathLength="100" id="${id}" x="${a}" y="${b}" width="${c - a}" height="${d - b}" rx="${rx}"/>`, x0: a, y0: b, x1: c, y1: d, cx: Math.round((a + c) / 2), cy: Math.round((b + d) / 2) };
}

/** Plate placement shared by the plate scenes: 1600x1000 at 0.9, its y 40 at screen y 150. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
export const PX = (x) => Math.round(PL.x + x * PL.s);
export const PY = (y) => Math.round(PL.y + y * PL.s);
