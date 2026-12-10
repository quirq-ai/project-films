// Shared by the docs scenes (build time only; motion() stays self-contained).
//
// still(): a crop of a real capture in a mount. CROP is in the capture's 1x pixels (capW wide;
// the file itself is the 2x capture, for sharpness), M is the mount on screen (x, y, w; the
// height follows the crop). X and Y map 1x capture pixels to screen pixels for callouts.
//
// clip(): a real recorded clip in a mount, cropped the same way. The mount frame lives in the
// scene; the <video> cannot (a timed ancestor), so it goes in the scene's extra() inside an
// untimed wrapper laid exactly over the mount, with its own data-start and data-duration.
// Anything that must sit on top of the video (callouts) goes in a timed overlay clip after it:
// overlay().

const geom = (CROP, M) => {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  return { s, h, X: (x) => Math.round(M.x + (x - CROP.x) * s), Y: (y) => Math.round(M.y + (y - CROP.y) * s) };
};

export function still(ctx, file, CROP, M, { id, capW = 1600, cls = "" } = {}) {
  const g = geom(CROP, M);
  return {
    ...g,
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${g.h}px"><div class="shot"><img src="${ctx.capture(file)}" alt="" style="position:absolute;left:${(-CROP.x * g.s).toFixed(1)}px;top:${(-CROP.y * g.s).toFixed(1)}px;width:${(capW * g.s).toFixed(1)}px;height:auto"></div></div>`,
  };
}

export function clip(ctx, file, CROP, M, { id, start, dur, capW, capH }) {
  const g = geom(CROP, M);
  return {
    ...g,
    frame: `<div class="mount" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${g.h}px"></div>`,
    video: `<div class="vwrap" id="${id}-vw" style="position:absolute;left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${g.h}px;overflow:hidden"><video class="clip" id="${id}-v" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="3" src="${ctx.capture(file)}" muted playsinline style="position:absolute;left:${(-CROP.x * g.s).toFixed(1)}px;top:${(-CROP.y * g.s).toFixed(1)}px;width:${(capW * g.s).toFixed(1)}px;height:${(capH * g.s).toFixed(1)}px"></video></div>`,
  };
}

export function overlay(id, start, dur, inner) {
  return `<div class="clip" id="${id}" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="4" style="position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none">${inner}</div>`;
}

// Callout shapes in screen pixels (all strokes carry pathLength so k.draw can draw them on).
export const ring = (id, x, y, w, h, r = 10) => `<rect pathLength="100" id="${id}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
export const dot = (id, x, y, r = 28) => `<circle pathLength="100" id="${id}" cx="${x}" cy="${y}" r="${r}"/>`;
export const uline = (id, x1, x2, y) => `<path pathLength="100" id="${id}" d="M${x1} ${y}L${x2} ${y}"/>`;
/** A square bracket along a run of lines: the open side faces `dir` (-1 left, 1 right). */
export const bracket = (id, x, y1, y2, dir = -1, d = 12) => `<path pathLength="100" id="${id}" d="M${x + dir * d} ${y1}L${x} ${y1}L${x} ${y2}L${x + dir * d} ${y2}"/>`;
export const lead = (id, x1, y1, x2, y2) => `<path pathLength="100" id="${id}" d="M${x1} ${y1}L${x2} ${y2}"/>`;
export const label = (id, x, y, text, { anchor = "start", size } = {}) =>
  `<div class="callout-label" id="${id}" style="left:${x}px;top:${y}px;${anchor === "end" ? "transform:translateX(-100%);" : ""}${size ? `font-size:${size}px;` : ""}">${text}</div>`;

/** Callout styles for scene `p` (#s05 and its overlay #s05-ov). */
export const CALLOUT_CSS = (p) => `
#${p} .callouts, #${p}-ov .callouts { position: absolute; left: 0; top: 0; overflow: visible; }
#${p}-ov .callout-label, #${p} .callout-label { position: absolute; font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); white-space: nowrap; }
#${p}-ov .callout-label b, #${p} .callout-label b { font: 600 22px/1 "JetBrains Mono", monospace; font-style: normal; margin-right: 12px; }
`;

/** Keyed plate groups take their tone's colour (assets/plates/src/keyed.mjs). */
export const KEYED_CSS = (p) => `
#${p} .plate-svg .K.t-main { color: var(--ink); }
#${p} .plate-svg .K.t-det { color: var(--ink2); }
#${p} .plate-svg .K.t-con { color: var(--con); }
#${p} .plate-svg .K.t-acc { color: var(--link); }
`;

/** Plate placement: 1600x1000 at 0.9, left at 240; top set per plate so its content centres. */
export const plateBox = (y) => ({ s: 0.9, x: 240, y, w: 1440, h: 900 });

// The home terminal clips (pick, standin, typed): 1104 x 569 at 1x, 2208 x 1138 on disk.
export const HOME = { capW: 1104, capH: 569 };
// The hook's placement, shared by 01, 05 and the ghosts in 02 and 12.
export const HOOK_CROP = { x: 0, y: 0, w: 1104, h: 569 };
export const HOOK_M = { x: 140, y: 218, w: 1270 };
