// Shared by the earth scenes (build time only; motion() stays self-contained). Adapted from
// galaxy's _kit.mjs.
//
// Every capture is the live app at a 1600x1000 page, saved at 2x (<name>@2x.png) with a 1x
// copy. CROP is in page pixels; M is the mount on screen (x, y, w; the height follows the
// crop). X and Y map page pixels to screen pixels for callouts. Every crop ends above page
// y 945: the globe's own credit row sits at y 948 to 962 in 11 px type, too small to read
// in a mount, so it is left out of every frame (FACTS.md, Credits) and the close names the
// providers instead.
//
// clip(): a real recorded clip in a mount. The mount frame lives in the scene; the <video>
// cannot (a timed ancestor), so it goes in the scene's extra() inside an untimed wrapper laid
// exactly over the mount, with its own data-start and data-duration. Anything that must sit
// on top of the video (callouts) goes in a timed overlay clip after it: overlay().

export const M = { x: 120, y: 214, w: 1150 };
export const COL = 1330; // the right-hand column beside a mount

export function still(ctx, files, CROP, Mt, { id } = {}) {
  const s = Mt.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const list = Array.isArray(files) ? files : [files];
  const im = (f, i) =>
    `<img class="im${i}" id="${id}-i${i}" src="${ctx.capture(`${f}@2x.png`)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(1600 * s).toFixed(1)}px;height:${(1000 * s).toFixed(1)}px;max-width:none">`;
  return {
    s,
    h,
    X: (x) => Math.round(Mt.x + (x - CROP.x) * s),
    Y: (y) => Math.round(Mt.y + (y - CROP.y) * s),
    html: `<div class="mount" id="${id}" style="left:${Mt.x}px;top:${Mt.y}px;width:${Mt.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" style="position:absolute;inset:0">${list.map(im).join("")}</div></div></div>`,
  };
}

export function clip(ctx, file, Mt, h, { id, start, dur }) {
  return {
    frame: `<div class="mount" id="${id}" style="left:${Mt.x}px;top:${Mt.y}px;width:${Mt.w}px;height:${h}px"></div>`,
    video: `<div class="vwrap" id="${id}-vw" style="position:absolute;left:${Mt.x}px;top:${Mt.y}px;width:${Mt.w}px;height:${h}px;overflow:hidden"><video class="clip" id="${id}-v" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="3" src="${ctx.capture(file)}" muted playsinline style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover"></video></div>`,
  };
}

export function overlay(id, start, dur, inner) {
  return `<div class="clip" id="${id}" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="4" style="position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none">${inner}</div>`;
}

/** Callout styles for scene `p` (#s04 and its overlay #s04-ov). */
export const CALLOUT_CSS = (p) => `
#${p} .cl, #${p}-ov .cl { stroke: #a9c2ff; stroke-width: 3; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#${p} .callouts.onimg, #${p}-ov .callouts.onimg { filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.7)); }
#${p} .cp, #${p}-ov .cp { stroke: var(--link); stroke-width: 2.2; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
#${p}-ov .callout-label, #${p} .callout-label { font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); white-space: nowrap; position: absolute; }
#${p} .stack, #${p}-ov .stack { position: absolute; left: ${COL}px; }
#${p} .stack .row, #${p}-ov .stack .row { font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; margin-bottom: 20px; }
#${p} .stack .row b, #${p}-ov .stack .row b { font-weight: 500; color: var(--ink); }
`;

/** Plate placement for the plate scenes. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
