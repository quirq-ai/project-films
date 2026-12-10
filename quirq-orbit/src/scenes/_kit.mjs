// Shared by the quirq orbit scenes (build time only; motion() stays self-contained).
//
// still(): a crop of a real capture in a mount. CROP is in the capture's 1x pixels (1600x1000;
// the 2x file is used for sharpness), M is the mount on screen (x, y, w; the height follows the
// crop). X and Y map page pixels to screen pixels for callouts. Several files stack in one mount
// (later ones on top, for a reveal); the scene moves `${id}-cam`, never the mount.
//
// clip(): a real recorded clip (1600x1000, 30 fps) in a mount. The mount frame lives in the
// scene; the <video> cannot (a timed ancestor), so it goes in the scene's extra() inside an
// untimed wrapper laid exactly over the mount, with its own data-start, data-duration and
// data-media-start (where in the recording it starts). Anything that must sit on top of the
// video (callouts, a still that takes over) goes in a timed overlay clip after it: overlay().
//
// Callouts over the dark site are the link blue over a paper halo; labels over it sit on a
// paper pill.

export function still(ctx, files, CROP, M, { id } = {}) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const img = (f, i) =>
    `<img class="im${i}" src="${ctx.capture(f)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(1600 * s).toFixed(1)}px;height:${(1000 * s).toFixed(1)}px;max-width:none">`;
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    html: `<div class="mount" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"><div class="shot"><div class="scam" id="${id}-cam" data-layout-allow-overflow style="position:absolute;inset:0">${[].concat(files).map(img).join("")}</div></div></div>`,
  };
}

export function clip(ctx, file, M, { id, start, dur, from = 0, CROP = { x: 0, y: 0, w: 1600, h: 1000 } }) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    frame: `<div class="mount" id="${id}" style="left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px"></div>`,
    video: `<div class="vwrap" id="${id}-vw" style="position:absolute;left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px;overflow:hidden"><video class="clip" id="${id}-v" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-media-start="${from.toFixed(3)}" data-track-index="3" src="${ctx.capture(file)}" muted playsinline style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(1600 * s).toFixed(1)}px;height:${(1000 * s).toFixed(1)}px;max-width:none"></video></div>`,
  };
}

export function overlay(id, start, dur, inner) {
  return `<div class="clip" id="${id}" data-start="${start.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="4" style="position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none">${inner}</div>`;
}

/** A still laid over a clip's mount inside an overlay (it takes over from the video). */
export function over(ctx, file, CROP, M, { id }) {
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  return `<div class="ovshot" id="${id}" style="position:absolute;left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px;overflow:hidden;background:var(--surface)"><img src="${ctx.capture(file)}" alt="" style="position:absolute;left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(1600 * s).toFixed(1)}px;height:${(1000 * s).toFixed(1)}px;max-width:none"></div>`;
}

/** The small line over a live screen, in the FIG line's place: what it is, and the day. */
export const LIVE = (what) => `<div class="fig"><span>${what}</span><i></i><span>LIVE, 10 DEC 2026</span></div>`;

/** Callout styles for scene `p` (#s04 and its overlay #s04-ov). */
export const CALLOUT_CSS = (p) => `
#${p} .callouts .halo, #${p}-ov .callouts .halo { stroke: var(--surface); stroke-width: 7; }
#${p} .callouts .thick, #${p}-ov .callouts .thick { stroke-width: 3; }
#${p} .callouts .dot, #${p}-ov .callouts .dot { fill: var(--link); stroke: var(--surface); stroke-width: 2.5; stroke-dasharray: none; }
#${p} .pill, #${p}-ov .pill { position: absolute; white-space: nowrap; font: italic var(--serif-w) 27px/1 var(--serif); color: var(--link); background: var(--surface); padding: 7px 14px 9px; border-radius: 10px; box-shadow: 0 10px 24px -14px rgba(0, 0, 0, 0.5); }
#${p} .pill b, #${p}-ov .pill b { font: 500 17px/1 "JetBrains Mono", monospace; font-style: normal; letter-spacing: 1px; color: var(--ink); }
#${p} .mlab, #${p}-ov .mlab { position: absolute; white-space: nowrap; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`;

