// A real screen recording (assets/captures/*.mp4, 1280x800, recorded live with shoot.mjs)
// shown in a mount. HyperFrames owns video playback, and a timed <video> may not sit inside
// a timed scene, so the video goes in the scene's extra(ctx) layer: a full-frame wrapper
// (.vcam) above the scenes, positioned exactly over the mount frame the scene draws in
// html(ctx). Callouts that land on the picture go in a timed overlay (.ocam) above it. The
// scene moves its own .cam, the .vcam and the .ocam with the same tweens (cam()), so the
// three stay registered. CROP is in capture pixels; M is the mount on screen (x, y, w).

export const CAP = { w: 1280, h: 800 };

export const CLIP_CSS = `
.vcam, .ocam { position: absolute; inset: 0; transform-origin: 960px 540px; }
.cam { position: absolute; inset: 0; transform-origin: 960px 540px; }
.vwin { position: absolute; overflow: hidden; }
.vwin video { position: absolute; max-width: none; display: block; }
.over { position: absolute; inset: 0; }
.over .callouts path, .over .callouts ellipse, .over .callouts circle, .over .callouts rect, .over .callouts line { stroke-width: 3; }
.over .callouts .halo path, .over .callouts .halo ellipse, .over .callouts .halo circle, .over .callouts .halo rect, .over .callouts .halo line { stroke: var(--surface); stroke-width: 8; opacity: 0.9; }
`;

export function clip(ctx, { id, file, CROP, M, mediaStart = 0, rate = 1, start, dur, track = 3 }) {
  const seg = ctx.seg;
  const s = M.w / CROP.w;
  const h = Math.round(CROP.h * s);
  const t0 = start ?? seg.start, d = dur ?? seg.dur;
  const box = `left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${h}px`;
  return {
    s,
    h,
    X: (x) => Math.round(M.x + (x - CROP.x) * s),
    Y: (y) => Math.round(M.y + (y - CROP.y) * s),
    /** The mount frame (crop marks, hairline, shadow), drawn in the scene under the video. */
    frame: `<div class="mount" id="${id}-frame" style="${box}"></div>`,
    /** The video, for extra(ctx). */
    video: `<div class="vcam" id="${id}-vcam"><div class="vwin" id="${id}-win" style="${box}"><video id="${id}-v" class="clip" src="${ctx.capture(file)}" data-start="${t0.toFixed(3)}" data-duration="${d.toFixed(3)}" data-track-index="${track}" data-media-start="${mediaStart}"${rate !== 1 ? ` data-playback-rate="${rate}"` : ""} muted playsinline data-layout-allow-overflow style="left:${(-CROP.x * s).toFixed(1)}px;top:${(-CROP.y * s).toFixed(1)}px;width:${(CAP.w * s).toFixed(1)}px;height:${(CAP.h * s).toFixed(1)}px"></video></div></div>`,
    /** A timed overlay above the video for callouts on the picture, for extra(ctx). */
    over: (inner) => `<div class="clip over" id="${id}-over" data-start="${t0.toFixed(3)}" data-duration="${d.toFixed(3)}" data-track-index="${track + 1}"><div class="ocam" id="${id}-ocam">${inner}</div></div>`,
  };
}
