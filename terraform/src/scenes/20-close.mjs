// 20 · Three to add. Dawn. The plan of frame 01 stands where it stood, with the same question
// under it, and this time the three things that answer it stand above it: the map, the workshop
// and the ledger, which is empty, because this is the first plan. Together they feed the line.

import { P, arrowHead } from "../../assets/plates/src/lib.mjs";
import { box, bucketPlan, drumPlan, lines, page, pth, smallHatch } from "../../assets/plates/src/shapes.mjs";
import { STRIP, PLAN, art, artCss, g, planCard, planCss, strip, stripCss } from "./_art.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

const COL = [430, 960, 1490], TOP = 264, BOT = 440, W = 348;
const mx = COL[0] - W / 2, lx = COL[2] - W / 2;
/** A closed height line, a little uneven. */
const ring = (cx, cy, rx, ry, s) => { const p = Array.from({ length: 24 }, (_, i) => { const a = (Math.PI * i) / 12, r = 1 + 0.07 * Math.sin(2 * a + s) + 0.05 * Math.sin(3 * a + 2 * s); return [cx + rx * r * Math.cos(a), cy + ry * r * Math.sin(a)]; }); return `M${p.map((q) => P(...q)).join("L")}Z`; };
const bars = []; for (let i = 0; i < 17; i += 2) for (const y of [TOP + 4, BOT - 4]) bars.push([mx + (W * i) / 17, y, mx + (W * (i + 1)) / 17, y]);
const H = smallHatch(COL[1] - 118, 322, 250, 92, 0.42);
const A = [mx + 222, TOP + 84], B = [mx + 170, TOP + 46];

