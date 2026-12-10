// Shared by the Flow Lab scenes (build time only; motion() stays self-contained). Copied from
// the galaxy film's kit and extended for a light app on paper.
//
// still(): a crop of a real capture in a mount. CROP is in the page's own 1x pixels (the file
// is the 2x capture), M is the mount on screen (x, y, w; the height follows the crop). X and
// Y map page pixels to screen pixels for callouts.
//
// clip(): a real recorded clip in a mount. The mount frame lives in the scene; the <video>
// cannot (a timed ancestor), so it goes in the scene's extra() inside an untimed wrapper laid
// exactly over the mount, with its own data-start and data-duration. Anything that must sit
// on top of the video (callouts) goes in a timed overlay clip after it: overlay().
//
// The app is light, so callouts are the link blue over a soft paper-coloured under-stroke
// (halo()), drawn together; labels set inside a screen get the same under-stroke (tag()).

export function still(ctx, file, img, CROP, M, { id, layers = [], cls = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const im = (f, c = "") =>
    `<img class="${c}" src="${ctx.capture(f)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(img.w * s).toFixed(1)}px;height:${(img.h * s).toFixed(1)}px;max-width:none">`;
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot">${im(file)}${layers.map(([f, c]) => im(f, c)).join("")}</div></div>`,
  };
}

/** Only the image layer of a crop (for crossfading another state inside the same mount). */
export function layer(ctx, file, img, CROP, M, cls) {
  const s = M.w / CROP.w;
  return `<img class="${cls}" src="${ctx.capture(file)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(img.w * s).toFixed(1)}px;height:${(img.h * s).toFixed(1)}px;max-width:none">`;
}

export function clip(ctx, file, M, h, { id, start, dur }) {
  return {
    frame: `<div class="mount" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"></div>`,
    video: `<div class="vwrap" id="${id}-vw" style="position:absolute;left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px;overflow:hidden"><video class="clip" id="${id}-v" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="3" src="${ctx.capture(file)}" muted playsinline style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover"></video></div>`,
  };
}

export function overlay(id, start, dur, inner) {
  return `<div class="clip" id="${id}" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="4" style="position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none">${inner}</div>`;
}

/** A callout stroke with its paper under-stroke: ids `${id}` and `${id}-h`. */
export const halo = (id, shape, attrs) =>
  `<${shape} pathLength="100" class="ch" id="${id}-h" ${attrs}/><${shape} pathLength="100" class="cp" id="${id}" ${attrs}/>`;

/** A label set over a screen, in SVG so it can carry the under-stroke. */
export const tag = (id, x, y, text, anchor = "middle") =>
  `<text class="tg" id="${id}" x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;

/** A numbered badge over a screen. */
export const badge = (id, n, x, y) =>
  `<g class="bd" id="${id}"><circle cx="${x}" cy="${y}" r="16"/><text x="${x}" y="${y + 6}" text-anchor="middle">${n}</text></g>`;

/** Callout styles for scene `p` (#s04 and its overlay #s04-ov). */
export const CALLOUT_CSS = (p) => `
#${p} .cp, #${p}-ov .cp { stroke: var(--link); stroke-width: 2.6; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#${p} .ch, #${p}-ov .ch { stroke: var(--surface); stroke-width: 8; opacity: 0.88; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#${p} .tg, #${p}-ov .tg { font: italic var(--serif-w) 29px var(--serif); fill: var(--link); stroke: var(--surface); stroke-width: 7px; stroke-linejoin: round; paint-order: stroke; stroke-dasharray: none; }
#${p} .bd circle, #${p}-ov .bd circle { fill: var(--surface); stroke: var(--link); stroke-width: 2; stroke-dasharray: none; }
#${p} .bd text, #${p}-ov .bd text { fill: var(--link); font: 600 17px "JetBrains Mono", monospace; stroke: none; }
#${p}-ov .callout-label, #${p} .callout-label { font: italic var(--serif-w) 29px/1.25 var(--serif); color: var(--link); white-space: nowrap; position: absolute; }
#${p} .mcap, #${p}-ov .mcap { position: absolute; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#${p} .li, #${p}-ov .li { position: absolute; display: flex; gap: 16px; align-items: baseline; white-space: nowrap; }
#${p} .li b, #${p}-ov .li b { font: 600 18px/1 "JetBrains Mono", monospace; color: var(--link); }
#${p} .li span, #${p}-ov .li span { font: italic var(--serif-w) 29px/1.25 var(--serif); color: var(--link); }
`;

/** Keyed plate groups take their tone's colour (assets/plates/src/keyed.mjs). */
export const KEYED_CSS = (p) => `
#${p} .plate-svg .K.t-main { color: var(--ink); }
#${p} .plate-svg .K.t-det { color: var(--ink2); }
#${p} .plate-svg .K.t-con { color: var(--con); }
#${p} .plate-svg .K.t-acc { color: var(--link); }
`;

/** Plate placement for the plate scenes: 1600x1000 at 0.84. */
export const PL = { s: 0.84, x: 520, y: 100, w: 1344, h: 840 };

/** The page at 1x (the captures are 2x files of a 1600 px wide page). */
export const PAGE = { w: 1600, h: 1310 };
export const NOTES = { w: 1600, h: 1710 };
