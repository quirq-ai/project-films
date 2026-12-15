// 21 · Enough machines, in memory. Dawn. The three lit desks again, our message on each, and the
// answer from the first frame with its meaning beside it. The chests stay shut and nobody has come
// to read. Then where to read more, the writer's credit, and stillness.

import { worldCss, ov, on } from "./_world.mjs";
import { c3, cranks, ring, ringAt } from "./_three.mjs";
import { reelAt, THREE } from "../../assets/plates/src/world.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

const P = { s: 0.56, x: 928, y: 92, w: 896, h: 560 };
// a shut chest, crossed out: not on a disk
const cross = (i) => { const [x, y] = on(reelAt(THREE[i]), P), r = 27; return `<path pathLength="100" id="s21-x${i}" d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}"/>`; };

export default {
  id: "21",
  css: `${worldCss("#s21", P)}
#s21 .st { position: absolute; inset: 0; }
#s21 .ring { stroke: var(--link); stroke-width: 5; }
#s21 .wm { position: absolute; left: 112px; top: 128px; width: 820px; height: 250px; overflow: visible; }
#s21 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 246px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s21 .callouts path { stroke-width: 5; }
#s21 .l { position: absolute; left: 124px; white-space: nowrap; font: var(--display-w) 62px/1 var(--display); color: var(--ink); }
#s21 .l.q { top: 400px; color: var(--link); }
#s21 .l.q span { color: var(--ink2); }
#s21 .l.a { top: 474px; }
#s21 .no { position: absolute; top: 576px; white-space: nowrap; font: italic var(--serif-w) 42px/1 var(--serif); color: var(--ink2); }
#s21 .no i { position: absolute; left: -6px; right: -6px; top: 24px; height: 4px; background: var(--link); transform-origin: 0 50%; }
${closeCss("#s21")}`,
  html(ctx) {
    return `<div class="st" id="s21-st"><div class="pw" id="s21-pw">${ctx.plate("three")}
${ov(`${cranks("s21")}${[2, 1, 0].map((i) => c3(i, 0)).join("")}${[0, 1, 2].map((i) => ring("s21-r" + i, ringAt(i, 0), 44)).join("")}`)}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${[0, 1, 2].map(cross).join("")}</svg>
<svg class="wm" id="s21-wm" viewBox="0 0 820 250"><text x="0" y="206" data-layout-allow-overlap>Kafka</text></svg>
<div class="l q" id="s21-q">“I have it” <span id="s21-m">means</span></div>
<div class="l a" id="s21-a">enough machines, in memory.</div>
<div class="no" id="s21-n1" style="left:126px">on a disk<i id="s21-s1"></i></div><div class="no" id="s21-n2" style="left:330px">read by anyone<i id="s21-s2"></i></div></div>
${closeHtml("s21")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    k.drawPlate($(".plate-svg"), S, T, { mainSpread: 0.08, detSpread: 0.1 });
    [0, 1, 2].forEach((i) => {
      tl.fromTo($(".K-light" + i), { opacity: 0 }, { opacity: 1, duration: 0.9, ease: "none" }, S + 0.9 + i * 0.25);
      k.fade($("#s21-k" + i), S + 0.8 + i * 0.25, 0.3);
    });
    k.fade(Array.from(el.querySelectorAll(".ov > .cell")), S + 1.5, 0.4);
    // the name
    const text = $("#s21-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, S + 0.05);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, S + 0.75);
    // the answer, and what it means
    k.rise($("#s21-q"), w("says") - 0.15, { y: 20, dur: 0.55 });
    k.rise($("#s21-a"), w("enough") - 0.1, { y: 20, dur: 0.55 });
    [0, 1, 2].forEach((i) => k.draw([$("#s21-r" + i)], w("machines") + i * 0.22, 0.4, 0));
    // what it does not
    k.rise($("#s21-n1"), w("Not") - 0.1, { y: 12, dur: 0.45 });
    k.strike($("#s21-s1"), w("disk") - 0.1, 0.4, 0);
    [0, 1, 2].forEach((i) => k.draw([$("#s21-x" + i)], w("disk") - 0.15 + i * 0.12, 0.35, 0));
    k.pulseMeter(w("disk") - 0.1, 2);
    k.rise($("#s21-n2"), w("not", 1) - 0.05, { y: 12, dur: 0.45 });
    k.strike($("#s21-s2"), w("read") - 0.1, 0.4, 0);
    const end = seg.voStart + seg.vo.duration;
    // the whole picture stands in the middle while the line is said, and makes room for the last row
    tl.fromTo($("#s21-st"), { y: 104 }, { y: 104, duration: 0.01 }, S);
    tl.fromTo($("#s21-st"), { y: 104 }, { y: 0, duration: 0.75, ease: "power2.inOut", immediateRender: false }, end - 0.45);
    k.rise($("#s21-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s21-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s21-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("machines") + 0.1, vol: 0.2 },
      { name: "seal", at: ctx.word("disk") - 0.05, vol: 0.24 },
      { name: "tick", at: ctx.word("read"), vol: 0.2 },
    ];
  },
};
