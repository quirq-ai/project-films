// 18 · The question of frame 01 in the same place, on the same wall, and now both meters run. The
// question steps back to one line and its answer stands under it: a unit of work, with its three
// parts. The last row is the series' own (_close.mjs).

import { wall, wallCss, wallRuns, under, underCss, WG } from "./_wall.mjs";
import { closeCss, closeHtml } from "./_close.mjs";
import { withKit } from "./_motion.mjs";

const Y = [412, 478, 544];

export default {
  id: "18",
  css: `${wallCss("#s18")}${underCss("#s18")}${closeCss("#s18")}
#s18 .q { position: absolute; left: 600px; width: 720px; top: 232px; text-align: center; font: var(--display-w) 118px/1.02 var(--display); color: var(--ink); transform-origin: 50% 0; }
#s18 .q span { display: block; white-space: nowrap; }
#s18 .q1 { position: absolute; left: 600px; width: 720px; top: 216px; text-align: center; font: var(--display-w) 49px/1 var(--display); color: var(--ink2); white-space: nowrap; }
#s18 .ans { position: absolute; left: 600px; width: 720px; top: 280px; text-align: center; font: var(--display-w) 118px/1 var(--display); color: var(--link); white-space: nowrap; }
#s18 .pt { position: absolute; left: 722px; display: flex; align-items: center; gap: 22px; font: italic var(--serif-w) 45px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s18 .pt svg { width: 44px; height: 44px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3.4; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s18 .pt svg path, #s18 .pt svg rect { stroke-dasharray: 100 110; }
#s18 .pt .tk { stroke-width: 5.4; }`,
  html(ctx) {
    const part = (t, i) => `<div class="pt" id="s18-p${i}" style="top:${Y[i]}px"><svg viewBox="0 0 44 44"><rect pathLength="100" x="2" y="2" width="40" height="40" rx="6"/><path class="tk" id="s18-t${i}" pathLength="100" d="M11,23L19,32L35,11"/></svg>${t}</div>`;
    return `${wall(ctx, "s18")}
${under("s18", ["what AI uses", "counted, word by word"], ["what it finishes", "counted, job by job"])}
<div class="q" id="s18-q" data-layout-allow-overlap><span id="s18-q1" data-layout-allow-overlap>What counts</span><span id="s18-q2" data-layout-allow-overlap>the work</span><span id="s18-q3" data-layout-allow-overlap>AI finishes?</span></div>
<div class="q1" id="s18-s" data-layout-allow-overlap>What counts the work AI finishes?</div>
<div class="ans" id="s18-a" data-layout-allow-overlap>A unit of work</div>
${["one owner", "one meaning of done", "a check that it's done"].map(part).join("")}
${closeHtml("s18")}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    H.runs(tl, S, T, k, "s18");
    k.fade($("#s18-wv"), S + 0.5, 0.34);
    // both places are filled, and the second meter keeps its three
    tl.set([$(".K-ring"), $(".K-bracket"), $(".K-stubs")], { opacity: 0 }, S);
    tl.set($("#s18-n"), { textContent: "3" }, S);
    // the question, in the place it had in frame 01
    k.rise($("#s18-q1"), w("What") - 0.1, { y: 26, dur: 0.5 });
    k.rise($("#s18-q2"), w("work") - 0.12, { y: 26, dur: 0.5 });
    k.rise($("#s18-q3"), w("AI") - 0.05, { y: 26, dur: 0.5 });
    // it steps back, and the answer stands under it
    const a = w("unit") - 0.35;
    tl.fromTo($("#s18-q"), { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.6, duration: 0.35, ease: "power2.in" }, a - 0.15);
    k.fade($("#s18-s"), a + 0.15, 0.35);
    k.rise($("#s18-a"), a + 0.15, { y: 28, dur: 0.55 });
    [["one", 0], ["one", 1], ["check", 0]].forEach(([x, n], i) => {
      k.rise($("#s18-p" + i), w(x, n) - 0.15, { y: 14, dur: 0.45 });
      k.draw([$("#s18-t" + i)], [w("owner"), w("done"), w("done", 1)][i] + 0.05, 0.3, 0);
    });
    // the two places keep their names until the links take the room below
    const end = seg.voStart + seg.vo.duration, names = [$("#s18-u1"), $("#s18-u2")];
    k.rise(names, S + 0.75, { y: 12, dur: 0.45 });
    tl.fromTo(names, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, end - 0.15);
    k.rise($("#s18-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s18-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s18-credit"), end + 0.8, { y: 12, dur: 0.8 });
  }, { runs: wallRuns }, WG),
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("unit"), vol: 0.22 },
      { name: "tick", at: ctx.word("owner") + 0.1, vol: 0.18 }, { name: "tick", at: ctx.word("done") + 0.1, vol: 0.18 }, { name: "tick", at: ctx.word("done", 1) + 0.1, vol: 0.2 },
    ];
  },
};