export default {
  id: "20",
  css: `${artCss("#s20")}${planCss("#s20")}${stripCss("#s20")}${closeCss("#s20")}
#s20 .why { position: absolute; left: 360px; top: 716px; width: 1200px; height: 116px; display: flex; align-items: center; justify-content: center; }
#s20 .why svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
#s20 .why rect, #s20 .wait rect { fill: none; stroke: var(--link); stroke-width: 2.4; stroke-dasharray: 11 9; }
#s20 .why b { position: relative; font: var(--display-w) 84px/1 var(--display); color: var(--link); white-space: nowrap; }
#s20 .wait { position: absolute; overflow: visible; }
#s20 .hd { position: absolute; top: 204px; width: 520px; display: flex; justify-content: center; align-items: baseline; gap: 14px; white-space: nowrap; color: var(--ink); }
#s20 .hd b { font: var(--display-w) 46px/1 var(--display); }
#s20 .hd i { font: italic var(--serif-w) 34px/1 var(--serif); color: var(--link); }
#s20 .tn { position: absolute; font: var(--display-w) 29px/1 var(--display); color: var(--link); white-space: nowrap; }
#s20 .ny { position: absolute; left: ${lx + 46}px; top: ${TOP + 76}px; width: ${W - 62}px; text-align: center; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    const hd = (i, a, b) => `<div class="hd" style="left:${COL[i] - 260}px"><b id="s20-h${i}">${a}</b><i id="s20-g${i}">${b}</i></div>`;
    return `${COL.map((x, i) => `<svg class="wait" id="s20-w${i}" style="left:${x - W / 2}px;top:${TOP}px" width="${W}" height="${BOT - TOP}"><rect x="1" y="1" width="${W - 2}" height="${BOT - TOP - 2}" rx="12"/></svg>`).join("")}
${hd(0, "your words", "what needs what")}${hd(1, "other programs", "what to do")}${hd(2, "one file", "what's already there")}
${art("s20-art", [
      g("map", [box(mx, TOP, W, BOT - TOP, 2, "m pf", 2.6), box(mx + 8, TOP + 8, W - 16, BOT - TOP - 16, 0, "m", 1.3), lines(bars, "m", 4),
        ...[[56, 38, 1], [38, 25, 1.4], [20, 12, 1.8]].map(([rx, ry, s]) => pth(ring(mx + 160, TOP + 122, rx, ry, s), "c", 1.3)),
      ]),
      g("need", [bucketPlan(mx + 62, BOT - 26, 58), drumPlan(mx + 272, BOT - 22, 74, 84), pth(`M${P(...A)}Q${P(mx + 206, TOP + 58)} ${P(...B)}${arrowHead(...B, Math.atan2(-12, -36), 16)}`, "a", 5)]),
      g("room", H.room), g("shutter", H.shutter), g("wall", H.wall), g("sign", H.sign), g("bell", H.bell),
      g("page", page(lx, TOP, W, BOT - TOP, [TOP + 70, TOP + 104, TOP + 138], { head: 36, spine: 30, sheets: 1 })),
      ...COL.map((x, i) => g("to" + i, [pth(`M${x} ${BOT + 10}V${PLAN.y - 12}${arrowHead(x, PLAN.y - 12, Math.PI / 2, 20)}`, "a", 6)])),
    ])}
${strip("s20-pw", mx + 24, TOP + 24, 8, { state: "plan" })}
<div class="tn" id="s20-t0" style="left:${mx + 246}px;top:${TOP + 22}px">a graph</div>
<div class="tn" id="s20-t1" style="left:${H.SIGN[0]}px;top:${H.SIGN[1]}px;width:${H.SIGN[2]}px;line-height:${H.SIGN[3]}px;font-size:26px;text-align:center">a provider</div>
<div class="tn" id="s20-t2" style="left:${lx + 48}px;top:${TOP + 5}px">the state</div>
<div class="ny" id="s20-ny">nothing yet</div>
${planCard("s20", "EXAMPLE, FROM THE SOURCE")}
<div class="why" id="s20-why"><svg viewBox="0 0 1200 116"><rect x="1" y="1" width="1198" height="114" rx="16"/></svg><b id="s20-ask">What did it just work out?</b></div>
${closeHtml("s20")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), w = (x, n) => k.word(seg, x, n);
    const K = (key) => el.querySelector(".K-" + key);
    const G = (key, at, dur = 0.7, spread = 0.5) => {
      const g = K(key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line,ellipse")), at, dur, spread);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at);
      const pf = g.querySelectorAll(".pf");
      if (pf.length) tl.fromTo(pf, { fillOpacity: 0 }, { fillOpacity: 1, duration: dur * 0.6, ease: "none" }, at + dur * 0.5);
    };
    const gone = (x, at, dur = 0.3) => tl.fromTo(x, { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, at);
    // the question of the first frame, back in its place, and three places for an answer
    tl.fromTo($("#s20-plan"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.03);
    k.fade($("#s20-why svg"), S + 0.3, 0.4);
    k.rise($("#s20-ask"), S + 0.45, { y: 22, dur: 0.6 });
    [0, 1, 2].forEach((i) => k.fade($("#s20-w" + i), S + 0.4 + i * 0.12, 0.4));
    // your words: the map
    const a = w("words") - 0.15;
    k.rise($("#s20-h0"), w("Your") - 0.05, { y: 10, dur: 0.4 });
    gone($("#s20-w0"), a + 0.1); G("map", a, 0.6, 0.5); G("need", a + 0.35, 0.6, 0.6); k.fade($("#s20-pw"), a + 0.4, 0.3);
    k.fade($("#s20-t0"), a + 0.4, 0.3);
    k.rise($("#s20-g0"), w("what", 1) - 0.1, { y: 8, dur: 0.4 });
    // other programs: the workshop
    const b = w("programs") - 0.15;
    k.rise($("#s20-h1"), w("Other") - 0.05, { y: 10, dur: 0.4 });
    gone($("#s20-w1"), b + 0.1); G("wall", b, 0.5, 0.5); G("sign", b + 0.1, 0.4, 0.4); G("bell", b + 0.15, 0.4, 0.4); k.fade(K("room"), b + 0.2, 0.2); k.fade(K("shutter"), b + 0.05, 0.2);
    const sl = K("shutter").querySelector(".slats");
    tl.fromTo(sl, { y: 0 }, { y: -(sl.ownerSVGElement.height.baseVal.value - 10), duration: 0.6, ease: "power2.inOut" }, b + 0.45);
    k.fade($("#s20-t1"), b + 0.35, 0.3);
    k.rise($("#s20-g1"), w("what", 3) - 0.1, { y: 8, dur: 0.4 });
    // one file: the ledger, with nothing on it yet
    const c = w("file") - 0.15;
    k.rise($("#s20-h2"), w("One") - 0.05, { y: 10, dur: 0.4 });
    gone($("#s20-w2"), c + 0.1); G("page", c, 0.6, 0.5);
    k.fade($("#s20-t2"), c + 0.35, 0.3);
    k.rise($("#s20-g2"), w("what's") - 0.1, { y: 8, dur: 0.4 });
    k.fade($("#s20-ny"), w("already") - 0.05, 0.35);
    // together
    const t = w("Together") - 0.1;
    [0, 1, 2].forEach((i) => G("to" + i, t + i * 0.12, 0.45, 0));
    tl.fromTo($("#s20-l1"), { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, w("say", 2) - 0.1);
    k.strike($("#s20-u"), w("three") - 0.05, 0.5, 0);
    gone($("#s20-why"), w("three") - 0.1, 0.4);
    // where to read more
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s20-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s20-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s20-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("words"), vol: 0.17 },
      { name: "bell", at: ctx.word("programs") + 0.2, vol: 0.16 },
      { name: "page", at: ctx.word("file"), vol: 0.18 },
      { name: "whoosh", at: ctx.word("Together"), vol: 0.16 },
      { name: "seal", at: ctx.word("three"), vol: 0.28 },
    ];
  },
};
