// 17 · A row that somebody picks up. The street of frame 01 again: the button, the shut house with
// its question mark, the workspace. The button goes down, and this time the front opens: one
// program. Under it one database, with two rows, a start and a stop, and the worker's mark on
// both. The answer, then where to read more.

import { pressCss, press } from "./01-press.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

const MARK = `<svg viewBox="-15 -30 30 31"><path d="M-13 0C-13 -9 -8 -12 0 -12C8 -12 13 -9 13 0Z"/><circle cx="0" cy="-19" r="5.6"/><path d="M-7 -20C-7 -27 -3 -28 0 -28C4 -28 7 -26 7 -20Z"/><path d="M-7.4 -20H9.4" stroke="currentColor" stroke-width="1.6"/></svg>`;

export default {
  id: "17",
  css: `${pressCss("#s17")}
#s17 .db { position: absolute; left: 425px; top: 586px; width: 816px; height: 204px; border: 3px solid var(--ink); border-radius: 12px; background: var(--surface); box-sizing: border-box; overflow: hidden; }
#s17 .db .hd { height: 60px; padding: 0 30px; font: 600 28.5px/60px "JetBrains Mono", monospace; color: var(--ink); border-bottom: 3px solid var(--ink); display: flex; justify-content: space-between; }
#s17 .db .hd i { font-style: normal; font-weight: 400; color: var(--muted); letter-spacing: 1px; }
#s17 .row { position: absolute; left: 422px; width: 822px; height: 63px; box-sizing: border-box; border: 4.5px solid var(--link); border-radius: 10px; background: var(--surface); font: 500 34px/54px "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s17 .row span { position: absolute; left: 34px; }
#s17 .row svg { position: absolute; right: 34px; top: 6px; width: 41px; height: 42px; fill: var(--link); color: var(--link); overflow: visible; }
#s17 .ans { position: absolute; left: 0; width: 1920px; top: 556px; text-align: center; font: var(--display-w) 96px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s17 .ans span { display: inline-block; white-space: pre; }
#s17 .ans .a { color: var(--link); }
#s17 .stem { position: absolute; left: 830px; top: 568px; width: 6px; height: 20px; background: var(--ink); transform-origin: 50% 0; }
${closeCss("#s17")}`,
  html(ctx) {
    const db = `<div class="stem" id="s17-stem"></div>
<div class="db" id="s17-db"><div class="hd"><b>one database</b><i>workspace_builds</i></div></div>
<div class="row" id="s17-r1" style="top:654px"><span>1  start</span>${MARK}</div>
<div class="row" id="s17-r2" style="top:720px"><span>2  stop</span>${MARK}</div>`;
    return `${press(ctx, "s17", db)}
<div class="ans" id="s17-ans"><span>A row </span><span class="a">that somebody </span><span class="a">picks up.</span></div>
${closeHtml("s17")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const g = (key) => svg.querySelector(".K-" + key);
    const G = (str) => str.split(" ").map(g);
    const hide = (els, t, d = 0.3) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, t);

    // ------------------------------------------------------------ the street again, question and all
    const cam = $("#s17-w"), B = { x: 0, y: -126, scale: 1 }, E = { x: 16, y: -214, scale: 1 }, D = { x: 294, y: -190, scale: 0.667 };
    const one = w("one"), out = w("stop") + 0.2;
    tl.fromTo(cam, { x: -26, y: -141, scale: 1.03 }, { ...B, duration: 1.2, ease: "expo.out" }, S);
    tl.fromTo($("#s17-wv"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.02);
    // the ground comes up to show what is under it; at the end the street steps back for the answer
    tl.fromTo(cam, B, { ...E, duration: 1.2, ease: "power3.inOut", immediateRender: false }, one - 0.5);
    tl.fromTo(cam, E, { ...D, duration: 0.85, ease: "power3.inOut", immediateRender: false }, out);
    hide(g("n-box"), out, 0.3);
    tl.fromTo([$("#s17-band"), $("#s17-p1"), $("#s17-p2"), ...$$(".ring")], { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    tl.fromTo($("#s17-qm"), { opacity: 0, scale: 0.5, transformOrigin: "50% 60%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.8)" }, w("happens") - 0.05);
    // you press
    const p = w("press") + 0.02, cap = G("cap capd");
    tl.fromTo(cap, { y: 0 }, { y: 24, duration: 0.1, ease: "power2.in" }, p);
    tl.fromTo(cap, { y: 24 }, { y: 0, duration: 0.3, ease: "back.out(2)", immediateRender: false }, p + 0.36);
    tl.fromTo($("#s17-band"), { opacity: 1, scaleX: 0, transformOrigin: "0% 50%" }, { opacity: 1, scaleX: 1, duration: 0.5, ease: "power2.out", immediateRender: false }, w("create") - 0.05);
    tl.fromTo($("#s17-p1"), { opacity: 1 }, { opacity: 1, duration: 0.01, immediateRender: false }, w("workspace") - 0.1);
    k.draw([$("#s17-p1")], w("workspace") - 0.1, 0.4, 0, "power1.inOut");
    hide($("#s17-p1"), w("workspace") + 0.6, 0.35);

    // ------------------------------------------------------------ one program: the front opens
    hide($("#s17-qm"), one - 0.2, 0.3);
    tl.fromTo(G("front frontd"), { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: "power2.inOut" }, one - 0.1);
    [1, 2, 3].forEach((n) => {
      tl.fromTo(G(`shut${n} shutd${n}`), { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: "power2.inOut" }, one - 0.05 + n * 0.09);
      // asleep, until somebody picks it up: the one on the right, as in the film
      const neck = `${500 + [440, 620, 800][n - 1] * 0.74} ${560 - 92 * 0.74}`, down = { y: 9.6, rotation: 15, svgOrigin: neck }, wake = w("somebody") + 0.02;
      tl.fromTo(g("head" + n), down, n === 3 ? { y: 0, rotation: 0, svgOrigin: neck, duration: 0.34, ease: "back.out(2)" } : { ...down, duration: 0.01 }, wake);
      tl.fromTo(G(`cone${n} bulb${n}`), { opacity: 0 }, { opacity: n === 3 ? 1 : 0, duration: 0.16, ease: "none" }, wake);
    });
    // the lamps reach over the shutters: they come with the opening
    tl.fromTo(G("desk crew1 crew2 crew3 crewd1 crewd2 crewd3 head1 head2 head3"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, one - 0.1);

    // ------------------------------------------------------------ one database: two rows
    const db = w("one", 1);
    tl.fromTo($("#s17-stem"), { scaleY: 0 }, { scaleY: 1, duration: 0.2, ease: "power2.out" }, db - 0.15);
    tl.fromTo($("#s17-db"), { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }, { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, ease: "power3.out" }, db - 0.05);
    const land = (id, t) => {
      tl.fromTo($(id), { y: -104, opacity: 0 }, { y: 0, opacity: 1, duration: 0.46, ease: "power2.in" }, t - 0.4);
      tl.fromTo($(id), { scale: 1 }, { scale: 1.045, duration: 0.11, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t + 0.06);
    };
    land("#s17-r1", w("start")); land("#s17-r2", w("stop"));
    $$(".row svg").forEach((m, i) => k.pop(m, w("somebody") + 0.1 + i * 0.16, { from: 0.3 }));

    // ------------------------------------------------------------ the answer
    const spans = $$("#s17-ans span");
    k.rise(spans[0], w("row") - 0.04, { y: 26, dur: 0.5 });
    k.rise(spans[1], w("somebody") - 0.12, { y: 26, dur: 0.5 });
    k.rise(spans[2], w("picks") - 0.08, { y: 26, dur: 0.5 });
    // the workspace is lit while the answer stands
    tl.fromTo(G("winfill prompt"), { opacity: 1 }, { opacity: 0.35, duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 1 }, w("up"));

    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s17-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s17-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s17-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    return [
      { name: "lock", at: ctx.word("press") + 0.06, vol: 0.28 },
      { name: "whoosh", at: ctx.word("one") - 0.3, vol: 0.14 },
      { name: "seal", at: ctx.word("start"), vol: 0.2 },
      { name: "seal", at: ctx.word("stop"), vol: 0.2 },
      { name: "tick", at: ctx.word("somebody") + 0.1, vol: 0.16 },
      { name: "tick", at: ctx.word("somebody") + 0.26, vol: 0.16 },
    ];
  },
};
