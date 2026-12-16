// 18 Remember you, tell nobody new. The house steps back with its drawers shut, and the question
// of frame 01 stands beside it again, at the same size and in the same two lines. Its second
// line is answered as the voice says it: not "no one", but "nobody new".
// The two slips of frame 17 are all that goes out. Then where to read more, and stillness.

import { css, house, homeLabel, mini, drawerFront } from "./_parts.mjs";
import { drawer, CAB, DESK } from "../../assets/plates/src/house-geo.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

const D = [0, 40].map((i) => drawer(i));
export default {
  id: "18",
  css: `
${css("#s18")}
#s18 .K-light .solid { fill: var(--surface); stroke: none; }
#s18 .back { position: absolute; inset: 0; transform-origin: 0 0; }
#s18 .wash { fill: var(--link); }
#s18 .ask { position: absolute; left: 934px; font: var(--display-w) 118px/1 var(--display); letter-spacing: -0.01em; color: var(--ink); white-space: nowrap; }
#s18 .ask.hot { color: var(--link); }
#s18 .so { position: absolute; left: 940px; font: italic var(--serif-w) 40px/1.2 var(--serif); color: var(--ink); white-space: nowrap; }
${closeCss("#s18")}`,
  html(ctx) {
    return `<div class="back" id="s18-back">
${house(ctx, "s18", { on: ["cab", "row0", "row1", "row2", "row3", "row4", "desk", "win"], hide: ["hands3"] })}
<svg class="ov" viewBox="0 0 1920 1080"><rect class="wash" id="s18-wash" x="${CAB.x - 5}" y="${CAB.y - 4}" width="${CAB.w * CAB.cols + 10}" height="${CAB.h * CAB.rows + 8}"/>
${drawerFront({ id: "s18-d0", x: D[0][0], y: D[0][1], w: D[0][2], h: D[0][3] })}${drawerFront({ id: "s18-d40", me: false, x: D[1][0], y: D[1][1], w: D[1][2], h: D[1][3] })}
${mini({ id: "s18-b", x: DESK.x + 78, y: DESK.y - 14, w: 34, h: 24 })}${mini({ id: "s18-a", me: true, x: DESK.x + 74, y: DESK.y - 18, w: 44, h: 30 })}</svg></div>
${homeLabel("s18")}
<div class="ask" id="s18-q1" style="top:214px">Remember you.</div>
<div class="ask" id="s18-q0" style="top:336px" data-layout-allow-overlap>Tell no one?</div>
<div class="ask hot" id="s18-q2" style="top:336px" data-layout-allow-overlap>Tell nobody new.</div>
<div class="so" id="s18-s1" style="top:482px">Keep your own words at home.</div>
<div class="so" id="s18-s2" style="top:534px">Let the night sort them.</div>
<div class="so" id="s18-s3" style="top:586px">Hand over only a few lines.</div>
${closeHtml("s18")}`;
  },
  motion(tl, S, T, k, seg) {
    const { $ } = k, w = (x, n) => k.word(seg, x, n), h = $("#s18-house"), g = (c) => $(".K-" + c, h);
    // the house steps back to make room for the answer
    tl.fromTo($("#s18-back"), { x: 0, y: 0, scale: 1 }, { x: 158, y: 52, scale: 0.7, duration: 1.9, ease: "power3.inOut" }, S + 0.1);
    tl.fromTo($("#s18-home"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none" }, S + 0.1);
    // the question of the first frame stands there again, and then it is answered
    const q0 = $("#s18-q0"), a = w("tell") - 0.1;
    k.rise($("#s18-q1"), S + 0.6, { y: 26, dur: 0.6 });
    k.rise(q0, S + 0.8, { y: 26, dur: 0.6 });
    tl.fromTo(q0, { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, a - 0.1);
    k.rise($("#s18-q2"), a + 0.1, { y: 26, dur: 0.6 });
    // at home: the drawers
    const o = w("own") - 0.1;
    tl.fromTo($("#s18-wash"), { opacity: 0 }, { opacity: 0.09, duration: 0.6, ease: "none" }, o);
    k.rise($("#s18-s1"), o, { y: 12, dur: 0.5 });
    // the night
    const n = w("night") - 0.15;
    k.fade(g("night"), n, 0.6);
    k.fade(g("light"), n + 0.1, 0.5);
    k.rise($("#s18-s2"), n, { y: 12, dur: 0.5 });
    // and the two slips through the window, down to their line
    const go = (id, at, to) => {
      const e = $(id);
      k.fade(e, at - 0.35, 0.15);
      tl.fromTo(e, { x: 842, y: 752 }, { x: 884, y: 722, duration: 0.25, ease: "power1.in" }, at);
      tl.fromTo(e, { x: 884, y: 722 }, { x: 946, y: 716, duration: 0.22, ease: "none", immediateRender: false }, at + 0.25);
      tl.fromTo(e, { x: 946, y: 716 }, { x: to[0], y: to[1], duration: 0.5, ease: "power2.out", immediateRender: false }, at + 0.47);
    };
    go("#s18-a", w("hand") - 0.1, [1018, 800]);
    go("#s18-b", w("only") - 0.05, [1062, 804]);
    k.rise($("#s18-s3"), w("few") - 0.15, { y: 12, dur: 0.5 });
    // where to read more
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s18-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s18-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s18-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    const S = ctx.seg.start, t = (x, o = 0) => ctx.word(x) + o;
    return [{ name: "whoosh", at: S + 0.4, vol: 0.14 }, { name: "lock", at: t("home"), vol: 0.24 }, { name: "page", at: t("hand"), vol: 0.2 }, { name: "page", at: t("only"), vol: 0.18 }, { name: "seal", at: t("needs", 0.1), vol: 0.24 }];
  },
};
