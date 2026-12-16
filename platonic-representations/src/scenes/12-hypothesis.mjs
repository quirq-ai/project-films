// 12 · A hypothesis, not a proof. More shadows of the same thing fall along the cave; the lines
// back from all of them meet at the violin. Then the two sheets of frame 01 return, filled in:
// the same map twice. The name, and what one of the authors wrote about it (FACTS.md).

import { DAY, caveCss, caveStage } from "./_cave.mjs";
import { icon, iconCss, mapCss, smallCss } from "./_parts.mjs";
import { coast, lanes, sheet } from "../../assets/plates/src/world.mjs";

const M = { s: 0.72, y: 382, l: 120 + 230, r: 669 + 230 };
const map = (id, x) => `<g class="map" id="${id}" transform="translate(${x} ${M.y + 13}) scale(${M.s})">${sheet()}${coast()}${lanes("A")}</g>`;

export default {
  id: "12",
  css: `${caveCss("#s12")}${mapCss("#s12")}${iconCss("#s12")}${smallCss("#s12")}
#s12 .over { position: absolute; inset: 0; overflow: visible; fill: none; }
#s12 .maps { ${DAY}; }
#s12 .maps .m-frame .paper { fill: var(--bg); }
#s12 .eqs { position: absolute; left: 581px; width: 88px; top: 330px; text-align: center; font: var(--display-w) 110px/1 var(--display); color: var(--link); }
#s12 .own { position: absolute; top: 556px; display: flex; align-items: center; gap: 12px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
#s12 .ttl { position: absolute; left: 118px; top: 640px; font: var(--display-w) 64px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s12 .und { position: absolute; left: 122px; top: 794px; width: 536px; height: 4px; background: var(--link); }
#s12 .qt { position: absolute; left: 120px; top: 738px; font: italic var(--serif-w) 40px/1.2 var(--serif); color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    return `${ctx.fig(8, "PLATO'S CAVE AGAIN, WITH MORE SHADOWS OF THE SAME THING")}${caveStage(ctx, "s12")}
<svg class="over" viewBox="0 0 1920 1080"><g class="maps">${map("s12-ma", M.l)}${map("s12-mb", M.r)}</g></svg>
<div class="eqs" id="s12-eq">=</div>
<div class="own" id="s12-oa" style="left:120px">${icon("sees", 34)}<span>ITS PICTURE OF THE WORLD</span></div>
<div class="own" id="s12-ob" style="left:669px">${icon("reads", 34)}<span>ITS PICTURE OF THE WORLD</span></div>
<div class="ttl" id="s12-ttl"><span>The Platonic</span> <span>representation</span> <span>hypothesis</span></div>
<div class="qt" id="s12-q">“we are just stating a hypothesis.”</div>
<div class="und" id="s12-u"></div>
<div class="small" id="s12-by" style="left:122px;top:812px">PHILLIP ISOLA, ONE OF THE AUTHORS, MAY 2024</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s12-stage"), { scale: 1, x: 0, y: 0 }, { scale: 1.012, x: -21, y: -6, duration: 4.3, ease: "none" }, S);
    // enough shadows
    [1, 2, 3, 4, 5].forEach((n, i) => tl.fromTo($(".K-more" + n), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, w("enough") - 0.35 + i * 0.2));
    // work back to the thing itself
    k.draw($$(".K-back path"), w("work") - 0.1, 0.9, 0.1, "power2.inOut");
    k.draw($$(".K-backmore path"), w("back") - 0.1, 0.8, 0.35, "power2.inOut");
    // every good model: in through the mouth, and the two sheets are filled in alike
    const go = w("every") - 0.25;
    tl.fromTo($("#s12-stage"), { scale: 1.012, x: -21, y: -6 }, { scale: 1.28, x: -561, y: -136, duration: 1.5, ease: "power2.inOut", immediateRender: false }, go);
    tl.fromTo($$(".L-con, .L-main, .L-det, .K-lit, .K-pic, .K-light, .K-lightw, .K-back, .K-backmore, #s12-word, #s12-l1, #s12-l2, .K-more1, .K-more2, .K-more3, .K-more4, .K-more5"), { opacity: 1 }, { opacity: 0, duration: 0.7, ease: "none", immediateRender: false }, go + 0.1);
    tl.fromTo($$(".map"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none", stagger: 0.12 }, go + 0.75);
    k.draw($$(".map .m-coast path, .map .m-water path"), w("end") - 0.15, 0.8, 0.2, "power2.inOut");
    for (const id of ["#s12-ma", "#s12-mb"]) {
      k.draw($$(id + " .m-mains path"), w("with") - 0.1, 0.4, 0.4);
      k.draw($$(id + " .m-lanes path"), w("with"), 0.3, 0.8, "none");
    }
    k.rise($$("#s12-oa, #s12-ob"), w("end") + 0.1, { y: 8, dur: 0.4, stagger: 0.1 });
    k.pop($("#s12-eq"), w("same") - 0.05, { from: 0.5 });
    // its name
    $$("#s12-ttl span").forEach((s, i) => k.rise(s, [w("Platonic"), w("representation"), w("hypothesis")][i] - 0.12, { y: 14, dur: 0.45 }));
    // not proven, and they say so
    k.rise($("#s12-q"), w("isn't") - 0.05, { y: 14, dur: 0.5 });
    k.fade($("#s12-by"), w("isn't") + 0.2, 0.35);
    k.strike($("#s12-u"), w("they") - 0.05, 0.6);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("enough"), vol: 0.12 },
      { name: "pencil", at: ctx.word("work"), vol: 0.18 },
      { name: "page", at: ctx.word("end"), vol: 0.16 },
      { name: "bell", at: ctx.word("hypothesis"), vol: 0.18 },
    ];
  },
};
