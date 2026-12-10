// A crop of a real capture in a mount. CROP is in the capture's 1x pixels (both Euler screens
// are 1440 wide at 1x; the local run also has a 2x file for sharpness), M is the mount on
// screen (x, y, w; the height follows the crop). X and Y map capture pixels to screen pixels
// for callouts outside the mount; x and y map them to the mount's own pixels, for an overlay
// passed in `extra`, which sits inside the camera wrapper and so moves with it.

export function mount(ctx, file, CROP, M, { id, cls = "", extra = "", capW = 1440 } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const img = (f, c = "") => `<img class="${c}" src="${ctx.capture(f)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(capW * s).toFixed(1)}px;height:auto">`;
  const files = Array.isArray(file) ? file : [file];
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    x: (x) => +((x - CROP.x) * s).toFixed(1),
    y: (y) => +((y - CROP.y) * s).toFixed(1),
    html: `<div class="mount ${cls}" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="cam" id="${id}-cam" style="position:absolute;inset:0">${files.map((f, i) => img(f, `im${i}`)).join("")}${extra}</div></div></div>`,
  };
}

/** Plate placement shared by the plate scenes: 1600x1000 at 0.9, its y 40 at screen y 150. */
export const PL = { s: 0.9, x: 240, y: 114, w: 1440, h: 900 };

/** The source line over a screen: where it came from and when (FACTS.md, The screens). */
export const source = (id, kind, rest) => `<div class="src" id="${id}"><span class="dot"></span><b>${kind}</b><i></i><span>${rest}</span></div>`;
export const SOURCE_CSS = (s) => `
${s} .src { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
${s} .src b { font-weight: 500; color: var(--link); }
${s} .src i { display: block; width: 40px; height: 1.5px; background: var(--line); }
${s} .src .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--link); }
`;
