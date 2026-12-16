// 14 Then life changes. The street of the opening comes back, at the school end: the walk is
// over, the bus takes her. Below it the new sentence is typed beside the old one, and in the
// house it gets a drawer of its own. Then a rack with two places, both empty: which comes first?

import { css, house, homeLabel, typed, mini, drawerFront, group, head } from "./_parts.mjs";
import { rack, pair, asked, rackCss, PLACE } from "./_rack.mjs";
import { drawer, drawerMid, TRAY } from "../../assets/plates/src/house-geo.mjs";
import { WAIT, CARD } from "../../assets/plates/src/rack-geo.mjs";

const D = [0, 40].map((i) => drawer(i)), M = [0, 40].map((i) => drawerMid(i)), G0 = 598;
export default {
  id: "14",
  css: `
${css("#s14")}
${rackCss("#s14")}
#s14 .solid { fill: var(--bg); }
#s14 .pave { fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; } #s14 .kerb { fill: none; stroke: var(--ink2); stroke-width: 1.2; stroke-linecap: round; }
#s14 .way { fill: none; stroke: var(--link); stroke-width: 5; stroke-linecap: round; stroke-dasharray: 0.1 13; }
#s14 .ring { fill: none; stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; } #s14 .ring.ink { stroke: var(--ink); }
#s14 .huh { position: absolute; left: ${PLACE[0][0]}px; top: ${PLACE[0][1] + 15}px; width: ${CARD.w}px; text-align: center; font: var(--display-w) 96px/1 var(--display); color: var(--link); }
`,
  html(ctx) {
    const kerb = [];
    for (let x = 1012; x < 1800; x += 46) kerb.push(`M${x},${G0 + 1}l-4,9`);
    const old = WAIT.old[0] + CARD.w / 2, neu = WAIT.new[0] + CARD.w / 2, yb = WAIT.old[1] + CARD.h;
    return `${ctx.fig(9, "TWO SENTENCES THAT DISAGREE")}
${house(ctx, "s14", { on: ["door", "tray", "cab", "row0", "row1", "row2", "row3", "row4"], hide: ["night", "light", "hands3"], under: { tray: `<g id="s14-drop">${mini({ x: TRAY[0], y: TRAY[1] - 6, w: 44, h: 30 })}</g>` } })}
${homeLabel("s14")}
<svg class="ov" viewBox="0 0 1920 1080">${drawerFront({ id: "s14-d0", x: D[0][0], y: D[0][1], w: D[0][2], h: D[0][3] })}
<g id="s14-dn">${drawerFront({ id: "s14-d40", me: false, x: D[1][0], y: D[1][1], w: D[1][2], h: D[1][3] })}</g>
${mini({ id: "s14-go", x: M[1][0], y: M[1][1], w: 44, h: 30 })}
<ellipse class="ring" pathLength="100" id="s14-r0" cx="${M[0][0]}" cy="${M[0][1]}" rx="27" ry="26"/><ellipse class="ring ink" pathLength="100" id="s14-r1" cx="${M[1][0]}" cy="${M[1][1]}" rx="27" ry="26"/></svg>
<div id="s14-street"><svg class="ov plate-svg" viewBox="0 0 1920 1080" fill="none" stroke="currentColor">
<path class="pave" pathLength="100" id="s14-pave" d="M1000,${G0}H1806"/><path class="kerb" pathLength="100" id="s14-kerb" d="${kerb.join("")}M1000,${G0 + 10}H1806"/>
<g id="s14-school" transform="translate(0,-240)">${group(ctx, "street", "school")}</g></svg>
<svg class="ov" viewBox="0 0 1920 1080" fill="none" stroke="currentColor"><g id="s14-wayclip"><path class="way" d="M1046,${G0 + 25}H1593"/></g>
<g id="s14-adult" transform="translate(1046,${G0})">${group(ctx, "street", "legsA2")}${group(ctx, "street", "adult")}</g>
<g id="s14-child" transform="translate(1017,${G0})">${group(ctx, "street", "legsC2")}${group(ctx, "street", "child")}</g>
<g id="s14-bus">${group(ctx, "bus", "bus")}${group(ctx, "bus", "kid")}${group(ctx, "bus", "w1")}${group(ctx, "bus", "w2")}</g></svg></div>
<div id="s14-later">${rack(ctx, "s14")}
${asked("s14", "AGAIN:")}
<div class="huh" id="s14-huh">?</div></div>
${typed(pair("s14", WAIT.old, WAIT.new), "s14-new")}
<svg class="ov" viewBox="0 0 1920 1080"><path class="go one" pathLength="100" id="s14-a0" d="M1300,848H${old}V${yb + 12}"/><path class="go one" pathLength="100" id="s14-a0h" d="${head(old, yb + 9, -90)}"/>
<path class="go one" pathLength="100" id="s14-a1" d="M1506,848H${neu}V${yb + 12}"/><path class="go one" pathLength="100" id="s14-a1h" d="${head(neu, yb + 9, -90)}"/></svg>
<div class="say" id="s14-dis" style="left:1403px;top:828px;transform:translateX(-50%)">they disagree</div>`;
  },
  motion(tl, S, T, k, seg) {
    const { $, $$ } = k, w = (x, n) => k.word(seg, x, n), shapes = "path,line,circle,ellipse,rect";
    // the street, at the school end; two people on the way
    k.draw([$("#s14-pave")], S + 0.05, 0.7, 0);
    k.draw([$("#s14-kerb")], S + 0.2, 0.7, 0);
    k.fade($("#s14-school"), S + 0.1, 0.9); // its walls are solid: slowly, or they show before their lines
    k.draw($$(shapes, $("#s14-school")), S + 0.1, 0.5, 0.9);
    k.fade([$("#s14-adult"), $("#s14-child")], S + 0.15, 0.35);
    tl.fromTo($("#s14-wayclip"), { clipPath: "inset(-20px 100% -20px 0%)" }, { clipPath: "inset(-20px 0% -20px 0%)", duration: 0.7, ease: "power1.inOut" }, S + 0.25);
    // the old sentence, and a place for the new one
    k.rise($("#s14-old"), S + 0.2, { y: 14, dur: 0.5 });
    k.rise($("#s14-new"), S + 0.4, { y: 14, dur: 0.5 });
    const c = w("changes") + 0.15;
    tl.fromTo([$("#s14-child"), $("#s14-wayclip")], { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, c);
    // the bus
    const b0 = w("she") - 0.75, b1 = w("now") + 0.9, bus = $("#s14-bus");
    k.fade(bus, b0, 0.3);
    tl.fromTo(bus, { x: 1120, y: 598 }, { x: 1262, y: 598, duration: b1 - b0, ease: "power1.inOut" }, b0);
    for (const [g, o] of [["w1", "-72 -16"], ["w2", "76 -16"]]) tl.fromTo($(".K-" + g, bus), { rotation: 0, svgOrigin: o }, { rotation: 508, svgOrigin: o, duration: b1 - b0, ease: "power1.inOut" }, b0);
    // typed as it is said
    const l0 = $("#s14-new-l0"), l1 = $("#s14-new-l1"), cur = $("#s14-new-l0-c"), cur1 = $("#s14-new-l1-c"); // a cursor in each line, right behind its letters
    const a0 = w("she") - 0.05, e0 = w("now") + 0.3, a1 = w("nine") - 0.05, e1 = w("fine") + 0.35;
    tl.fromTo(cur, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, S + 0.8);
    for (let i = 0; i < 2; i++) {
      tl.fromTo(cur, { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", immediateRender: false }, S + 1.3 + i * 0.8);
      tl.fromTo(cur, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", immediateRender: false }, S + 1.7 + i * 0.8);
    }
    k.typeOn(l0, a0, e0 - a0);
    k.typeOn(l1, a1, e1 - a1);
    tl.fromTo(cur, { opacity: 1 }, { opacity: 0, duration: 0.02, ease: "none", immediateRender: false }, a1);
    tl.fromTo(cur1, { opacity: 0 }, { opacity: 1, duration: 0.02, ease: "none" }, a1);
    tl.fromTo(cur1, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, e1 + 0.4);
    // in the house: through the door, then into a drawer of its own; the old one stays
    const d = e1 + 0.1, n = w("overwritten") - 0.3, go = $("#s14-go"), drop = $("#s14-drop");
    k.fade(drop, d, 0.1);
    tl.fromTo(drop, { y: -24 }, { y: 0, duration: 0.3, ease: "power2.in" }, d);
    tl.fromTo(drop, { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", immediateRender: false }, n);
    k.fade(go, n, 0.08);
    tl.fromTo(go, { x: 242, y: 774 }, { x: 380, y: 700, duration: 0.3, ease: "power1.in" }, n);
    tl.fromTo(go, { x: 380, y: 700 }, { x: 596, y: 789.5, duration: 0.4, ease: "power1.out", immediateRender: false }, n + 0.3);
    tl.fromTo(go, { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, n + 0.72);
    k.fade($("#s14-dn"), n + 0.65, 0.2);
    const two = w("two") - 0.05;
    k.draw([$("#s14-r0")], two, 0.5, 0);
    k.draw([$("#s14-r1")], two + 0.2, 0.5, 0);
    // they disagree
    const g = w("disagree") - 0.15;
    k.fade($("#s14-dis"), g, 0.3);
    for (const i of ["0", "1"]) { k.draw([$("#s14-a" + i)], g + 0.05, 0.4, 0); k.draw([$(`#s14-a${i}h`)], g + 0.42, 0.15, 0); }
    // two places, and the same question again
    const r = w("which") - 0.25;
    tl.fromTo($("#s14-street"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none" }, r - 0.1);
    k.fade($("#s14-rack .K-big"), r + 0.15, 0.25);
    k.draw($$(shapes, $("#s14-rack")), r + 0.15, 0.4, 0.4);
    k.fade([$("#s14-p1"), $("#s14-p2"), $("#s14-slot1"), $("#s14-slot2")], r + 0.45, 0.3);
    k.rise([$("#s14-q"), $("#s14-when")], r + 0.25, { y: 10, dur: 0.4 });
    k.pop($("#s14-huh"), w("first") - 0.15, { from: 0.6, dur: 0.5 });
  },
  sfx(ctx) {
    const S = ctx.seg.start, t = (x, o = 0) => ctx.word(x) + o;
    return [{ name: "pencil", at: S + 0.15, vol: 0.18 }, { name: "keys", at: t("she"), vol: 0.28 }, { name: "keys", at: t("nine"), vol: 0.26 }, { name: "page", at: t("overwritten", -0.3), vol: 0.22 }, { name: "seal", at: t("overwritten", 0.4), vol: 0.2 }, { name: "pencil", at: t("which"), vol: 0.2 }];
  },
};
