// Shared by the quitter scenes (build time only; motion() stays self-contained).
//
// Every capture is a page of the quitter app at 1600 px wide, kept at 2x (3200 wide) with a 1x
// copy (assets/captures, FACTS.md "Live and local"): the live site on 10 Dec 2026, not signed in
// and nothing posted, and one LOCAL RUN of the same commit for the demo reply in frame 07.
// Page coordinates below are CSS pixels of those pages.
//
// mount(): a crop of a still in a mount. CROP is in page pixels, M is the mount on screen
// (x, y, w; the height follows). X and Y map page pixels to screen pixels for callouts. The
// camera moves the inner .cam, never the mount. Several files stack in one cam (im0, im1, ...)
// so a scene can dissolve between states of the same page.

export function mount(ctx, file, CROP, M, { id, iw = 1600, cls = "", extra = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const img = (f, c = "") => `<img class="${c}" src="${ctx.capture(f)}" alt="" data-layout-allow-overflow style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(iw * s).toFixed(1)}px;height:auto">`;
  const files = Array.isArray(file) ? file : [file];
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    // page px to px inside the cam (for callouts that move with the camera)
    cx: (x) => +((x - CROP.x) * s).toFixed(1),
    cy: (y) => +((y - CROP.y) * s).toFixed(1),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" data-layout-allow-overflow style="position:absolute;inset:0">${files.map((f, i) => img(f, `im im${i}`)).join("")}${extra}</div></div></div>`,
  };
}

/**
 * A callout over a screen. The app is dark navy, so the link blue alone would sink into it:
 * each shape is drawn twice, a soft paper-coloured under-stroke (id-h) and the blue line (id),
 * drawn on together (k.draw([$(id + "-h"), $(id)], ...)).
 */
export const halo = (id, shape, attrs) =>
  `<${shape} pathLength="100" class="ch" id="${id}-h" ${attrs}/><${shape} pathLength="100" class="cp" id="${id}" ${attrs}/>`;

/** Callout and mount-caption styles for scene `p` (e.g. "s02"). */
export const CALLOUT_CSS = (p) => `
#${p} .cp { stroke: var(--link); stroke-width: 2.6; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#${p} .ch { stroke: var(--surface); stroke-width: 8; opacity: 0.9; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#${p} .co { position: absolute; left: 0; top: 0; overflow: visible; }
#${p} .callout-label { font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); white-space: nowrap; position: absolute; }
#${p} .mcap { position: absolute; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#${p} .cam { transform-origin: 0 0; }
`;

/** Plate placement for the plate scenes: 1600 x 1000 at 0.88; plate y 50 to 880 is screen 150 to 880. */
export const PL = { s: 0.88, x: 256, y: 106, w: 1408, h: 880 };
/** Plate px to screen px. */
export const PX = (x) => Math.round(PL.x + x * PL.s);
export const PY = (y) => Math.round(PL.y + y * PL.s);

/** CSS every plate scene adds: keyed groups in ink, their text unstroked, code set literally. */
export const plateCss = (id) => `
#s${id} .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s${id} .plate-svg text { font-variant-ligatures: none; }
#s${id} .plate-svg .K { color: var(--ink); }
#s${id} .plate-svg .K text { fill: var(--ink2); stroke: none; }
#s${id} .plate-svg .K .nt text { fill: var(--link); }
#s${id} .plate-svg .K .key text { fill: var(--link); }
#s${id} .plate-svg .K .mut text, #s${id} .plate-svg .K .cm text { fill: var(--muted); }
#s${id} .plate-svg .L-lbl .nt text { fill: var(--link); }
`;
