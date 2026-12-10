// 14 · Thirty-five of fifty. The live coding page (dark theme, captured 10 Dec 2026), cropped
// to the rank, the model and its resolved count (the 95% range column is left out). The best
// row is boxed on "best"; "35 of 50" is ringed on "thirty-five" as the caption block names
// it; its last line, that coding counts apart from the overall score, lands on "now".

import { mount } from "./_mount.mjs";

const CROP = { x: 140, y: 340, w: 420, h: 388 };
const M = { x: 1040, y: 244, w: 651 };

export default {
  id: "14",
  css: `
#s14 .rig { position: absolute; inset: 0; transform-origin: 1360px 540px; }
`,
  html(ctx) {
    const m = mount(ctx, "coding-dark@2x.png", CROP, M, { id: "s14-m" });
    const { X, Y } = m;
    return `${ctx.fig(11, "CODING · SWE-BENCH VERIFIED MINI · LIVE, 10 DEC 2026")}
<div class="rig" id="s14-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s14-row" x="${X(152)}" y="${Y(384)}" width="${X(554) - X(152)}" height="${Y(477) - Y(384)}" rx="14"/>
  <ellipse pathLength="100" id="s14-35" cx="${X(459)}" cy="${Y(431)}" rx="66" ry="30"/>
</svg>
</div>
${ctx.cap("s14c", { big: "35", unit: "OF 50 FIXED", title: "Qwen4-35B-A3B", line: "The best so far, 10 Dec 2026. Coding counts apart from the overall score, for now." })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s14-m"), { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s14-rig"), { scale: 1 }, { scale: 1.014, duration: T, ease: "none" }, S);
    const tBest = k.word(seg, "best"), t35 = k.word(seg, "thirty-five"), tNow = k.word(seg, "now");
    k.draw([$("#s14-row")], tBest - 0.1, 0.7, 0, "power2.inOut");
    k.draw([$("#s14-35")], t35 - 0.15, 0.55, 0, "power2.inOut");
    tl.fromTo("#s14c-big", { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, t35 - 0.3);
    tl.fromTo("#s14c-unit", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, t35);
    tl.fromTo("#s14c-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "expo.inOut" }, t35 - 0.15);
    tl.fromTo("#s14c-title", { opacity: 0, y: 24, clipPath: "inset(0 0 100% 0)" }, { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.55, ease: "power3.out" }, t35 + 0.1);
    tl.fromTo("#s14c-line", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, tNow - 0.2);
  },
};
