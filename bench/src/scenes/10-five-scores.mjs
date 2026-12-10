// 10 · Five scores. The live score breakdown of gpt-oss-20b (captured 10 Dec 2026). On
// "Nine metrics" nine ticks mark the metric rows from outside the mount; then each category
// is underlined, its score ringed, on its own word: responsiveness, capacity, long documents,
// long context, quality. The caption block counts the metrics and names the rule.

import { mount } from "./_mount.mjs";

const CROP = { x: 140, y: 330, w: 590, h: 550 };
const M = { x: 1010, y: 218, w: 708 };

const METRICS = [380, 410, 488, 527, 616, 646, 724, 764, 853];
const CATS = [
  { y: 352, x2: 285, sx: 685, rx: 20 },
  { y: 460, x2: 232, sx: 680, rx: 24 },
  { y: 588, x2: 289, sx: 685, rx: 20 },
  { y: 697, x2: 262, sx: 685, rx: 20 },
  { y: 825, x2: 219, sx: 685, rx: 20 },
];

export default {
  id: "10",
  css: `
#s10 .rig { position: absolute; inset: 0; transform-origin: 1360px 540px; }
`,
  html(ctx) {
    const m = mount(ctx, "model-gptoss20b@2x.png", CROP, M, { id: "s10-m" });
    const { X, Y } = m;
    const ticks = METRICS.map((y, i) => `<path pathLength="100" class="tk" id="s10-k${i}" d="M968 ${Y(y)}L990 ${Y(y)}"/>`).join("");
    const cats = CATS.map((c, i) => `<path pathLength="100" id="s10-u${i}" d="M${X(167)} ${Y(c.y) + 15}L${X(c.x2)} ${Y(c.y) + 15}"/><ellipse pathLength="100" id="s10-o${i}" cx="${X(c.sx)}" cy="${Y(c.y)}" rx="${c.rx}" ry="19"/>`).join("");
    return `${ctx.fig(8, "SCORE BREAKDOWN · gpt-oss-20b · LIVE, 10 DEC 2026")}
<div class="rig" id="s10-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${ticks}${cats}</svg>
</div>
${ctx.cap("s10c", { big: "9", unit: "METRICS", title: "Five scores", line: "Each category is the mean of its metrics." })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s10-m"), { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s10-rig"), { scale: 1 }, { scale: 1.012, duration: T, ease: "none" }, S);
    // the caption block: nine on "Nine", five scores on "five"
    const tNine = k.word(seg, "nine"), tFive = k.word(seg, "five");
    tl.fromTo("#s10c-big", { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, tNine - 0.15);
    tl.fromTo("#s10c-unit", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, tNine + 0.1);
    tl.fromTo("#s10c-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "expo.inOut" }, tNine);
    tl.fromTo("#s10c-title", { opacity: 0, y: 24, clipPath: "inset(0 0 100% 0)" }, { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.55, ease: "power3.out" }, tFive - 0.15);
    tl.fromTo("#s10c-line", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, tFive + 0.3);
    // nine ticks, one per metric
    k.draw(Array.from(el.querySelectorAll(".tk")), tNine, 0.25, 0.6, "power2.out");
    // each category on its word
    const words = [["responsiveness", 0], ["capacity", 0], ["documents", 0], ["context", 0], ["quality", 0]];
    words.forEach(([w, n], i) => {
      const t = k.word(seg, w, n) - (i === 2 || i === 3 ? 0.55 : 0.2);
      k.draw([$(`#s10-u${i}`)], t, 0.45, 0, "power2.inOut");
      k.draw([$(`#s10-o${i}`)], t + 0.15, 0.5, 0, "power2.inOut");
    });
  },
};
