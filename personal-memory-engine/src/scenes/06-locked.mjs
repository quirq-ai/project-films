// 06 Locked, and what that does not cover. In the house the card goes from the tray to its
// drawer. Beside it the same drawer, close up: the card inside, the label outside, the key.
// Without the key the words are noise. Then what stays open, in the words of the project's docs.

import { css, house, homeLabel, card, mini, drawerFront, only, REMARK } from "./_parts.mjs";
import { TRAY, KEY, DESK, WALL, LEFT, RIGHT, APEX, EAVES, GROUND, drawer, drawerMid } from "../../assets/plates/src/house-geo.mjs";
import { DR } from "../../assets/plates/src/drawer-geo.mjs";

// What the lab made of the sentence with the project's recipe (lab/out.txt, part 2), in three lines.
const LOCKED = ["iai:enc:v1:1O+d4/cr5245twt2VBDwj72kkWJVYbO21yF", "XjKtyv8QBu3YRTeVc06j9RImMsch0KrbnBIryahCGvnZqA", "/37Q5c1rI3193+Hnkm9+HWwwpii/ofGK9e0IA=="];
const [dx, dy, dw, dh] = drawer(0), [mx, my] = drawerMid(0);
const shell = `M${WALL.l},${EAVES + 10}H${LEFT[0]}V${LEFT[1]}L${APEX[0]},${APEX[1]}L${RIGHT[0]},${RIGHT[1]}V${RIGHT[1] + 10}H${WALL.r}V${GROUND + 22}H${WALL.l}Z`;

