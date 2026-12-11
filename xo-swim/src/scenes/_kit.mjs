// Shared by the xo-swim scenes (build time only; motion() stays self-contained).
//
// Every screen is a LOCAL RUN (FACTS.md): HEAD b9181e0 served from a scratch copy against a
// stand-in API with made-up data, captured at 1600 x 1000 (2x files, 1x copies). CROP is in
// those page pixels; M is the mount on screen (x, y, w; the height follows). X and Y map page
// pixels to screen pixels for callouts. A camera moves the inner .cam, never the mount.

export function mount(ctx, file, CROP, M, { id, cls = "", extra = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const img = (f, c = "") => `<img class="${c}" src="${ctx.capture(f)}" alt="" data-layout-allow-overflow style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(1600 * s).toFixed(1)}px;height:auto">`;
  const files = Array.isArray(file) ? file : [file];
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" data-layout-allow-overflow style="position:absolute;inset:0">${files.map((f, i) => img(f, `im im${i}`)).join("")}${extra}</div></div></div>`,
  };
}

/** The mount caption above a screen: what it is and that it is a LOCAL RUN. */
export const MCAP_CSS = (p) => `
#${p} .mcap { position: absolute; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
`;

/** Plate placement: 1600 x 1000 at 0.88; plate y 50 to 880 is screen 150 to 880. */
export const PL = { s: 0.88, x: 256, y: 106, w: 1408, h: 880 };

/** CSS every plate scene adds: keyed groups in ink, their text unstroked. */
export const plateCss = (id) => `
#s${id} .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s${id} .plate-svg .K { color: var(--ink); }
#s${id} .plate-svg .K text { fill: var(--ink2); stroke: none; }
`;

/** A callout shape with a pale halo under it, so the accent line reads on a dark screen.
 *  The halo gets the shape's id plus "h"; draw both together. */
export const withHalo = (shape) => shape.replace(/id="([^"]+)"/, 'id="$1h" class="halo"') + "\n" + shape;
export const HALO_CSS = (p) => `
#${p} .callouts .halo, #${p}-ov .callouts .halo { stroke: var(--surface); stroke-width: 7; opacity: 0.92; }
`;
