// 07 · A tap. The live tree, camera still (tap.mp4): three taps, each sending a ripple of
// light out from the spot it hits (main.js:568-578, a ring of shape 1 at the picked point).
// The first at the foot of the trunk, the second high in the crown, the third out on a limb;
// a marker lands on each tap as it happens. Height picks the note: one of the mood's eleven
// (music.js:31, 530-539), low at the foot of the trunk, higher up the tree, higher in the scale.

import { clip, CLIP_CSS } from "./_clip.mjs";

const CROP = { x: 0, y: 40, w: 1280, h: 720 };
const M = { x: 130, y: 222, w: 1150 };
const MEDIA = 0.6; // the clip from 0.6 s, so the first tap lands just after "Tap"
// the taps, in capture pixels and clip seconds (shoot log, checked frame by frame)
const TAPS = [
  { x: 640, y: 488, t: 1.3, chip: "LOW", dx: 34, dy: 12 },
  { x: 632, y: 240, t: 4.05, chip: "HIGH", dx: 34, dy: -6 },
  { x: 848, y: 304, t: 6.75, chip: "", dx: 0, dy: 0 },
];

export default {
  id: "07",
  css: `${CLIP_CSS}
#s07 .cap { left: 1352px; top: 300px; bottom: auto; width: 440px; }
.over .chip { position: absolute; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--link); background: var(--surface); padding: 7px 10px 6px; border-radius: 3px; box-shadow: 0 6px 18px -8px rgba(0, 0, 0, 0.45); }
`,
  html(ctx) {
    const c = clip(ctx, { id: "s07", file: "tap.mp4", CROP, M, mediaStart: MEDIA });
    return `${ctx.fig(4, "A TAP · LIVE, 10 DEC 2026")}
<div class="cam" id="s07-cam">
  ${c.frame}
  ${ctx.cap("s07c", { big: "11", unit: "NOTES", title: "A tap, a note", line: "Higher in the tree, higher in the scale." })}
</div>`;
  },
  extra(ctx) {
    const c = clip(ctx, { id: "s07", file: "tap.mp4", CROP, M, mediaStart: MEDIA });
    const marks = TAPS.map((p, i) => {
      const x = c.X(p.x), y = c.Y(p.y);
      return `<g class="halo"><circle pathLength="100" id="s07-h${i}" cx="${x}" cy="${y}" r="24"/></g><circle pathLength="100" id="s07-m${i}" cx="${x}" cy="${y}" r="24"/><path pathLength="100" id="s07-x${i}" d="M${x - 8} ${y}L${x + 8} ${y}M${x} ${y - 8}L${x} ${y + 8}"/>`;
    }).join("");
    const chips = TAPS.filter((p) => p.chip).map((p, i) => `<div class="chip" id="s07-c${i}" style="left:${c.X(p.x) + p.dx}px;top:${c.Y(p.y) + p.dy}px">${p.chip}</div>`).join("");
    return `${c.video}
${c.over(`<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${marks}</svg>${chips}`)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const byId = (i) => document.getElementById(i);
    const cams = [$("#s07-cam"), byId("s07-vcam"), byId("s07-ocam")].filter(Boolean);
    tl.fromTo(cams, { scale: 1.035, y: 14 }, { scale: 1, y: 0, duration: 1.1, ease: "expo.out" }, S);
    tl.fromTo(cams, { scale: 1 }, { scale: 1.012, duration: T - 1.1, ease: "none", immediateRender: false }, S + 1.1);
    tl.fromTo($("#s07-frame"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S);
    tl.fromTo(byId("s07-win"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, S + 0.02);
    k.capBlock("s07c", S + 0.25);
    const MEDIA = 0.6;
    const taps = [1.3, 4.05, 6.75];
    taps.forEach((tc, i) => {
      const t = S + tc - MEDIA;
      k.draw([byId("s07-h" + i), byId("s07-m" + i)], t - 0.02, 0.32, 0, "power2.out");
      k.draw([byId("s07-x" + i)], t + 0.12, 0.25, 0, "power2.out");
      const chip = byId("s07-c" + i);
      if (chip) tl.fromTo(chip, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.35, ease: "power2.out" }, t + 0.3);
    });
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [1.3, 4.05, 6.75].map((tc) => ({ name: "tick", at: S + tc - 0.6, vol: 0.14 }));
  },
};
