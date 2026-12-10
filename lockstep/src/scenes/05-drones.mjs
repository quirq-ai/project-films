// 05 · Drones. A real stretch of round 1 on the live game (recorded 10 Dec 2026, ticks 1999
// to 2415, the overview camera turning): two drones walk cores into Bot Tide's pocket and one
// drops in (the blue burst, view.gd:340-348). The drones steer for the pocket of whoever has
// the most lives (brain.gd:80-113). Numbered rings follow the drones on "drones" and the pocket
// on "pocket" (their paths measured from the clip's frames); the margin keeps the list. On
// "W" the game's own help line comes up in a loupe (hud.gd:56) and is underlined on "roll"
// and "dashes". The clip is 7 s; its last frame holds under it for the rest of the scene.

import { clip, mount, badge, CALLOUT_CSS } from "./_mount.mjs";

const CROP = { x: 100, y: 80, w: 1400, h: 880 };
const M = { x: 120, y: 226, w: 1010 };
// clip seconds and clip pixels, read off the frames
const DRONES = [[0.6, 1230, 550], [1.0, 1265, 545], [1.4, 1278, 520], [1.8, 1283, 478], [2.2, 1272, 445]];
const POCKET = [[2.2, 1295, 415], [2.6, 1290, 405], [3.0, 1285, 400], [3.6, 1272, 392], [4.0, 1262, 372], [4.4, 1250, 362], [4.8, 1240, 352]];
// the help line, in a-o1's 1x pixels
const HCROP = { x: 0, y: 966, w: 212, h: 16 };
const HM = { x: 1200, y: 640, w: 560 };

export default {
  id: "05",
  css: CALLOUT_CSS("s05") + `
#s05 .ul { background: #a9c2ff; }
`,
  html(ctx) {
    const m = clip(ctx, "clip-over.mp4", CROP, M, { id: "s05-m", start: ctx.seg.start, dur: 7.0, still: "over-end.png" });
    const h = mount(ctx, "a-o1@2x.png", HCROP, HM, { id: "s05-h", cls: "loupe" });
    const u = (x0, x1) => `left:${h.X(x0)}px;top:${h.Y(979.6)}px;width:${h.X(x1) - h.X(x0)}px`;
    const items = ["drones, pushing cores", "into Bot Tide's pocket"];
    return `${ctx.fig(2, "THE DRONES · LIVE, 10 DEC 2026")}
${m.frame}
${items.map((t, i) => `<div class="li" id="s05-i${i + 1}" style="left:1200px;top:${300 + i * 68}px"><b>${i + 1}</b><span>${ctx.esc(t)}</span></div>`).join("\n")}
<div class="mcap" id="s05-hc" style="left:1200px;top:600px">THE GAME'S OWN HELP LINE</div>
${h.html}
<div class="ul" id="s05-u1" style="${u(9, 70)}"></div>
<div class="ul" id="s05-u2" style="${u(80, 122)}"></div>`;
  },
  extra(ctx) {
    const m = clip(ctx, "clip-over.mp4", CROP, M, { id: "s05-m", start: ctx.seg.start, dur: 7.0 });
    const P = ([t, x, y]) => [t, m.X(x), m.Y(y)];
    const d = DRONES.map(P), p = POCKET.map(P);
    const rel = (a) => JSON.stringify(a.map(([t, x, y]) => [t, x - a[0][1], y - a[0][2]]));
    const inner = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g id="s05-g1" data-k='${rel(d)}'><circle pathLength="100" class="cl" id="s05-c1" cx="${d[0][1]}" cy="${d[0][2]}" r="58"/>${badge("s05-b1", 1, d[0][1] + 44, d[0][2] - 44)}</g>
  <g id="s05-g2" data-k='${rel(p)}'><circle pathLength="100" class="cl" id="s05-c2" cx="${p[0][1]}" cy="${p[0][2]}" r="54"/>${badge("s05-b2", 2, p[0][1] + 42, p[0][2] - 42)}</g>
</svg>`;
    return `${m.video}\n<div class="clip" id="s05-ov" data-start="${ctx.seg.start.toFixed(3)}" data-duration="${ctx.seg.dur.toFixed(3)}" data-track-index="4" style="position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none">${inner}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo([$("s05-m"), $("s05-m-vw")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    // the game's tick readout: 1999 at the clip's first frame, 2415 at its last
    k.counter(S + 0.02, "TICK", 2029, 0.48);
    for (let i = 1; i <= 13; i++) k.counter(S + i * 0.5, "TICK", Math.min(2415, 1999 + 30 * (i + 1)), 0.5);
    // a ring that follows a measured path (clip seconds from S, screen offsets)
    const follow = (g, t0, t1) => {
      const K = JSON.parse(g.dataset.k);
      for (let i = 1; i < K.length; i++) {
        const [ta, xa, ya] = K[i - 1], [tb, xb, yb] = K[i];
        tl.fromTo(g, { x: xa, y: ya }, { x: xb, y: yb, duration: tb - ta, ease: "none", immediateRender: i === 1 }, S + ta);
      }
      tl.fromTo(g, { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, t1);
    };
    const d = k.word(seg, "drones") - 0.12, p = k.word(seg, "leader's") - 0.05;
    follow($("s05-g1"), d, p - 0.1);
    follow($("s05-g2"), p, S + 4.5);
    k.draw([$("s05-c1")], d, 0.5, 0, "power2.out");
    tl.fromTo($("s05-b1"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, d + 0.25);
    k.rise($("s05-i1"), d + 0.15, { y: 10, dur: 0.45 });
    k.draw([$("s05-c2")], p, 0.5, 0, "power2.out");
    tl.fromTo($("s05-b2"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, p + 0.25);
    k.rise($("s05-i2"), k.word(seg, "pocket") - 0.1, { y: 10, dur: 0.45 });
    // the help line
    const w = k.word(seg, "W") - 0.15;
    k.rise($("s05-hc"), w, { y: 8, dur: 0.45 });
    tl.fromTo($("s05-h"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, w + 0.05);
    k.strike($("s05-u1"), k.word(seg, "roll") - 0.1, 0.45, 0);
    k.strike($("s05-u2"), k.word(seg, "dashes") - 0.1, 0.4, 0);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.start + 2.45, vol: 0.2 }];
  },
};
