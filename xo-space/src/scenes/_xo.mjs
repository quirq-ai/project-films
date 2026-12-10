// Shared build-time pieces for the XO Space scenes: CSS and markup only (a scene's motion is
// serialised on its own and can import nothing).

/** The 1700x680 plates sit at 1:1 in the safe area; their keyed groups take the theme colours. */
export const PLATE_CSS = (s) => `
${s} .cam { position: absolute; inset: 0; transform-origin: 960px 536px; }
${s} .pw { position: absolute; left: 110px; top: 196px; width: 1700px; height: 680px; }
${s} .plate-svg .X-ink { color: var(--ink); }
${s} .plate-svg .X-ink2 { color: var(--ink2); }
${s} .plate-svg .X-acc { color: var(--link); }
${s} .plate-svg .X-lbl { color: var(--ink2); }
${s} .plate-svg .X-lbl-ink { color: var(--ink); }
${s} .plate-svg .X-lbl-acc { color: var(--link); }
`;

/**
 * A crop of a real screen in a mount. CROP is in the screenshot's own pixels (1x, srcW wide),
 * M is the mount on the frame (x, y, w; the height follows the crop). X and Y map screenshot
 * pixels to frame pixels for callouts. Several files stack in one mount (the later ones on
 * top, for a reveal). The scene moves `${id}-cam` (inside the clip), never the mount.
 */
export function mount(ctx, files, CROP, M, { id, srcW = 1600 } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const img = (f, i) =>
    `<img class="im${i}" src="${ctx.capture(f)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(srcW * s).toFixed(1)}px;height:auto;max-width:none">`;
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="scam" id="${id}-cam" style="position:absolute;inset:0">${[].concat(files).map(img).join("")}</div></div></div>`,
  };
}

/** Callouts over a dark screen get a paper halo under the link stroke. */
export const CALLOUT_CSS = (s) => `
${s} .callouts .halo { stroke: var(--surface); stroke-width: 6.5; }
${s} .callout-label.l { text-align: right; }
`;

/** The XO mark (the product's chevrons, from brand/xo-logo.svg), one colour, drawable. */
export const MARK = (cls = "") =>
  `<svg class="xo-mark ${cls}" viewBox="20 150 455 200" fill="none" aria-hidden="true">` +
  [
    "36.99 165.84 118.47 247.31 31.16 334.61",
    "244.91 165.84 163.44 247.31 250.74 334.61",
    "328.12 165.06 246.65 246.53 333.95 333.84",
    "380.51 165.06 461.99 246.53 374.68 333.84",
  ]
    .map((p) => `<polyline pathLength="100" points="${p}"/>`)
    .join("") +
  `</svg>`;

export const MARK_CSS = (s) => `
${s} .xo-mark { display: block; overflow: visible; }
${s} .xo-mark polyline { stroke: var(--ink); stroke-width: 17; stroke-miterlimit: 10; stroke-dasharray: 100 110; }
`;
