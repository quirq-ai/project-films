// A crop of a real capture in a mount. This film's screens are its LOCAL RUN captures
// (assets/captures, 1440x900 at 2x), so CROP is in their 1x pixels (1440 wide) and the 2x
// file is used for sharpness. M is the mount on screen (x, y, w; the height follows the
// crop). X and Y map capture pixels to screen pixels for callouts. Several files stack in one
// mount (.im0, .im1, ...) so a scene can cut between states of the same page. The camera, if
// any, moves the inner .cam wrapper, never the mount's clip.

export const SRC_W = 1440;

export function mount(ctx, file, CROP, M, { id, cls = "", extra = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const img = (f, c = "") => `<img class="${c}" src="${ctx.capture(f)}" alt="" data-layout-allow-overflow style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(SRC_W * s).toFixed(1)}px;height:auto">`;
  const files = Array.isArray(file) ? file : [file];
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" style="position:absolute;inset:0">${files.map((f, i) => img(f, `im${i}`)).join("")}${extra}</div></div></div>`,
  };
}

/** A rounded rectangle callout around capture pixels [x0, y0, x1, y1], padded on screen. */
export function ring(m, id, [x0, y0, x1, y1], pad = 7, rx = 9) {
  const a = m.X(x0) - pad, b = m.Y(y0) - pad, c = m.X(x1) + pad, d = m.Y(y1) + pad;
  return { svg: `<rect pathLength="100" id="${id}" x="${a}" y="${b}" width="${c - a}" height="${d - b}" rx="${rx}"/>`, x0: a, y0: b, x1: c, y1: d, cx: Math.round((a + c) / 2), cy: Math.round((b + d) / 2) };
}

/** The Sources page with both sources added (a4), as 01 leaves it: 02 and 08 bring it back as a ghost. */
export const SOURCES = { file: "a4-notes@2x.png", CROP: { x: 262, y: 70, w: 916, h: 490 }, M: { x: 230, y: 236, w: 1080 } };

/** Plate placement: 1600x1000 at 0.94; the plate's content (its y 170 to 870) sits between screen y 200 and 858. */
export const PL = { s: 0.94, x: 208, y: 40, w: 1504, h: 940 };
