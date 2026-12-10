// 06 · History. The real History table of My App in the local run, after deploy #7: seven
// deploys kept on this computer, each with its result, start, duration, image and source
// commit (public/app.js:484-505, README:3). The history is made up for the film: the app,
// its commits and its deploys ran against the stand-in docker and registry, and deploy #3
// was made to fail its check by having the stand-in registry serve another image (see
// FACTS.md). Callouts: the SOURCE column on "commit", the IMAGE column on "image", the failed
// row on "caught".

import { mount } from "./_mount.mjs";

const CROP = { x: 412, y: 1104, w: 1040, h: 356 };
const M = { x: 640, y: 226, w: 1160 };

export default {
  id: "06",
  css: `
#s06 .cap { width: 480px; }
#s06 .callout-label.l { right: 1316px; text-align: right; }
#s06 .callout-label.c { width: 220px; text-align: center; }
`,
  html(ctx) {
    const m = mount(ctx, "local-app7-tall@2x.png", CROP, M, { id: "s06-m" });
    const { X, Y } = m;
    const bottom = M.y + m.h;
    // capture pixels (1x)
    const img = [X(1088), Y(1158), X(1206), Y(1456)];
    const src = [X(1304), Y(1158), X(1386), Y(1456)];
    const bad = { cx: X(516), cy: Y(1361), rx: Math.round(103 * m.s), ry: Math.round(18 * m.s) };
    const yl = bottom + 44;
    const ci = Math.round((img[0] + img[2]) / 2);
    const cs = Math.round((src[0] + src[2]) / 2);
    return `${ctx.fig(3, "HISTORY · LOCAL RUN, MADE-UP HISTORY")}
${ctx.cap("s06", { big: "7", unit: "deploys kept", title: "History", line: "on your computer, every one" })}
<div class="rig" id="s06-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s06-c1" x="${src[0]}" y="${src[1]}" width="${src[2] - src[0]}" height="${src[3] - src[1]}" rx="10"/>
  <path pathLength="100" id="s06-l1" d="M${cs} ${src[3] + 4}L${cs} ${yl - 8}"/>
  <rect pathLength="100" id="s06-c2" x="${img[0]}" y="${img[1]}" width="${img[2] - img[0]}" height="${img[3] - img[1]}" rx="10"/>
  <path pathLength="100" id="s06-l2" d="M${ci} ${img[3] + 4}L${ci} ${yl - 8}"/>
  <ellipse pathLength="100" id="s06-c3" cx="${bad.cx}" cy="${bad.cy}" rx="${bad.rx}" ry="${bad.ry}"/>
  <path pathLength="100" id="s06-l3" d="M${bad.cx - bad.rx - 4} ${bad.cy}L616 ${bad.cy}"/>
</svg>
<div class="callout-label c" id="s06-t1" style="left:${cs - 110}px;top:${yl}px">its commit</div>
<div class="callout-label c" id="s06-t2" style="left:${ci - 110}px;top:${yl}px">its image</div>
<div class="callout-label l" id="s06-t3" style="top:${bad.cy - 20}px">the one the check caught</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    tl.fromTo($("#s06-rig"), { scale: 1, transformOrigin: "70% 40%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    k.capBlock("s06", S + 0.15);
    const beats = [["commit", 1], ["image", 2], ["caught", 3]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.15;
      k.draw([$(`#s06-c${i}`)], t, 0.55, 0, "power2.inOut");
      k.draw([$(`#s06-l${i}`)], t + 0.3, 0.3, 0, "power2.out");
      k.rise($(`#s06-t${i}`), t + 0.45, { y: 10, dur: 0.5 });
    }
  },
};
