// Shared by the quirq_ai scenes (build time only; motion() stays self-contained).
//
// still(): a crop of a real capture in a mount (after website/src/scenes/_kit.mjs). CROP is
// in the capture's 1x pixels (1600 x 1000; the @2x file is used for sharpness), M is the
// mount on screen (x, y, w; the height follows the crop). X and Y map capture pixels to
// screen pixels for callouts.
//
// clip(): the scroll recording in a mount. The <video> cannot sit inside a timed scene, so it
// goes in the scene's extra() inside an untimed wrapper laid exactly over the mount, with its
// own data-start and data-duration. Anything on top of the video goes in overlay().
//
// Every screen in this film is the site's dark page, so callouts drawn ON a screen use a
// light stroke (.cl); callouts and labels on the paper around it use the link colour.

export const IMG = { w: 1600, h: 1000 };

export function still(ctx, file, CROP, M, { id, cls = "", inner = "" } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" data-layout-allow-overflow style="position:absolute;inset:0"><img src="${ctx.capture(file)}" alt="" data-layout-allow-overflow style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(IMG.w * s).toFixed(1)}px;height:${(IMG.h * s).toFixed(1)}px">${inner}</div></div></div>`,
  };
}

export function clip(ctx, file, vid, CROP, M, { id, start, dur, from = 0 }) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    frame: `<div class="mount" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"></div>`,
    video: `<div class="vwrap" id="${id}-vw" style="position:absolute;left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px;overflow:hidden"><video class="clip" id="${id}-v" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="3"${from ? ` data-media-start="${from.toFixed(3)}"` : ""} src="${ctx.capture(file)}" muted playsinline style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(vid.w * s).toFixed(1)}px;height:${(vid.h * s).toFixed(1)}px"></video></div>`,
  };
}

export function overlay(id, start, dur, inner) {
  return `<div class="clip" id="${id}" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="4" style="position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none">${inner}</div>`;
}

/** Callout styles for scene `p` (#s06 and its overlay #s06-ov). */
export const CALLOUT_CSS = (p) => `
#${p} .callouts .cl, #${p}-ov .callouts .cl { stroke: #b4c8ff; stroke-width: 2.6; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#${p} .callouts .cp, #${p}-ov .callouts .cp { stroke: var(--link); stroke-width: 2.4; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#${p}-ov .callout-label, #${p} .callout-label { font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); white-space: nowrap; position: absolute; }
#${p} .callout-label.l { text-align: right; }
`;

/** Keyed plate groups (assets/plates/src/keyed.mjs): ink strokes, ink2 text; accents in link. */
export const KEYED_CSS = (p, acc = []) => `
#${p} .plate-svg .K { color: var(--ink); }
#${p} .plate-svg .K text { fill: var(--ink2); }
${acc.map((key) => `#${p} .plate-svg .K-${key} { color: var(--link); }\n#${p} .plate-svg .K-${key} text { fill: var(--link); }`).join("\n")}
`;

/** Plate placement shared by the plate scenes: 1600 x 1000 at 0.9, its y 40 at screen y 150. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };

// ------------------------------------------------------------------ cards of lines (08, 12)
// After agent-skills/src/scenes/_term.mjs: a terminal or file card in the film's own type.

export const termCss = (sc, { font = 21, lh = 34, pad = 24, padX = 30 } = {}) => `
${sc} .term { position: absolute; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
${sc} .bar { height: 56px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
${sc} .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
${sc} .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .body { position: relative; padding: ${pad}px ${padX}px; font: 400 ${font}px/${lh}px "JetBrains Mono", monospace; color: var(--ink); font-variant-ligatures: none; }
${sc} .ln { position: relative; height: ${lh}px; white-space: pre; }
${sc} .ps { color: var(--link); }
${sc} .m { color: var(--muted); }
${sc} .k { color: var(--ink2); }
${sc} .hl { position: absolute; left: ${padX - 8}px; right: ${padX - 8}px; height: ${lh}px; border-radius: 6px; background: color-mix(in oklab, var(--link) 14%, transparent); box-shadow: inset 3px 0 0 var(--link); transform-origin: 0 50%; }
`;

export const bar = (label) => `<div class="bar"><i></i><i></i><i></i><span>${label}</span></div>`;
