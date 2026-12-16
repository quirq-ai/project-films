// 01 · One violin, two AIs. The machines plate: a violin stands between a cabinet that sees and a
// cabinet that reads. The lens takes the violin in on "looks"; the word goes into the other one on
// "reads". Above each hangs an empty map sheet, its picture of the world: what goes on the two
// sheets is the film's question (12 says the same map twice; 20 shows what was found).

import { WIDE, box, draw, mapCss, smallCss, thingCss } from "./_parts.mjs";
import { sheet } from "../../assets/plates/src/world.mjs";

const X = { l: 288, r: 1632, y: 330, s: 0.5 };
const map = (id, x) => `<g class="map" id="${id}" transform="translate(${x} ${X.y}) scale(${X.s})">${sheet()}</g>`;

export default {
  id: "01",
  css: `${thingCss("#s01")}${mapCss("#s01")}${smallCss("#s01")}
#s01 .pw { position: absolute; ${box(WIDE)}; }
#s01 .over { position: absolute; inset: 0; overflow: visible; }
#s01 .plate-svg .L-main path, #s01 .plate-svg .L-main rect, #s01 .plate-svg .L-main circle { fill: none; }
#s01 .see { stroke: var(--link); stroke-width: 2.4; fill: none; stroke-dasharray: 100 110; }
#s01 .q { position: absolute; width: 200px; text-align: center; top: 241px; font: var(--display-w) 140px/1 var(--display); color: var(--link); }
/* the card is cut off at the cabinet's wall; the slot and the rollers stand in front of it */
#s01 .feed { position: absolute; left: 1130px; top: 570px; width: 343px; height: 110px; overflow: hidden; }
#s01 .front rect, #s01 .front circle { fill: var(--bg); stroke: var(--ink); stroke-width: 2.73; }
#s01 .front .hub { fill: none; stroke: var(--ink2); stroke-width: 1.37; }
#s01 .card { position: absolute; left: 22px; top: 12px; width: 272px; height: 92px; border: 2.6px solid var(--link); border-radius: 6px; background: var(--surface); }
#s01 .card b { position: absolute; left: 30px; top: 12px; font: var(--display-w) 62px/1 var(--display); color: var(--link); }
#s01 .small { text-align: center; width: 420px; letter-spacing: 2px; }`,
  html(ctx) {
    return `<div class="pw" id="s01-pw">${ctx.plate("machines")}</div>
<svg class="over" viewBox="0 0 1920 1080">
  <g id="s01-maps" fill="none">${map("s01-mapL", X.l)}${map("s01-mapR", X.r)}</g>
  <path class="see" pathLength="100" d="M598 637L948 232"/><path class="see" pathLength="100" d="M598 637L866 790"/>
  <g id="s01-violin">${draw("violin", { x: 960, y: 520, h: 576, rot: 0, sw: 3 })}</g>
</svg>
<div class="feed" id="s01-feed"><div class="card" id="s01-card"><b>violin</b></div></div>
<svg class="over front" id="s01-front" viewBox="0 0 1920 1080"><rect x="1457.7" y="606.6" width="16.8" height="67.2" rx="2.1"/>${[623.4, 661.2].map((y) => `<circle cx="1443" cy="${y}" r="13.65"/><circle class="hub" cx="1443" cy="${y}" r="4.2"/>`).join("")}</svg>
<div class="small" id="s01-l1" style="left:${X.l - 210}px;top:442px">ITS PICTURE OF THE WORLD</div>
<div class="small" id="s01-l2" style="left:${X.r - 210}px;top:442px">ITS PICTURE OF THE WORLD</div>
<div class="q" id="s01-q1" style="left:${X.l - 100}px">?</div><div class="q" id="s01-q2" style="left:${X.r - 100}px">?</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const v = $("#s01-violin");
    tl.fromTo(v, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, S + 0.02);
    k.draw([...v.querySelectorAll(".tm path, .to path")], S + 0.05, 1.0, 0.9);
    k.draw([...v.querySelectorAll(".td path")], S + 0.9, 0.7, 0.8, "power1.out");
    k.drawPlate($(".plate-svg"), S + 0.15, T, { mainSpread: 0.13, detSpread: 0.14, lbl: 1.1 });
    tl.fromTo($("#s01-pw"), { y: 12 }, { y: 0, duration: 1.4, ease: "expo.out" }, S);
    // the two sheets wait, faint and empty
    tl.fromTo($("#s01-maps"), { opacity: 0 }, { opacity: 0.4, duration: 0.9, ease: "none" }, S + 0.9);
    k.draw($$("#s01-maps .m-frame path"), S + 0.9, 0.9, 0.6);
    // looks
    k.draw($$(".see"), w("looks") - 0.15, 0.7, 0.2);
    // the word goes in
    k.rise($("#s01-card"), w("Give") + 0.1, { y: 26, dur: 0.5 });
    tl.fromTo($$("#s01-feed, #s01-front"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, w("Give") + 0.05);
    tl.fromTo($("#s01-card"), { x: 0 }, { x: 62, duration: 0.9, ease: "power2.inOut", immediateRender: false }, w("reads") - 0.25);
    // the same picture of the world?
    tl.fromTo($("#s01-maps"), { opacity: 0.4 }, { opacity: 1, duration: 0.6, ease: "none", immediateRender: false }, w("same") - 0.5);
    k.rise($$("#s01-l1, #s01-l2"), w("same") - 0.1, { y: 10, dur: 0.5 });
    k.pop($$("#s01-q1, #s01-q2"), w("picture") - 0.05, { from: 0.5, stagger: 0.16 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("looks"), vol: 0.16 },
      { name: "page", at: ctx.word("word"), vol: 0.2 },
      { name: "seal", at: ctx.word("reads") + 0.2, vol: 0.14 },
      { name: "bell", at: ctx.word("picture"), vol: 0.14 },
    ];
  },
};
