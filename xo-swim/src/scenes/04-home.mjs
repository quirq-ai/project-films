// 04 · Home. The middle of the Home screen from the LOCAL RUN (FACTS.md), dark by default.
// On "next" a ring finds "Your next move", the first of the ranked asks ("best trade first",
// js/content.js:49); on "costs" its effort label, "Glance ~5 s", which the code calls "5 s
// of you" (js/content.js:12); on "two" a frame closes round the "Then" rows, at most two
// (js/app.js:287), with "+1 more" under them.

import { mount, withHalo, HALO_CSS } from "./_kit.mjs";

const CROP = { x: 600, y: 160, w: 660, h: 560 };
const M = { x: 590, y: 226, w: 760 };

export default {
  id: "04",
  css: HALO_CSS("s04") + `
#s04 .callout-label.l { right: 1370px; text-align: right; }
#s04 .callout-label.r { left: 1404px; }
`,
  html(ctx) {
    const m = mount(ctx, "home-dark@2x.png", CROP, M, { id: "s04-m" });
    const { X, Y, s } = m;
    const nx = { cx: X(688), cy: Y(189), rx: Math.round(64 * s) + 10, ry: Math.round(10 * s) + 10 };
    const gl = { cx: X(700), cy: Y(243), rx: Math.round(50 * s) + 10, ry: Math.round(10 * s) + 10 };
    const th = [X(622), Y(500), X(1241), Y(591)];
    const thy = Math.round((th[1] + th[3]) / 2);
    return `${ctx.fig(3, "HOME · LOCAL RUN, MADE-UP DATA")}
<div class="rig" id="s04-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${withHalo(`<ellipse pathLength="100" id="s04-c1" cx="${nx.cx}" cy="${nx.cy}" rx="${nx.rx}" ry="${nx.ry}"/>`)}
  ${withHalo(`<path pathLength="100" id="s04-l1" d="M${nx.cx - nx.rx - 4} ${nx.cy}L562 ${nx.cy}"/>`)}
  ${withHalo(`<ellipse pathLength="100" id="s04-c2" cx="${gl.cx}" cy="${gl.cy}" rx="${gl.rx}" ry="${gl.ry}"/>`)}
  ${withHalo(`<path pathLength="100" id="s04-l2" d="M${gl.cx - gl.rx - 4} ${gl.cy}L562 ${gl.cy}"/>`)}
  ${withHalo(`<rect pathLength="100" id="s04-c3" x="${th[0]}" y="${th[1]}" width="${th[2] - th[0]}" height="${th[3] - th[1]}" rx="12"/>`)}
  ${withHalo(`<path pathLength="100" id="s04-l3" d="M${th[2] + 4} ${thy}L1392 ${thy}"/>`)}
</svg>
<div class="callout-label l" id="s04-t1" style="top:${nx.cy - 20}px">the best trade first</div>
<div class="callout-label l" id="s04-t2" style="top:${gl.cy - 20}px">about 5 seconds of you</div>
<div class="callout-label r" id="s04-t3" style="top:${thy - 20}px">then up to two more</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.03);
    tl.fromTo($("#s04-rig"), { scale: 1, transformOrigin: "50% 45%" }, { scale: 1.02, duration: T, ease: "none" }, S);
    const beats = [["next", 1], ["costs", 2], ["two", 3]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.15;
      const ring = [$(`#s04-c${i}h`), $(`#s04-c${i}`)];
      k.draw(ring, t, 0.55, 0, "power2.inOut");
      k.draw([$(`#s04-l${i}h`), $(`#s04-l${i}`)], t + 0.3, 0.3, 0, "power2.out");
      k.rise($(`#s04-t${i}`), t + 0.42, { y: 10, dur: 0.45 });
    }
  },
};
