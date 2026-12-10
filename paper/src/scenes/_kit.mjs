// Shared by the Paper scenes (build time only; motion() stays self-contained).
//
// Every capture comes from one session on the live app (10 Dec 2026, a fresh browser profile,
// tools/steps.mjs final, tools/session/run.log; FACTS.md). Page coordinates are CSS pixels of
// the 1600 x 1000 page; stills are kept at 2x (3200 wide) with a 1x copy.
//
// mount(): a crop of a still in a mount. CROP is in page pixels, M is the mount on screen
// (x, y, w; the height follows). X and Y map page pixels to screen pixels for callouts. The
// camera moves the inner .cam, never the mount.
// clip(): a recorded clip in a mount. The clips are cut to their crop already (assets/captures
// f01-plane.mp4, f04-fix.mp4), so the video fills the mount. The <video> cannot live in the
// scene (a timed ancestor): it goes in extra() in an untimed wrapper laid over the mount.
// overlay(): a timed layer above the video for callouts.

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
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" data-layout-allow-overflow style="position:absolute;inset:0">${files.map((f, i) => img(f, `im im${i}`)).join("")}${extra}</div></div></div>`,
  };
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

/** Callout styles for scene `p` (#s04 and its overlay #s04-ov). */
export const CALLOUT_CSS = (p) => `
#${p} .cp, #${p}-ov .cp { stroke: var(--link); stroke-width: 2.4; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#${p} .callout-label, #${p}-ov .callout-label { font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--link); white-space: nowrap; position: absolute; }
#${p} .mcap, #${p}-ov .mcap { position: absolute; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
`;

/** Plate placement for the plate scenes: 1600 x 1000 at 0.88; plate y 50 to 880 is screen 150 to 880. */
export const PL = { s: 0.88, x: 256, y: 106, w: 1408, h: 880 };

/** CSS every plate scene adds: keyed groups in ink, their text unstroked. */
export const plateCss = (id) => `
#s${id} .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s${id} .plate-svg .K { color: var(--ink); }
#s${id} .plate-svg .K text { fill: var(--ink2); stroke: none; }
`;

/** The live page, measured at 1600 x 1000 (scratchpad probe of the served page, FACTS.md). */
export const PAGE = {
  canvas: [311, 100, 1253, 855],
  brand: [25, 29, 141, 41],
  pen: [728, 155], eraser: [806, 155], text: [845, 155],
  localCard: [25, 925, 224, 57],
  footer: [322, 966, 120, 22],
  exportButton: [1406, 32.5, 107, 34],
  exportBackup: [1289, 120.5, 218, 39],
  toast: [760, 896, 354, 42],
};

/** A keyboard key, drawn as a film label (not product UI). */
export const key = (k) => `<span class="key">${k}</span>`;
export const KEY_CSS = (p) => `
#${p} .key, #${p}-ov .key { display: inline-flex; align-items: center; justify-content: center; width: 58px; height: 58px; border: 2px solid var(--ink); border-bottom-width: 5px; border-radius: 10px; background: var(--surface); font: 600 28px/1 "JetBrains Mono", monospace; color: var(--ink); }
`;
