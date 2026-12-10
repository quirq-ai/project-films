// Shared by the lockstep scenes (build time only; motion() stays self-contained).
//
// mount(): a crop of a real capture in a mount. CROP is in the capture's 1x pixels (1600
// wide; the @2x file is used for sharpness), M is the mount on screen (x, y, w; the height
// follows the crop). X and Y map capture pixels to screen pixels for callouts.
//
// clip(): a real recorded clip (1600 x 1000, 30 fps) in a mount, cropped the same way. The
// mount frame lives in the scene; the <video> cannot (a timed ancestor), so it goes in the
// scene's extra() inside an untimed wrapper laid exactly over the mount, with its own
// data-start and data-duration. Anything on top of the video goes in a timed overlay().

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
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" style="position:absolute;inset:0">${files.map((f, i) => img(f, `im${i}`)).join("")}${extra}</div></div></div>`,
  };
}

export function clip(ctx, file, CROP, M, { id, start, dur, still = "" }) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const pos = `position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(1600 * s).toFixed(1)}px;height:${(1000 * s).toFixed(1)}px`;
  // the still (the clip's last frame) sits in the mount under the video, so the frame holds
  // when the recording ends before the scene does
  const under = still ? `<div class="shot"><img src="${ctx.capture(still)}" alt="" data-layout-allow-overflow style="${pos}"></div>` : "";
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    frame: `<div class="mount" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px">${under}</div>`,
    video: `<div class="vwrap" id="${id}-vw" style="position:absolute;left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px;overflow:hidden"><video class="clip" id="${id}-v" data-layout-allow-overflow data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="3" src="${ctx.capture(file)}" muted playsinline style="${pos}"></video></div>`,
  };
}

export function overlay(id, start, dur, inner) {
  return `<div class="clip" id="${id}" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="4" style="position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none">${inner}</div>`;
}

/** Callouts over the dark game use a light stroke (.cl); the list in the margin keeps them. */
export const CALLOUT_CSS = (p) => `
#${p} .cl, #${p}-ov .cl { stroke: #a9c2ff; stroke-width: 2.6; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#${p} .bd circle, #${p}-ov .bd circle { fill: rgba(8, 9, 18, 0.62); stroke: #a9c2ff; stroke-width: 2; stroke-dasharray: none; }
#${p} .bd text, #${p}-ov .bd text { fill: #d4e0ff; font: 600 17px "JetBrains Mono", monospace; stroke: none; }
#${p} .li { position: absolute; display: flex; gap: 16px; align-items: baseline; white-space: nowrap; }
#${p} .li b { font: 600 18px/1 "JetBrains Mono", monospace; color: var(--link); }
#${p} .li span { font: italic var(--serif-w) 30px/1.2 var(--serif); color: var(--link); }
#${p} .mcap { position: absolute; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#${p} .live { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#${p} .live b { font-weight: 500; color: var(--link); }
#${p} .live i { display: block; width: 40px; height: 1.5px; background: var(--line); }
#${p} .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--link); }
#${p} .loupe { outline-offset: 8px; }
#${p} .loupe::before, #${p} .loupe::after { width: 22px; height: 22px; }
#${p} .loupe::before { left: -10px; top: -10px; }
#${p} .loupe::after { right: -10px; bottom: -10px; }
#${p} .ul { position: absolute; height: 3px; background: var(--link); transform-origin: 0 50%; }
`;

/** A numbered badge for a callout over the game. */
export const badge = (id, n, x, y) => `<g class="bd" id="${id}"><circle cx="${x}" cy="${y}" r="16"/><text x="${x}" y="${y + 6}" text-anchor="middle">${n}</text></g>`;

/** Plate placement shared by the plate scenes: 1600x1000 at 0.9, its y 40 at screen y 150. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };
export const PX = (x) => Math.round(PL.x + x * PL.s);
export const PY = (y) => Math.round(PL.y + y * PL.s);
