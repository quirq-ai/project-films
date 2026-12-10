// 07 · Notes or fingers (paper). The live app (labels.mp4, 10 Dec 2026), zoomed in on the neck
// with the B4 held (pressed before the part shown, so it is not counted again): Notes is on,
// every stop labelled with its note; on "fingers" the toggle is clicked (an inset shows the
// app's own Notes and Fingers buttons) and every stop shows its finger instead. A key of the
// app's own finger labels (its table of fingers: open string, 1st finger, 1st finger low, 2nd
// finger high, 4th finger) sits under it. The held note's sound is the app's own (group
// "labels").

import { clip, overlay, CALLOUT_CSS } from "./_kit.mjs";
import { CLIP, cueAt } from "./_clips.mjs";

const C = CLIP.labels;
const NECK = { crop: { x: 0, y: 205, w: 1120, h: 260 }, m: { x: 110, y: 214, w: 1700 } };
const TOGGLE = { crop: { x: 1232, y: 656, w: 152, h: 52 }, m: { x: 1416, y: 662, w: 380 } };
const BADGE = { x: 368, y: 335.5 };
const BOARD = { x0: 262, x1: 1100, y0: 287, y1: 404 };
const NOTES = { x0: 1240, x1: 1302, y0: 664, y1: 700 };
const FINGERS = { x0: 1304, x1: 1375, y0: 664, y1: 700 };
const KEY = [
  ["0", "OPEN STRING"],
  ["1", "1ST FINGER"],
  ["L1", "1ST FINGER, LOW"],
  ["H2", "2ND FINGER, HIGH"],
  ["4", "4TH FINGER"],
];

const mounts = (ctx) => {
  const o = { start: ctx.seg.start + C.delay, dur: ctx.seg.dur - C.delay, mediaStart: C.ms };
  return { n: clip(ctx, C.file, NECK.crop, NECK.m, { id: "s07-n", ...o }), t: clip(ctx, C.file, TOGGLE.crop, TOGGLE.m, { id: "s07-t", ...o }) };
};

export default {
  id: "07",
  css: CALLOUT_CSS("s07") + `
#s07 .key { position: absolute; left: 110px; top: 664px; display: flex; gap: 56px; }
#s07 .key .it { display: flex; flex-direction: column; gap: 10px; }
#s07 .key b { font: 500 50px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s07 .key span { font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
#s07 .klab { left: 110px; top: 790px; }
`,
  html(ctx) {
    const { n, t } = mounts(ctx);
    const key = KEY.map(([a, b], i) => `<div class="it" id="s07-k${i}"><b>${a}</b><span>${b}</span></div>`).join("");
    return `${ctx.fig(ctx.seg.fig, "NOTES OR FINGERS · LIVE, 10 DEC 2026")}
${n.frame}
${t.frame}
<div class="key">${key}</div>
<div class="mcap klab" id="s07-klab">THE APP'S OWN FINGER LABELS</div>`;
  },
  extra(ctx) {
    const { n, t } = mounts(ctx);
    const r = (id, m, b, pad = 6, rx = 12) => `<rect pathLength="100" class="cl" id="${id}" x="${m.X(b.x0) - pad}" y="${m.Y(b.y0) - pad}" width="${m.X(b.x1) - m.X(b.x0) + 2 * pad}" height="${m.Y(b.y1) - m.Y(b.y0) + 2 * pad}" rx="${rx}"/>`;
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
${r("s07-rn", t, NOTES)}
${r("s07-rf", t, FINGERS)}
${r("s07-rb", n, BOARD, 4, 22)}
<circle pathLength="100" class="cl" id="s07-ring" cx="${n.X(BADGE.x)}" cy="${n.Y(BADGE.y)}" r="32"/>
</svg>`;
    return `${n.video}\n${t.video}\n${overlay("s07-ov", ctx.seg.start, ctx.seg.dur, inner)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    k.fade(el.querySelector(".fig"), S + 0.2, 0.5);
    tl.fromTo([$("s07-n"), $("s07-n-vw")], { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, S);
    tl.fromTo([$("s07-t"), $("s07-t-vw")], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.3);
    k.draw([$("s07-rn")], k.word(seg, "notes") - 0.1, 0.4, 0, "power2.out");
    const f = k.word(seg, "fingers");
    k.draw([$("s07-rf")], f - 0.1, 0.4, 0, "power2.out");
    tl.fromTo($("s07-rn"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, f);
    const items = [0, 1, 2, 3, 4].map((i) => $(`s07-k${i}`));
    k.rise(items, f + 0.2, { y: 14, dur: 0.5, stagger: 0.1 });
    k.fade($("s07-klab"), f + 0.5, 0.5);
    k.draw([$("s07-rb")], k.word(seg, "every") - 0.1, 0.7, 0, "power2.inOut");
    k.draw([$("s07-ring")], k.word(seg, "finger") - 0.1, 0.45, 0, "power2.out");
  },
  sfx(ctx) {
    return [{ name: "rosin-labels", at: cueAt(ctx.segs, "labels"), vol: 0.24, track: 15 }];
  },
};
