// 21 · The harmful three are not. The five numbers leave the source view, where 20 put them, and sort
// themselves into a table: marked or not, harm or none. They fill two cells on the diagonal and
// nothing else (lab 7: putting 1 and 2 right changes no pixel; 3, 4 and 5 are in 19). The reasons are
// the film's two drawings: the rule book calls it a mistake, the cabinet only has a ready answer.

import { SX, sourceY } from "./_opened.mjs";
import { disc, discCss } from "./_page.mjs";
import { BOOK, DRAWER, iconCss } from "./_icons.mjs";

const X = [520, 1160, 1800], Y = [294, 576, 858], D = 124; // the table's lines, and a number's size
const mid = (a, i) => (a[i] + a[i + 1]) / 2;
const PLACE = { 1: [mid(X, 0) - 112, mid(Y, 0)], 2: [mid(X, 0) + 112, mid(Y, 0)], 3: [mid(X, 1) - 190, mid(Y, 1)], 4: [mid(X, 1), mid(Y, 1)], 5: [mid(X, 1) + 190, mid(Y, 1)] };
const NAME = { 1: "heading", 2: "crossing", 3: "price", 4: "email", 5: "sold out" };

export default {
  id: "21",
  css: `
${discCss("#s21")}${iconCss("#s21")}
#s21 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--con); stroke-width: 2; }
#s21 .ov path { stroke-dasharray: 100 110; }
#s21 .ce { position: absolute; background: color-mix(in oklab, var(--link) 13%, transparent); box-shadow: inset 0 0 0 3px var(--link); }
#s21 .co { position: absolute; top: ${Y[0] - 70}px; text-align: center; font: var(--display-w) 58px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s21 .ro { position: absolute; left: 122px; font: var(--display-w) 58px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s21 .ic { position: absolute; left: 122px; width: 150px; height: 126px; }
#s21 .wy { position: absolute; left: 296px; font: italic var(--serif-w) 34px/1.12 var(--serif); color: var(--ink2); white-space: nowrap; }
#s21 .nm { position: absolute; width: 190px; text-align: center; font: 500 22px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s21 .no { position: absolute; text-align: center; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--muted); }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    const cell = (id, c, r) => `<div class="ce" id="s21-${id}" style="left:${X[c] + 8}px;top:${Y[r] + 8}px;width:${X[c + 1] - X[c] - 16}px;height:${Y[r + 1] - Y[r] - 16}px"></div>`;
    const none = (id, c, r) => `<div class="no" id="s21-${id}" style="left:${X[c]}px;width:${X[c + 1] - X[c]}px;top:${mid(Y, r) - 22}px">none</div>`;
    const five = [1, 2, 3, 4, 5].map((n) => `<div id="s21-g${n}" style="position:absolute;left:${PLACE[n][0]}px;top:${PLACE[n][1] - 14}px;width:0;height:0" data-x="${(SX - PLACE[n][0]).toFixed(1)}" data-y="${(sourceY(n) - PLACE[n][1] + 14).toFixed(1)}" data-k="${((48 * 0.86) / D).toFixed(4)}">${disc(n, `s21-d${n}`, 0, 0, D, n < 3)}</div><div class="nm" id="s21-m${n}" style="left:${PLACE[n][0] - 95}px;top:${PLACE[n][1] + 66}px">${NAME[n]}</div>`).join("");
    return `${ctx.fig(ctx.seg.fig, "THE FIVE, SORTED")}
${cell("c1", 0, 0)}${cell("c2", 1, 1)}
<svg class="ov" viewBox="0 0 1920 1080"><path ${p} d="M${X[1]} ${Y[0] - 70}V${Y[2]}"/><path ${p} d="M122 ${Y[1]}H${X[2]}"/><path ${p} d="M122 ${Y[0]}H${X[2]}"/><path ${p} d="M${X[0]} ${Y[0] - 70}V${Y[2]}"/><path ${p} d="M122 ${Y[2]}H${X[2]}"/></svg>
<div class="co" id="s21-h0" style="left:${X[0]}px;width:${X[1] - X[0]}px">did no harm</div><div class="co" id="s21-h1" style="left:${X[1]}px;width:${X[2] - X[1]}px">did harm</div>
<div class="ro" id="s21-r0" style="top:${Y[0] + 34}px">marked in red</div><div class="ro" id="s21-r1" style="top:${Y[1] + 34}px">not marked</div>
<svg class="ic" id="s21-i0" viewBox="0 0 250 210" style="top:${Y[0] + 118}px">${BOOK}</svg><svg class="ic" id="s21-i1" viewBox="0 0 250 210" style="top:${Y[1] + 118}px">${DRAWER}</svg>
<div class="wy" id="s21-w0" style="top:${Y[0] + 146}px">counts as<br>a mistake</div><div class="wy" id="s21-w1" style="top:${Y[1] + 146}px">only<br>a default</div>
${none("n0", 1, 0)}${none("n1", 0, 1)}
${five}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // the numbers start where the last frame left them
    const go = (n, at) => {
      const g = $("#s21-g" + n), d = g.dataset;
      tl.fromTo(g, { x: +d.x, y: +d.y, scale: +d.k }, { x: 0, y: 0, scale: 1, duration: 0.6, ease: "power3.inOut" }, at);
      k.rise($("#s21-m" + n), at + 0.5, { y: 8, dur: 0.3 });
    };
    k.draw($$(".ov path"), S + 0.05, 0.6, 0.5);
    k.rise($("#s21-r0"), S + 0.25, { y: 12, dur: 0.4 });
    k.rise([$("#s21-h0"), $("#s21-h1")], S + 0.35, { y: 12, dur: 0.4, stagger: 0.1 });
    go(1, w("two") - 0.2);
    go(2, w("two") - 0.1);
    const lit = (s, at) => tl.fromTo($(s), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, at);
    lit("#s21-c1", w("harm") - 0.1);
    const t = w("three") - 0.15;
    for (const n of [3, 4, 5]) go(n, t + (n - 3) * 0.12);
    k.rise($("#s21-r1"), t + 0.4, { y: 12, dur: 0.4 }); // 4 stands in its way until then
    lit("#s21-c2", w("marked") - 0.1);
    k.fade([$("#s21-n0"), $("#s21-n1")], w("marked") + 0.35, 0.35);
    // why
    const d = w("default") - 0.15, m = w("count") - 0.05;
    k.draw($$("#s21-i1 path"), d, 0.45, 0.35);
    k.rise($("#s21-w1"), d + 0.1, { y: 10, dur: 0.4 });
    k.draw($$("#s21-i0 path"), w("count") - 0.15, 0.45, 0.35);
    k.rise($("#s21-w0"), m, { y: 10, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("two") + 0.4, vol: 0.18 },
      { name: "tick", at: ctx.word("three") + 0.5, vol: 0.18 },
      { name: "seal", at: ctx.word("marked"), vol: 0.2 },
      { name: "pencil", at: ctx.word("default"), vol: 0.14 },
    ];
  },
};
