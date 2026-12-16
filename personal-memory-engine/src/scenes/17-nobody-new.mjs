// 17 Nobody new, but not nobody. The yard of frame 02: the model on its cloud, and an empty plot
// where the building stood. Two slips leave through the one window. The second one runs through
// a switch, and the switch has a name.

import { css, house, homeLabel, mini, drawerFront, only } from "./_parts.mjs";
import { drawer, drawerMid, DESK, OUT, TABLE } from "../../assets/plates/src/house-geo.mjs";
import { MODEL, BLD } from "../../assets/plates/src/yard-geo.mjs";
import { SW } from "../../assets/plates/src/switch-geo.mjs";

const D = [0, 40].map((i) => drawer(i)), M0 = drawerMid(0);
export default {
  id: "17",
  css: `
${css("#s17")}
#s17 .K-light .solid { fill: var(--surface); stroke: none; }
#s17 .frieze { position: absolute; left: ${MODEL.x - 128}px; top: ${MODEL.floor - 203}px; width: 256px; text-align: center; font: 500 18px/27px "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink); }
#s17 .wire { fill: none; stroke: var(--ink2); stroke-width: 2; stroke-linecap: round; stroke-dasharray: 1 9; }
#s17 .no { position: absolute; left: 1466px; width: 36px; text-align: center; font: var(--display-w) 62px/1 var(--display); color: var(--link); }
#s17 .what { position: absolute; left: 1514px; font: italic var(--serif-w) 29px/1.2 var(--serif); color: var(--ink); white-space: nowrap; }
#s17 .set { position: absolute; left: ${SW.x}px; top: ${SW.y - 70}px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: -0.2px; color: var(--ink); white-space: nowrap; }
#s17 .big { position: absolute; font: var(--display-w) 60px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s17 .big.hot { color: var(--link); }
#s17 .ring { fill: none; stroke: var(--link); stroke-width: 3.4; stroke-dasharray: 100 110; }
`,
  html(ctx) {
    const { x, table } = MODEL;
    return `${ctx.fig(12, "WHAT STILL LEAVES, THROUGH ONE WINDOW")}
${house(ctx, "s17", { on: ["cab", "row0", "row1", "row2", "row3", "row4", "desk", "win"], hide: ["hands3"] })}
${homeLabel("s17")}
<svg class="ov" viewBox="0 0 1920 1080">${drawerFront({ id: "s17-d0", x: D[0][0], y: D[0][1], w: D[0][2], h: D[0][3] })}${drawerFront({ id: "s17-d40", me: false, x: D[1][0], y: D[1][1], w: D[1][2], h: D[1][3] })}</svg>
<div class="sheet" id="s17-yard">${only(ctx, "yard", ["ground", "cloud", "model", "plot"])}</div>
<div class="frieze" id="s17-model">THE MODEL</div>
<svg class="ov" viewBox="0 0 1920 1080">
<g id="s17-wc1"><path class="wire" d="M${OUT[0] + 22},${OUT[1] - 6}C990,690 1010,470 1096,${table - 4}"/></g>
<g id="s17-wc2"><path class="wire" d="M${OUT[0] + 24},742C960,754 1000,754 ${SW.x - 6},754"/></g>
<g id="s17-wc3"><path class="wire" d="M${SW.x + SW.w + 14},754H1390C1438,754 1450,700 1450,640V560C1450,490 1400,452 1290,${table - 8}"/></g></svg>
<div class="sheet" id="s17-sw">${ctx.plate("switch")}</div>
<svg class="ov" viewBox="0 0 1920 1080">
${mini({ id: "s17-a", me: true, x: M0[0], y: M0[1], w: 44, h: 30 })}
${mini({ id: "s17-b", x: TABLE.x + 100, y: TABLE.y - 14, w: 34, h: 24 })}
<ellipse class="ring" pathLength="100" id="s17-ring" cx="${x}" cy="414" rx="186" ry="196"/></svg>
<div class="no" id="s17-n1" style="top:212px">1</div>
<div class="what" id="s17-w1" style="top:218px">a few lines, when you ask</div>
<div class="fine" id="s17-f1" style="left:1514px;top:257px;font-size:17px;line-height:1.44">up to three from a search,<br>a page when a chat opens</div>
<div class="no" id="s17-n2" style="top:330px">2</div>
<div class="what" id="s17-w2" style="top:336px">one short note, at night</div>
<div class="fine" id="s17-f2" style="left:1514px;top:375px;font-size:17px;line-height:1.44">about 500 tokens: up to<br>three patterns, one event</div>
<div class="set" id="s17-set">IAI_MCP_REM_DISABLED=1</div>
<div class="big" id="s17-new" style="left:${(BLD.x0 + BLD.x1) / 2}px;top:690px;transform:translateX(-50%)">Nobody new.</div>
<div class="big hot" id="s17-but" style="left:1470px;top:482px">Not nobody.</div>
<div class="fine" id="s17-fine" style="left:992px;top:857px;font-size:17px">A daily version check and one model download carry none of your words.</div>`;
  },
  motion(tl, S, T, k, seg) {
    const { $, $$ } = k, w = (x, n) => k.word(seg, x, n), shapes = "path,line,circle,ellipse,rect";
    const y = $("#s17-yard"), h = $("#s17-house"), g = (c, s) => $(".K-" + c, s);
    // the yard, with nothing on the plot
    for (const [c, at, spread] of [["ground", 0.05, 0.3], ["cloud", 0.1, 0.4], ["model", 0.2, 0.7]]) {
      k.fade(g(c, y), S + at, 0.4);
      k.draw($$(shapes, g(c, y)), S + at, 0.5, spread);
    }
    k.fade($("#s17-model"), S + 0.8, 0.4);
    k.pop($("#s17-n1"), w("two") + 0.05, { from: 0.6, dur: 0.4 });
    k.pop($("#s17-n2"), w("things") + 0.1, { from: 0.6, dur: 0.4 });
    /** A slip along a line of points, at an even speed. */
    const go = (el, pts, at, dur) => {
      const d = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), sum = d.reduce((a, b) => a + b, 0);
      let t = at;
      pts.slice(1).forEach((p, i) => { const q = (dur * d[i]) / sum; tl.fromTo(el, { x: pts[i][0], y: pts[i][1] }, { x: p[0], y: p[1], duration: q, ease: "none", immediateRender: i === 0 }, t); t += q; });
    };
    // one: a few lines, from the drawer to the desk, and from there to the model
    const a = $("#s17-a"), u = w("use") - 0.1, s = w("shows") - 0.2;
    k.fade(a, u, 0.12);
    go(a, [[452, 665], [560, 640], [700, 660], [842, 752]], u, 0.8);
    tl.fromTo($("#s17-wc1"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.7, ease: "power1.inOut" }, s - 0.4);
    tl.fromTo(a, { x: 842, y: 752 }, { x: 884, y: 722, duration: 0.2, ease: "power1.in", immediateRender: false }, s);
    tl.fromTo(a, { x: 884, y: 722 }, { x: 975, y: 668, duration: 0.17, ease: "none", immediateRender: false }, s + 0.2);
    tl.fromTo(a, { x: 975, y: 668 }, { x: 1040, y: 500, duration: 0.28, ease: "none", immediateRender: false }, s + 0.37);
    tl.fromTo(a, { x: 1040, y: 500 }, { x: 1212, y: 436, duration: 0.32, ease: "power2.out", immediateRender: false }, s + 0.65);
    k.rise($("#s17-w1"), s, { y: 8 });
    k.fade($("#s17-f1"), s + 0.4, 0.5);
    k.fade($("#s17-fine"), w("cloud") - 0.1, 0.5);
    // the cloud comes forward on its word
    tl.fromTo(g("cloud", y), { opacity: 1, scale: 1, svgOrigin: "1228 560" }, { opacity: 1, scale: 1.05, svgOrigin: "1228 560", duration: 0.35, ease: "power2.out", immediateRender: false }, w("cloud") - 0.05);
    tl.fromTo(g("cloud", y), { scale: 1.05, svgOrigin: "1228 560" }, { scale: 1, svgOrigin: "1228 560", duration: 0.5, ease: "power2.inOut", immediateRender: false }, w("cloud") + 0.35);
    // two: a note at night, through the same window and the switch
    const n = w("night"), b = $("#s17-b"), t = w("note") - 0.25;
    k.fade(g("night", h), n - 0.1, 0.5);
    k.fade(g("light", h), n + 0.1, 0.4);
    for (const [c, at] of [["board", n - 0.2], ["blade", n]]) {
      k.fade(g(c, $("#s17-sw")), at, 0.25);
      k.draw($$(shapes, g(c, $("#s17-sw"))), at, 0.4, 0.3);
    }
    tl.fromTo($("#s17-wc2"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.4, ease: "none" }, n + 0.4);
    tl.fromTo($("#s17-wc3"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "none" }, n + 0.75);
    k.fade(b, n + 0.5, 0.2);
    go(b, [[600, 534], [760, 620], [884, 734], [1050, 750], [1242, 750], [1390, 754], [1436, 715], [1450, 600], [1428, 500], [1262, 440]], t, w("too") + 0.1 - t);
    k.rise($("#s17-w2"), t + 0.05, { y: 8 });
    k.fade($("#s17-f2"), t + 0.45, 0.5);
    // the switch
    const sw = w("switch"), blade = g("blade", $("#s17-sw"));
    k.typeOn($("#s17-set"), w("unless") - 0.1, 0.8);
    tl.fromTo(blade, { rotation: 0, svgOrigin: "1092 754" }, { rotation: -31, svgOrigin: "1092 754", duration: 0.4, ease: "power3.in" }, sw + 0.1);
    tl.fromTo($("#s17-wc3"), { opacity: 1 }, { opacity: 0.25, duration: 0.4, ease: "none" }, sw + 0.5);
    tl.fromTo(b, { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, sw + 0.5);
    // nobody new: the plot is empty
    const p = w("that's") - 0.1;
    k.fade(g("plot", y), p, 0.2);
    k.draw($$(shapes, g("plot", y)), p, 0.6, 0);
    k.rise($("#s17-new"), w("nobody") - 0.1, { y: 14 });
    // but there is a reader
    k.draw([$("#s17-ring")], w("isn't") - 0.1, 0.7, 0);
    k.rise($("#s17-but"), w("nobody", 1) - 0.1, { y: 14 });
  },
  sfx(ctx) {
    const S = ctx.seg.start, t = (x, o = 0) => ctx.word(x) + o;
    return [{ name: "pencil", at: S + 0.1, vol: 0.18 }, { name: "page", at: t("use"), vol: 0.18 }, { name: "page", at: t("shows"), vol: 0.22 }, { name: "page", at: t("note", -0.2), vol: 0.22 }, { name: "keys", at: t("unless"), vol: 0.22 }, { name: "lock", at: t("switch", 0.45), vol: 0.42 }, { name: "pencil", at: t("isn't", -0.1), vol: 0.2 }];
  },
};
