// Build-time pieces shared by the XO Space Docs scenes: markup and CSS only (a scene's motion is
// serialised on its own and can import nothing).

/**
 * A crop of a real capture in a mount. CROP is in the capture's 1x pixels (1600 wide; the 2x
 * file is used for sharpness), M is the mount on screen (x, y, w; the height follows the crop).
 * X and Y map capture pixels to screen pixels for callouts. The camera, if any, moves the inner
 * `${id}-cam` wrapper, never the mount's clip.
 */
export function mount(ctx, file, CROP, M, { id, cls = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const img = `<img src="${ctx.capture(file)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(1600 * s).toFixed(1)}px;height:auto;max-width:none">`;
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" style="position:absolute;inset:0">${img}</div></div></div>`,
  };
}

/** Plate placement shared by the plate scenes: 1600x1000 at 0.9, its y 40 at screen y 150. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };

/** The opening page (01), reused as the ghost under the name (02) and the close (11). */
export const OPEN = { file: "space-ui-overview@2x.png", CROP: { x: 0, y: 0, w: 1310, h: 760 }, M: { x: 655, y: 200, w: 1155 } };

// The XO mark: its four strokes from public/xo.svg (the file has a <style> block, so it is drawn
// here instead of through ctx.wordmark), in one colour, the ink, as the xo-space film draws it.
const STROKES = [
  "36.99 165.84 118.47 247.31 31.16 334.61",
  "244.91 165.84 163.44 247.31 250.74 334.61",
  "328.12 165.06 246.65 246.53 333.95 333.84",
  "380.51 165.06 461.99 246.53 374.68 333.84",
];

/**
 * The name, set as one SVG 1920x260: the mark and "Space Docs" in the display face (160 px,
 * 592 px wide, measured), centred together. The text draws its outline, then fills.
 */
export function NAME(id, top) {
  const mw = 273, mh = 120, gap = 34, tw = 592;
  const x0 = Math.round((1920 - (mw + gap + tw)) / 2);
  const base = 182;
  const mark = `<svg class="xo-mark" x="${x0}" y="${base - 56 - mh / 2}" width="${mw}" height="${mh}" viewBox="20 150 455 200">${STROKES.map((p) => `<polyline pathLength="100" points="${p}"/>`).join("")}</svg>`;
  return `<div class="nm" id="${id}" style="top:${top}px"><svg viewBox="0 0 1920 260">${mark}<text x="${x0 + mw + gap}" y="${base}">Space Docs</text></svg></div>`;
}

export const NAME_CSS = (s) => `
${s} .nm { position: absolute; left: 0; right: 0; height: 260px; }
${s} .nm svg { width: 100%; height: 100%; overflow: visible; }
${s} .nm text { font-family: var(--display); font-weight: var(--display-w); font-size: 160px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 2600; paint-order: stroke; }
${s} .nm .xo-mark { overflow: visible; }
${s} .nm .xo-mark polyline { fill: none; stroke: var(--ink); stroke-width: 17; stroke-miterlimit: 10; stroke-dasharray: 100 110; }
`;

/** A ghost of the opening page, without the mount's marks. */
export const GHOST_CSS = (s) => `
${s} .ghost { position: absolute; inset: 0; }
${s} .ghost .mount { box-shadow: none; outline-color: transparent; }
${s} .ghost .mount::before, ${s} .ghost .mount::after { display: none; }
`;