/** Keyed plate groups take their tone's colour (assets/plates/src/keyed.mjs). */
export const KEYED_CSS = (p) => `
#${p} .plate-svg .K.t-main { color: var(--ink); }
#${p} .plate-svg .K.t-det { color: var(--ink2); }
#${p} .plate-svg .K.t-con { color: var(--con); }
#${p} .plate-svg .K.t-acc { color: var(--link); }
#${p} .plate-svg .K .K-lbl { color: var(--ink2); }
#${p} .plate-svg .K.t-acc .K-lbl { color: var(--link); }
#${p} .plate-svg .K.t-main .K-lbl { color: var(--ink); }
#${p} .plate-svg .fillc { fill: currentColor; stroke: none; stroke-dasharray: none; }
`;

/** Plate placement for the plate scenes: 1600x1000 at full size, so its 16 px labels show at
 *  16 px. The plates keep their drawing inside x 60 to 1600, y 190 to 840: on screen that is
 *  x 110 to 1650, y 220 to 870. */
export const PL = { s: 1, x: 50, y: 30, w: 1600, h: 1000 };

/** The right-hand column beside a live screen: big numerals, units, lines and notes. */
export const SIDE_CSS = (p) => `
#${p} .sd { position: absolute; left: 1190px; width: 620px; }
#${p} .big { font: var(--display-w) 200px/0.86 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#${p} .unit { font: 400 20px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#${p} .ln { font: italic var(--serif-w) 32px/1.3 var(--serif); color: var(--ink2); }
#${p} .ln em { font-style: italic; color: var(--link); }
#${p} .rl { height: 2px; background: var(--ink); transform-origin: 0 50%; }
#${p} .nm { font: var(--display-w) 96px/1 var(--display); color: var(--ink); white-space: nowrap; }
#${p} .ml { font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--link); }
#${p} .nt { position: absolute; left: 1190px; width: 620px; display: flex; gap: 18px; align-items: baseline; }
#${p} .nt b { flex: none; width: 118px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--link); }
#${p} .nt span { font: italic var(--serif-w) 30px/1.25 var(--serif); color: var(--ink2); }
`;

/** Smooth a tracked path ([t, x, y] rows) with a least-squares quadratic in t, sampled every
 *  `step` s from t0 to t1. Returns rows [t, x, y]. */
export function smooth(track, t0, t1, step = 0.5) {
  const fit = (col) => {
    // normal equations for a + b t + c t^2
    let s0 = 0, s1 = 0, s2 = 0, s3 = 0, s4 = 0, y0 = 0, y1 = 0, y2 = 0;
    for (const r of track) {
      const t = r[0], v = r[col];
      s0 += 1; s1 += t; s2 += t * t; s3 += t ** 3; s4 += t ** 4;
      y0 += v; y1 += v * t; y2 += v * t * t;
    }
    const A = [[s0, s1, s2, y0], [s1, s2, s3, y1], [s2, s3, s4, y2]];
    for (let i = 0; i < 3; i++) {
      for (let j = i + 1; j < 3; j++) {
        const f = A[j][i] / A[i][i];
        for (let c = i; c < 4; c++) A[j][c] -= f * A[i][c];
      }
    }
    const x = [0, 0, 0];
    for (let i = 2; i >= 0; i--) {
      let r = A[i][3];
      for (let c = i + 1; c < 3; c++) r -= A[i][c] * x[c];
      x[i] = r / A[i][i];
    }
    return (t) => x[0] + x[1] * t + x[2] * t * t;
  };
  const fx = fit(1), fy = fit(2), out = [];
  for (let t = t0; t <= t1 + 1e-9; t += step) out.push([+t.toFixed(3), fx(t), fy(t)]);
  return out;
}