export default {
  id: "06",
  css: `
${css("#s06")}
#s06 #s06-card { z-index: 1; }
#s06 .front { z-index: 2; }
#s06 .lab { position: absolute; z-index: 3; left: ${DR.label[0]}px; top: ${DR.label[1]}px; width: ${DR.label[2]}px; height: ${DR.label[3]}px; display: flex; align-items: center; justify-content: center; gap: 34px; font: 500 25px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s06 .enc { position: absolute; left: 20px; top: 62px; font: 500 20px/1.65 "JetBrains Mono", monospace; letter-spacing: 0.15px; color: var(--link); white-space: nowrap; }
#s06 .run { position: absolute; right: 54px; top: 17px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--link); white-space: nowrap; }
#s06 .row { position: absolute; left: 1000px; display: flex; align-items: baseline; white-space: nowrap; }
#s06 .row b { font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--muted); width: 182px; }
#s06 .row i { font: italic var(--serif-w) 33px/1.2 var(--serif); color: var(--ink); }
#s06 .row.two { display: block; } #s06 .row.two b { display: block; width: auto; margin-bottom: 8px; }
#s06 .hothome { color: var(--link); }
#s06 .ring { fill: none; stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; }
#s06 .wall { fill: none; stroke: var(--link); stroke-width: 5; stroke-linejoin: round; stroke-dasharray: 100 110; }
`,
  html(ctx) {
    const day1 = ["night", "light", "hands3", "row0", "row1", "row2", "row3", "row4"];
    return `${ctx.fig(3, "LOCKED, AND WHAT IS NOT")}
${house(ctx, "s06", { on: ["door", "tray", "cab", "key"], hide: day1, under: { tray: `<g id="s06-wait">${mini({ x: TRAY[0], y: TRAY[1] - 6, w: 44, h: 30 })}</g>` } })}
${homeLabel("s06")}
<div class="homelab hothome" id="s06-hot" data-layout-allow-overlap>HOME:<br>YOUR MACHINE</div>
<svg class="ov" viewBox="0 0 1920 1080">
<g id="s06-df">${drawerFront({ id: "s06-d0", x: dx, y: dy, w: dw, h: dh })}</g>
${mini({ id: "s06-go", me: true, x: mx, y: my, w: 44, h: 30 })}
<ellipse class="ring" pathLength="100" id="s06-kr" cx="${KEY[0] + 1}" cy="${KEY[1] + 21}" rx="27" ry="46"/>
<g id="s06-copy">${mini({ x: DESK.x + 84, y: DESK.y - 14, w: 30, h: 22 })}</g>
<ellipse class="ring" pathLength="100" id="s06-r1" cx="${TRAY[0]}" cy="${TRAY[1]}" rx="50" ry="38"/><ellipse class="ring" pathLength="100" id="s06-r2" cx="${DESK.x + 82}" cy="${DESK.y - 16}" rx="32" ry="30"/>
<path class="wall" pathLength="100" id="s06-wall" d="${shell}"/>
</svg>
<div class="sheet" id="s06-inside">${only(ctx, "drawer", ["inside"])}</div>
${card({ id: "s06-card", me: true, x: 1086, y: 304, w: 628, h: 236, date: "2 JUNE 2026", lines: REMARK, size: 45, top: true, attr: "data-layout-allow-overlap", extra: `<div class="enc" id="s06-enc" data-layout-allow-overlap>${LOCKED.join("<br>")}</div><span class="run" id="s06-run">LOCAL RUN</span>` })}
<div class="sheet front" id="s06-front">${only(ctx, "drawer", ["front", "keybow"])}</div>
<div class="lab" id="s06-lab"><span>2 JUNE 2026</span><span>FROM: YOU</span></div>
<div class="row" id="s06-a" style="top:676px"><b>LOCKED</b><i>the words</i></div>
<div class="row" id="s06-b" style="top:722px"><b>NOT LOCKED</b><i>dates, labels, names, numbers</i></div>
<div class="row two" id="s06-c" style="top:790px"><b>PLAIN TEXT, SAY THE PROJECT'S DOCS</b><i>the waiting file, the copies the agent reads</i></div>`;
  },
  motion(tl, S, T, k, seg) {
    const { $, $$ } = k, w = (x, n) => k.word(seg, x, n), shapes = "path,line,circle,ellipse,rect";
    k.fade($("#s06 .fig"), S + 0.05, 0.3);
    // the drawer, and the card above it, still in the hand
    for (const [el, at] of [["#s06-inside", 0.05], ["#s06-front", 0.2]]) {
      k.fade($(el), S + at, 0.35);
      k.draw($$(shapes, $(el)), S + at, 0.5, 0.6);
    }
    k.fade($("#s06-lab"), S + 0.9, 0.5);
    const card = $("#s06-card"), so = w("soon") - 0.05, lk = w("locked");
    k.fade(card, S + 0.1, 0.35);
    tl.fromTo(card, { y: -92 }, { y: -84, duration: so - S - 0.2, ease: "sine.inOut" }, S + 0.1);
    tl.fromTo(card, { y: -84 }, { y: 0, duration: 0.55, ease: "power2.in", immediateRender: false }, so);
    // in the house it goes from the tray to its drawer
    const go = $("#s06-go");
    tl.fromTo(go, { x: 242, y: 766 }, { x: 330, y: 640, duration: 0.3, ease: "power1.in" }, so - 0.1);
    tl.fromTo(go, { x: 330, y: 640 }, { x: 452, y: 665, duration: 0.32, ease: "power1.out", immediateRender: false }, so + 0.2);
    tl.fromTo(go, { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none" }, lk + 0.15);
    k.fade($("#s06-df"), lk + 0.05, 0.2);
    k.rise($("#s06-a"), lk - 0.05, { y: 10 });
    // the key, at home and in the keyhole
    const bow = $("#s06-front .K-keybow"), key = w("key");
    tl.fromTo(bow, { rotation: 0, svgOrigin: "1714 579" }, { rotation: 90, svgOrigin: "1714 579", duration: 0.5, ease: "power2.inOut" }, key);
    k.draw([$("#s06-kr")], key + 0.1, 0.6, 0);
    k.rise($("#s06-b"), w("machine") + 0.25, { y: 10 });
    // without it: the same card, wiped into noise
    const no = w("without") + 0.55, d = w("noise") + 0.25 - no;
    [$("#s06-card-l0"), $("#s06-card-l1")].forEach((l, i) => tl.fromTo(l, { clipPath: "inset(-10% 0% -10% 0%)" }, { clipPath: "inset(-10% 0% -10% 100%)", duration: d, ease: "none" }, no + i * 0.08));
    tl.fromTo($("#s06-enc"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: d + 0.08, ease: "none" }, no);
    k.fade($("#s06-run"), no + d, 0.3);
    tl.fromTo($("#s06-kr"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none" }, no + 0.2);
    // what stays open: the two places, in the house and in words
    const few = w("few") - 0.05, cp = w("copies");
    k.rise($("#s06-c"), few, { y: 10 });
    k.fade($("#s06-wait"), few + 0.1, 0.3);
    k.draw([$("#s06-r1")], few + 0.2, 0.5, 0);
    k.fade($("#s06-copy"), cp, 0.3);
    k.draw([$("#s06-r2")], cp + 0.1, 0.5, 0);
    // so the wall that counts is the one round your own machine
    const safe = w("safe") - 0.2;
    k.draw([$("#s06-wall")], safe, 1.2, 0);
    k.fade($("#s06-hot"), w("computer") - 0.3, 0.4);
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [{ name: "pencil", at: S + 0.1, vol: 0.16 }, { name: "page", at: ctx.word("soon"), vol: 0.22 }, { name: "seal", at: ctx.word("locked") + 0.1, vol: 0.28 }, { name: "lock", at: ctx.word("key") + 0.3, vol: 0.4 }, { name: "keys", at: ctx.word("without") + 0.5, vol: 0.14 }, { name: "tick", at: ctx.word("few"), vol: 0.22 }, { name: "tick", at: ctx.word("copies"), vol: 0.22 }];
  },
};
