// 06 · Every step charted. The live model page of gpt-oss-20b (captured 10 Dec 2026), its
// "How it behaves with more users" charts in one mount: the speed each person sees first,
// an arrow sweeping the crowd from 1 to 2,048 on "grows", its fall circled on "slows"; then on
// "while" the mount pans to the total output of the server, circled on "climbs".

import { mount } from "./_mount.mjs";

const CROP = { x: 130, y: 1890, w: 600, h: 455 };
const M = { x: 400, y: 236, w: 830 };
const PAN = 580; // capture pixels from the left chart to the right one

export default {
  id: "06",
  css: `
#s06 .rig { position: absolute; inset: 0; transform-origin: 835px 540px; }
#s06 .callout-label { left: 1300px; }
`,
  html(ctx) {
    const m = mount(ctx, "model-gptoss20b@2x.png", CROP, M, { id: "s06-m" });
    const { X, Y, s } = m;
    // the crowd axis (1 to 2,048) and the speed curve's far end (about 9 tok/s at 2,048)
    const ax = [X(217), X(676), Y(2297)];
    const beg = { cx: X(217), cy: Y(2087), r: Math.round(13 * s) };
    const end = { cx: X(676), cy: Y(2264), r: Math.round(15 * s) };
    // after the pan: the server's total output, 13,249 tok/s at 2,048
    const PX = (x) => Math.round(M.x + (x - CROP.x - PAN) * s);
    const tot = { cx: PX(1222), cy: Y(2083), rx: Math.round(62 * s), ry: Math.round(20 * s) };
    return `${ctx.fig(5, "EVERY STEP, CHARTED · gpt-oss-20b · LIVE, 10 DEC 2026")}
<div class="rig" id="s06-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s06-ax" d="M${ax[0]} ${ax[2]}L${ax[1]} ${ax[2]}M${ax[1] - 12} ${ax[2] - 8}L${ax[1]} ${ax[2]}L${ax[1] - 12} ${ax[2] + 8}"/>
  <circle pathLength="100" id="s06-c0" cx="${beg.cx}" cy="${beg.cy}" r="${beg.r}"/>
  <circle pathLength="100" id="s06-c1" cx="${end.cx}" cy="${end.cy}" r="${end.r}"/>
  <path pathLength="100" id="s06-l1" d="M${end.cx + end.r + 4} ${end.cy}L1288 ${end.cy}"/>
  <ellipse pathLength="100" id="s06-c2" cx="${tot.cx}" cy="${tot.cy}" rx="${tot.rx}" ry="${tot.ry}"/>
  <path pathLength="100" id="s06-l2" d="M${tot.cx + tot.rx + 4} ${tot.cy}L1288 ${tot.cy}"/>
</svg>
<div class="callout-label" id="s06-t1" style="top:${end.cy - 36}px">255 tok/s alone,<br>about 9 each at 2,048</div>
<div class="callout-label" id="s06-t2" style="top:${tot.cy - 36}px">the whole server:<br>13,249 tok/s at 2,048</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const s = 830 / 600, PAN = 580;
    tl.fromTo($("#s06-m"), { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s06-rig"), { scale: 1 }, { scale: 1.014, duration: T, ease: "none" }, S);
    const tGrows = k.word(seg, "grows"), tSlows = k.word(seg, "slows"), tWhile = k.word(seg, "while"), tClimbs = k.word(seg, "climbs");
    // the crowd grows along the axis
    k.draw([$("#s06-ax")], tGrows - 0.3, 1.0, 0, "power1.inOut");
    // each person's answer slows: alone at 255, about 9 each at 2,048
    k.draw([$("#s06-c0")], k.word(seg, "answer") - 0.2, 0.45, 0, "power2.inOut");
    k.draw([$("#s06-c1")], tSlows - 0.2, 0.5, 0, "power2.inOut");
    k.draw([$("#s06-l1")], tSlows + 0.2, 0.3, 0, "power2.out");
    k.rise($("#s06-t1"), tSlows + 0.3, { y: 10, dur: 0.5 });
    // pan to the server's total output
    tl.fromTo($("#s06-m-cam"), { x: 0 }, { x: -PAN * s, duration: 0.95, ease: "power3.inOut" }, tWhile - 0.1);
    tl.fromTo([$("#s06-ax"), $("#s06-c0"), $("#s06-c1"), $("#s06-l1"), $("#s06-t1")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, tWhile - 0.15);
    k.draw([$("#s06-c2")], tClimbs - 0.25, 0.5, 0, "power2.inOut");
    k.draw([$("#s06-l2")], tClimbs + 0.15, 0.3, 0, "power2.out");
    k.rise($("#s06-t2"), tClimbs + 0.25, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("while") - 0.05, vol: 0.16 }];
  },
};
