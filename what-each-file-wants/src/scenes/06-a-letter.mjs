// 06 · A letter does not. The same photo setting on the words. The file's second line stands large
// at the top; its letters are numbers, so the whole file can be laid out as greys, one dot a
// letter. Through JPEG the greys look untouched. Read as letters again, nine in ten are wrong:
// the line that came back lands under the one that was written (lab/shown/line.json, lab step 3).

import fs from "node:fs";
import { folderCss, folderHtml, withFolder } from "./_folder.mjs";
import { N, com } from "./_numbers.mjs";

const { wrote, read } = JSON.parse(fs.readFileSync(new URL("../../lab/shown/line.json", import.meta.url), "utf8"));
const X = 118, CW = 38.3, Y1 = 362, Y2 = 468, PY = 580, P1 = 120, P2 = 520, PW = 304;
const K1 = 930, K2 = 1126, KS = 130;

export default {
  id: "06",
  css: `${folderCss("#s06")}
#s06 .lb { position: absolute; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 2.6px; color: var(--ink2); white-space: nowrap; }
#s06 .rw { position: absolute; left: ${X}px; height: 70px; display: flex; font: 400 62px/70px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
#s06 .rw span { display: block; width: ${CW}px; height: 70px; text-align: center; white-space: pre; }
#s06 .rw .x { color: var(--link); }
#s06 .rw .n::before { content: ""; display: inline-block; width: 22px; height: 38px; border: 2.4px solid var(--link); border-radius: 2px; vertical-align: -5px; }
#s06 .slots { position: absolute; left: ${X}px; top: ${Y2 + 60}px; height: 3px; width: ${(CW * wrote.length).toFixed(0)}px; background: repeating-linear-gradient(90deg, color-mix(in oklab, var(--ink) 38%, var(--bg)) 0 ${CW - 9}px, transparent ${CW - 9}px ${CW}px); }
#s06 .pic { position: absolute; top: ${PY}px; width: ${PW}px; height: ${PW + 2}px; background: var(--surface); outline: 1.6px solid var(--ink); outline-offset: 3px; }
#s06 .pic img { width: ${PW}px; height: ${PW + 2}px; display: block; image-rendering: pixelated; }
#s06 .zoom { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
#s06 .zoom path, #s06 .zoom rect { stroke-dasharray: 100 110; }
#s06 .zoom .k { stroke: var(--ink2); stroke-width: 2; }
#s06 .same { position: absolute; font: italic var(--serif-w) 33px/1.1 var(--serif); color: var(--link); white-space: nowrap; }
#s06 .sq { position: absolute; top: ${PY + 8}px; width: ${KS}px; height: ${KS}px; }
#s06 .kl { position: absolute; top: ${PY + KS + 24}px; width: ${KS}px; text-align: center; white-space: nowrap; }
#s06 .kl b { display: block; font: 500 84px/1 "JetBrains Mono", monospace; color: var(--ink); } #s06 .kl .c { color: var(--link); }
#s06 .kl i { display: block; margin-top: 10px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); font-style: normal; }
#s06 .num { position: absolute; left: 1366px; top: ${PY + 2}px; font: var(--display-w) 190px/0.9 var(--display); color: var(--ink); letter-spacing: -0.01em; white-space: nowrap; }
#s06 .num small { font-size: 104px; margin-left: 6px; }
#s06 .nt { position: absolute; left: 1372px; top: ${PY + 196}px; font: var(--display-w) 46px/1.12 var(--display); color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    const e = ctx.esc, p = `pathLength="100"`;
    const back = read.map((v, i) => (v >= 32 && v < 127 ? `<span class="${String.fromCharCode(v) === wrote[i] ? "" : "x"}">${e(String.fromCharCode(v))}</span>` : `<span class="x n"></span>`)).join("");
    const sq = (id, x, g) => `<div class="sq" id="s06-${id}" style="left:${x}px;background:rgb(${g},${g},${g})"></div>`;
    return `${ctx.fig(3, "A PHOTO'S SETTING ON THE WORDS · JPEG, QUALITY 85")}${folderHtml("06", { on: ["words"] })}
<div class="lb" id="s06-l1" style="left:${P1}px;top:342px">ONE LINE, AS WRITTEN</div>
<div class="rw" id="s06-w" style="top:${Y1}px">${[...wrote].map((c) => `<span>${e(c)}</span>`).join("")}</div>
<div class="lb" id="s06-l2" style="left:${P1}px;top:450px">AS IT COMES BACK</div>
<div class="slots" id="s06-slots"></div>
<div class="rw" id="s06-r" style="top:${Y2}px">${back}</div>
<svg class="zoom" viewBox="0 0 1920 1080"><path ${p} id="s06-z1" d="M${X + 4} ${Y1 + 78}L${P1 + 4} ${PY - 5}"/><path ${p} id="s06-z2" d="M${(X + CW * wrote.length).toFixed(0)} ${Y1 + 78}L${P1 + 2 * (2 + wrote.length)} ${PY - 5}"/>
<path ${p} id="s06-ar" d="M${P1 + PW + 18} ${PY + PW / 2}H${P2 - 18}M${P2 - 34} ${PY + PW / 2 - 11}L${P2 - 18} ${PY + PW / 2}L${P2 - 34} ${PY + PW / 2 + 11}"/>
<rect ${p} class="k" id="s06-k1" x="${K1 - 5}" y="${PY + 3}" width="${KS + 10}" height="${KS + 10}"/><rect ${p} class="k" id="s06-k2" x="${K2 - 5}" y="${PY + 3}" width="${KS + 10}" height="${KS + 10}"/>
<path ${p} id="s06-ka" d="M${K1 + KS + 14} ${PY + 8 + KS / 2}H${K2 - 14}M${K2 - 26} ${PY + KS / 2 - 1}L${K2 - 14} ${PY + 8 + KS / 2}L${K2 - 26} ${PY + KS / 2 + 17}"/></svg>
<div class="lb" id="s06-l3" style="left:${P1}px;top:554px">ALL THE WORDS AS GREYS, ONE DOT A LETTER</div>
<div class="pic" id="s06-p1" style="left:${P1}px"><img src="${ctx.capture("words-before.png")}" alt=""></div>
<div class="pic" id="s06-p2" style="left:${P2}px"><img src="${ctx.capture("words-after.png")}" alt=""></div>
${sq("b", K1, 98)}${sq("c", K2, 99)}
<div class="kl" id="s06-kb" style="left:${K1}px"><b>b</b><i data-layout-allow-overlap>98</i></div><div class="kl" id="s06-kc" style="left:${K2}px"><b class="c">c</b><i data-layout-allow-overlap>99</i></div>
<div class="lb" id="s06-l4" style="left:${K1 - 4}px;top:554px">A DOT, ONE STEP OFF</div>
<div class="num" id="s06-num"><span id="s06-n">${N.words.wrong}</span><small>%</small></div>
<div class="nt" id="s06-nt">of ${com(N.words.bytes)} letters<br>come back wrong</div>`;
  },
  motion: withFolder("06", function (tl, S, T, k, seg, el, F) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const show = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    const hide = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, at);
    F.dots();
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // the line, and the empty place under it
    show([$("#s06-l1"), $("#s06-l2")], S + 0.1);
    show($$("#s06-w span"), S + 0.08, 0.1);
    tl.fromTo($("#s06-w"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.8, ease: "power1.inOut" }, S + 0.08);
    show($("#s06-slots"), S + 0.35, 0.5);
    // the empty frames wait; then every letter of the file becomes one grey dot
    show($("#s06-p1"), S + 0.2, 0.3);
    show($("#s06-p2"), S + 0.35, 0.3);
    k.draw([$("#s06-k1"), $("#s06-k2")], S + 0.4, 0.6, 0.2);
    k.draw([$("#s06-z1"), $("#s06-z2")], w("do") - 0.1, 0.5, 0.1);
    tl.fromTo($("#s06-p1 img"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.95, ease: "power1.inOut" }, w("same") - 0.05);
    // a dot a little: through the photo's compression, and it looks the same
    hide([$("#s06-z1"), $("#s06-z2")], w("Change") - 0.45, 0.25);
    show($("#s06-l3"), w("Change") - 0.2, 0.3);
    k.draw([$("#s06-ar")], w("Change") - 0.1, 0.5, 0);
    tl.fromTo($("#s06-p2 img"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.9, ease: "power1.inOut" }, w("dot") - 0.1);
    // a letter a little
    show($("#s06-l4"), w("Change", 1) - 0.3, 0.3);
    show($("#s06-b"), w("Change", 1) - 0.15, 0.25);
    show($("#s06-kb"), w("b") - 0.1, 0.2);
    k.draw([$("#s06-ka")], w("becomes") - 0.1, 0.35, 0);
    show($("#s06-c"), w("becomes") + 0.1, 0.25);
    k.pop($("#s06-kc"), w("c") - 0.1, { from: 0.7, dur: 0.4 });
    // the line that came back
    const n = w("Nine") - 0.1;
    tl.fromTo($("#s06-slots"), { clipPath: "inset(0 0 0 0%)" }, { clipPath: "inset(0 0 0 100%)", duration: 1.5, ease: "none", immediateRender: false }, n);
    tl.fromTo($$("#s06-r span"), { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out", stagger: 0.034 }, n);
    show($("#s06-num"), w("Nine") + 0.3, 0.25);
    k.countUp($("#s06-n"), w("Nine") + 0.3, 1.2, 0, Number($("#s06-n").textContent), (v) => v.toFixed(1));
    k.rise($("#s06-nt"), w("letters") + 0.1, { y: 12, dur: 0.45 });
  }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.1, vol: 0.18 },
      { name: "tick", at: ctx.word("c") - 0.05, vol: 0.2 },
      { name: "keys", at: ctx.word("Nine"), vol: 0.24 },
      { name: "seal", at: ctx.word("wrong"), vol: 0.2 },
    ];
  },
};
