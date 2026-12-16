// 01 · What counts the work AI finishes? We start close on a meter that runs: every word read and
// every word written goes through it, and its register counts them. On "but" the camera draws back
// and the rest of the wall is there: a second place for a meter, and no meter. The question stands
// between the two.

import { wall, wallCss, wallRuns, under, underCss, WG } from "./_wall.mjs";
import { withKit } from "./_motion.mjs";

export default {
  id: "01",
  css: `${wallCss("#s01")}
#s01 .ws { position: absolute; top: 574px; width: 300px; text-align: center; font: italic var(--serif-w) 21px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s01 .ld { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink2); stroke-width: 1.5; stroke-linecap: round; }
#s01 .ld path { stroke-dasharray: 100 110; } #s01 .ld circle { fill: var(--ink2); stroke: none; }
#s01 .q { position: absolute; left: 600px; width: 720px; top: 232px; text-align: center; font: var(--display-w) 118px/1.02 var(--display); color: var(--ink); }
#s01 .q span { display: block; white-space: nowrap; }
#s01 .K-m2, #s01 .K-m2d, #s01-two { opacity: 0; }${underCss("#s01")}`,
  html(ctx) {
    return `${wall(ctx, "s01").replace("</svg></div></div>", `</svg><div class="ws" id="s01-r" style="left:-124px">every word it reads</div><div class="ws" id="s01-w" style="left:528px">every word it writes</div><div class="ws" id="s01-t" style="left:-190px;top:389px;text-align:right">words, or pieces of words</div><svg class="ld" viewBox="0 0 1920 1080"><path id="s01-ld" pathLength="100" d="M118,400.5H243"/><circle id="s01-ldp" cx="243" cy="400.5" r="2.6"/></svg></div></div>`)}
<div class="q" id="s01-q"><span id="s01-q1" data-layout-allow-overlap>What counts</span><span id="s01-q2" data-layout-allow-overlap>the work</span><span id="s01-q3" data-layout-allow-overlap>AI finishes?</span></div>
${under("s01", ["what AI uses", "counted, word by word"], ["what it finishes", "no meter"])}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-wall");
    const shapes = (key) => $$(".plate-wall .K-" + key + " path, .plate-wall .K-" + key + " circle, .plate-wall .K-" + key + " rect, .plate-wall .K-" + key + " line, .plate-wall .K-" + key + " ellipse");
    // close on the running meter, then back to the whole wall
    const z = 1.7, near = { x: 960 - z * G.M1.x, y: 440 - z * G.M1.y, scale: z }, z2 = 1.78, nearer = { x: 960 - z2 * G.M1.x, y: 440 - z2 * G.M1.y, scale: z2 };
    const back = w("But") - 0.35;
    tl.fromTo($("#s01-wl"), near, { ...nearer, duration: back - S, ease: "none" }, S);
    tl.fromTo($("#s01-wl"), nearer, { x: 0, y: 0, scale: 1, duration: 1.15, ease: "power3.inOut", immediateRender: false }, back);
    k.drawPlate(svg, S, 2.4, { mainSpread: 0.1, detSpread: 0.2 });
    k.fade($(".plate-wall .K-grain"), S + 0.1, 1.1);
    k.draw(shapes("joints"), S + 0.05, 0.5, 0.3);
    k.fade($(".plate-wall .K-m1"), S + 0.02, 0.6);
    k.fade($(".plate-wall .K-joints"), S + 0.02, 0.3);
    for (const [key, at, d, sp] of [["m1", 0.02, 0.8, 0.25], ["f1", 0.25, 0.6, 0.3], ["m1d", 0.35, 0.6, 0.5]]) k.draw(shapes(key), S + at, d, sp);
    k.fade($("#s01-one"), S + 0.45, 0.35);
    k.fade($("#s01-flow"), S + 0.1, 0.5);
    H.runs(tl, S, T, k, "s01");
    // the second meter is not there yet
    tl.set([$(".K-m2"), $(".K-m2d"), $("#s01-two")], { opacity: 0 }, S);
    // what a token is, said once, on the meter that counts them
    k.rise($("#s01-t"), w("AI") - 0.1, { y: 8, dur: 0.5 });
    k.draw([$("#s01-ld")], w("AI") + 0.15, 0.4, 0);
    k.fade($("#s01-ldp"), w("AI") + 0.5, 0.15);
    tl.fromTo([$("#s01-t"), $("#s01-ld"), $("#s01-ldp")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, back + 0.05);
    // what goes through: named, then lit on its word
    const hot = getComputedStyle(document.documentElement) && "var(--link)";
    for (const [id, x, dial] of [["#s01-r", "reads", "#s01-lr"], ["#s01-w", "writes", "#s01-lw"]]) {
      k.rise($(id), w("uses") - 0.35, { y: 8, dur: 0.5 });
      tl.fromTo($(id), { scale: 1 }, { scale: 1.12, duration: 0.28, ease: "power2.out", transformOrigin: "50% 100%", immediateRender: false }, w(x) - 0.12);
      tl.set([$(id), $(dial)], { color: hot, fill: hot }, w(x) - 0.12);
      tl.fromTo($(id), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, back + 0.05);
    }
    // the empty place, and the question
    k.draw(shapes("bracket"), back + 0.3, 0.6, 0.3);
    k.draw(shapes("stubs"), back + 0.35, 0.5, 0.3);
    tl.fromTo(shapes("ring"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.016 }, w("counts") - 0.1);
    k.rise($("#s01-u1"), back + 0.75, { y: 14, dur: 0.5 });
    k.rise($("#s01-u2"), w("finishes") - 0.5, { y: 14, dur: 0.5 });
    k.rise($("#s01-q1"), w("what", 1) + 0.2, { y: 26, dur: 0.6 });
    k.rise($("#s01-q2"), w("work") - 0.02, { y: 26, dur: 0.6 });
    k.rise($("#s01-q3"), w("finishes") - 0.1, { y: 26, dur: 0.6 });
  }, { runs: wallRuns }, WG),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.05, vol: 0.16 },
      { name: "tick", at: ctx.word("reads") - 0.1, vol: 0.2 },
      { name: "tick", at: ctx.word("writes") - 0.1, vol: 0.2 },
      { name: "whoosh", at: ctx.word("But") - 0.1, vol: 0.16 },
      { name: "pencil", at: ctx.word("counts") - 0.1, vol: 0.14 },
    ];
  },
};
