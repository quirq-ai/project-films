// 02 · A shop says it once. The whole place is built on the words: the shop, the kettle, one card
// into the pipe, the server in the middle, then a copy down each pipe to each program that asked.
// The two words of the film's name land over the two ends of the drawing.

import { base } from "./_mount.mjs";
import { SHOP } from "../../assets/plates/src/shop-geo.mjs";
import { kettleArt } from "../../assets/plates/src/kettle-art.mjs";

const card = (id, x, y, s = 1) => `<g id="${id}"><path class="sf" d="M${x - 52 * s} ${y - 46 * s}H${x + 52 * s}V${y + 46 * s}H${x - 52 * s}Z"/>${kettleArt(x - 4 * s, y + 34 * s, 0.5 * s, { w: 2.2, dw: 1 })}</g>`;
const cap = (id) => `<rect class="af cp" id="${id}" x="-24" y="-8" width="48" height="16" rx="8" stroke-width="2"/>`;

export default {
  id: "02",
  css: `${base("#s02")}
#s02 .plate-svg .K-kettle { color: var(--link); }
#s02 .word { position: absolute; font: italic var(--serif-w) 74px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s02 .tag { position: absolute; top: 740px; width: 104px; height: 38px; display: grid; place-items: center; background: var(--surface); border: 2px solid var(--ink); border-radius: 6px; font: 600 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink); }
#s02 .tag i { position: absolute; inset: -2px; border: 3px solid var(--link); border-radius: 6px; }
#s02 .name { left: 700px; width: 416px; top: 377px; font-size: 25px; letter-spacing: 6px; text-indent: 6px; }
`,
  html(ctx) {
    const { booths } = SHOP;
    return `<div class="win"><div class="cam" id="s02-cam"><div class="pw">${ctx.plate("shop")}</div>
<div class="name" id="s02-name">THE MIDDLE</div>
<svg class="over" viewBox="0 0 1920 1080">${card("s02-say", 606, 462)}
${cap("s02-up")}${[0, 1, 2].map((i) => cap(`s02-d${i}`)).join("")}
${booths.map((x, i) => card(`s02-c${i}`, SHOP.risers[i] + 4, 618, 0.8)).join("")}</svg>
${booths.map((x, i) => `<div class="tag" id="s02-t${i}" style="left:${x - 52}px">SALES<i id="s02-r${i}"></i></div>`).join("")}
<div class="word" id="s02-pub" style="left:122px;top:232px">publishes</div>
<div class="word" id="s02-sub" style="left:1400px;top:348px">subscribe</div></div></div>
${ctx.fig(1, "PUBLISH AND SUBSCRIBE")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const K = (n) => $$(`.K-${n} path, .K-${n} rect, .K-${n} circle`);
    k.fade($(".fig"), S, 0.5);
    k.drawPlate(el, S, 2.4, { acc: false });
    // close on the shop window first, then out to the whole place
    tl.fromTo($("#s02-cam"), { scale: 1.4, x: 488, y: -262, transformOrigin: "0% 0%" }, { scale: 1.36, x: 478, y: -238, duration: 2.2, ease: "none" }, S);
    tl.fromTo($("#s02-cam"), { scale: 1.36, x: 478, y: -238 }, { scale: 1, x: 0, y: 0, duration: 1.6, ease: "power2.inOut", immediateRender: false }, S + 2.2);
    k.fade($(".L-con"), S + 2.9, 0.9); // the ground, once the camera is back: up close it would meet the captions
    // a shop sells a kettle
    const part = (name, at, dur, spread) => {
      k.draw(K(name), at, dur, spread);
      if ($(`.K-${name}x`)) k.draw(K(name + "x"), at + 0.35, 0.5, spread + 0.3);
      const txt = $$(`.K-${name} text`);
      if (txt.length) k.fade(txt, at + spread, 0.4);
    };
    part("shop", S + 0.02, 0.7, 0.8);
    k.draw(K("kettle"), w("sells") + 0.15, 0.6, 0.5);
    // and says so once, to a server in the middle
    k.pop($("#s02-say"), w("says") - 0.1, { from: 0.4, dur: 0.5 });
    k.draw(K("up"), w("kettle") + 0.6, 0.9, 0.2);
    part("mid", w("once") + 0.1, 0.8, 0.9);
    const up = [[452, 336], [452, 290], [908, 290], [908, 340]];
    const go = (sel, pts, t, dur) => {
      const len = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), all = len.reduce((a, b) => a + b, 0);
      let at = t;
      pts.slice(1).forEach((p, i) => {
        const d = (dur * len[i]) / all, turn = p[0] === pts[i][0] ? 90 : 0;
        tl.fromTo($(sel), { x: pts[i][0], y: pts[i][1], rotation: turn }, { x: p[0], y: p[1], rotation: turn, duration: d, ease: "none", immediateRender: i === 0 }, at);
        at += d;
      });
      tl.fromTo($(sel), { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, t);
      tl.fromTo($(sel), { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", immediateRender: false }, at - 0.08);
      return at;
    };
    tl.fromTo($("#s02-say"), { scale: 1, x: 0, y: 0, opacity: 1 }, { scale: 0.18, x: -154, y: -126, opacity: 0, duration: 0.42, ease: "power2.in", immediateRender: false }, w("once") + 0.32);
    go("#s02-up", up, w("once") + 0.72, 1.35);
    k.fade($("#s02-name"), w("middle") - 0.1, 0.4);
    // a copy to every program that asked
    [0, 1, 2].forEach((i) => {
      part(`b${i + 1}`, w("middle") + 0.1 + i * 0.42, 0.7, 0.8);
      const x = [790, 908, 1026][i], d = [824, 843, 862][i], r = [1296, 1481, 1666][i];
      const t = w("copy") - 0.12 + i * 0.1, end = go(`#s02-d${i}`, [[x, 690], [x, d], [r, d], [r, 700]], t, 1.15 + i * 0.12);
      tl.fromTo($(`#s02-c${i}`), { y: 62, scale: 0.3, opacity: 0, transformOrigin: "50% 100%" }, { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, end - 0.04);
      k.pop($(`#s02-t${i}`), w("asked") - 0.05 + i * 0.16, { from: 0.7, dur: 0.4 });
      tl.fromTo($(`#s02-r${i}`), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, w("sales") - 0.05);
      tl.fromTo($(`#s02-r${i}`), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, w("sales") + 0.9);
    });
    // the two words
    k.rise($("#s02-pub"), w("publishes") - 0.15, { y: 18, dur: 0.6 });
    k.rise($("#s02-sub"), w("subscribe") - 0.25, { y: 18, dur: 0.6 });
  },
  sfx(ctx) {
    const s = ctx.seg.start, w = ctx.word;
    return [
      { name: "pencil", at: s + 0.1, vol: 0.18 }, { name: "page", at: w("says") - 0.05, vol: 0.26 }, { name: "whoosh", at: w("once") + 0.7, vol: 0.16 },
      { name: "whoosh", at: w("copy") - 0.1, vol: 0.18 }, { name: "tick", at: w("every") + 0.3, vol: 0.2 }, { name: "tick", at: w("every") + 0.5, vol: 0.2 }, { name: "tick", at: w("every") + 0.72, vol: 0.2 },
    ];
  },
};
