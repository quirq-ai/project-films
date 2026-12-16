// 08 · Zip meets the pictures. Three bars on one true scale: the film as dots, zipped, and its own
// compression, which at this scale is a hairline. It is pointed at, not enlarged. Below, eight real
// dots from the same place in two pictures in a row: zip looks for this run again and almost finds
// it. The pictures and the dots come out of the film (lab/shots.py), the sizes from lab/out.txt.

import fs from "node:fs";
import { folderCss, folderHtml, withFolder } from "./_folder.mjs";
import { N, com } from "./_numbers.mjs";

const CUT = JSON.parse(fs.readFileSync(new URL("../../lab/shown/cut.json", import.meta.url), "utf8"));
const X = 112, W = 1696, H = 58, Y = [350, 452, 554];
const zip = W / N.film.zip, own = W / N.film.times;
const A = CUT.eight.a, B = CUT.eight.b, same = A.map((a, i) => a.every((v, j) => v === B[i][j]));
const DX = 560, DW = 136, DP = 156, DY = [690, 780], DH = 72;
const GBS = (b) => (b / 1e9).toFixed(1);

export default {
  id: "08",
  css: `${folderCss("#s08")}
#s08 .b { position: absolute; left: ${X}px; height: ${H}px; transform-origin: 0 50%; box-sizing: border-box; }
#s08 .b.dots { width: ${W}px; overflow: hidden; border: 2px solid var(--ink); background: var(--ink); } #s08 .b.dots img { position: absolute; left: 0; top: 0; width: ${W - 4}px; height: ${H - 4}px; display: block; }
#s08 .b.zip, #s08 .b.own { width: ${W}px; background: var(--ink); } #s08 .b.own { background: var(--link); } /* as long as the film: the motion shortens them to data-s */
#s08 .ghost { position: absolute; left: ${X}px; width: ${W}px; height: ${H}px; box-sizing: border-box; border: 1.6px dashed color-mix(in oklab, var(--ink) 26%, var(--bg)); }
#s08 .t { position: absolute; display: flex; align-items: baseline; gap: 16px; white-space: nowrap; } #s08 .t b { font: var(--display-w) 58px/1 var(--display); color: var(--ink); } #s08 .t i { font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); } #s08 .t.a b { color: var(--link); }
#s08 .l { position: absolute; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.8px; color: var(--ink2); white-space: nowrap; }
#s08 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; } #s08 .ov path { stroke-dasharray: 100 110; }
#s08 .d { position: absolute; width: ${DW}px; height: ${DH}px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 6px; font: 600 19px/${DH - 4}px "JetBrains Mono", monospace; text-align: center; letter-spacing: -0.2px; }
#s08 .wait { position: absolute; width: ${DW}px; height: ${DH}px; box-sizing: border-box; border: 1.6px dashed color-mix(in oklab, var(--ink) 32%, var(--bg)); border-radius: 6px; }
#s08 .ring { position: absolute; width: ${DW + 12}px; height: ${DH + 12}px; box-sizing: border-box; border: 3.4px solid var(--link); border-radius: 10px; }
#s08 .h { position: absolute; left: ${X}px; white-space: nowrap; } #s08 .h b { display: block; font: var(--display-w) 42px/1 var(--display); color: var(--ink); } #s08 .h i { display: block; margin-top: 4px; font: italic var(--serif-w) 28px/1 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    const lum = (c) => 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2];
    const row = (v, r) => v.map((c, i) => `<div class="d" id="s08-d${r}${i}" style="left:${DX + i * DP}px;top:${DY[r]}px;background:rgb(${c});color:${lum(c) > 120 ? "#1c1b18" : "#f7f5f0"}">${c.join(" ")}</div>`).join("");
    const tip = X + own + 10;
    return `${ctx.fig(5, "ONE FILM, THREE SIZES, ONE SCALE")}${folderHtml("08", { on: ["words"] })}
${Y.slice(1).map((y) => `<div class="ghost" style="top:${y}px"></div>`).join("")}
<div class="b dots" id="s08-b0" style="top:${Y[0]}px"><img src="${ctx.capture("bar.jpg")}" alt=""></div>
<div class="b zip" id="s08-b1" data-s="${(1 / N.film.zip).toFixed(6)}" style="top:${Y[1]}px"></div><div class="b own" id="s08-b2" data-s="${(1 / N.film.times).toFixed(6)}" style="top:${Y[2]}px"></div>
<div class="l" id="s08-l0" style="left:${X}px;top:${Y[0] + H + 12}px">THE FILM AS DOTS: ${GBS(CUT.pictures * 6220800)} GB</div>
<div class="t" id="s08-t1" style="left:${(X + zip + 26).toFixed(0)}px;top:${Y[1]}px"><b>${N.film.zip}</b><i>times smaller</i></div>
<div class="t a" id="s08-t2" style="left:${X + 132}px;top:${Y[2]}px"><b>${N.film.times}</b><i>times smaller</i></div>
<div class="l" id="s08-n1" style="left:${X}px;top:${Y[1] + H + 12}px">ZIPPED</div><div class="l" id="s08-n2" style="left:${X}px;top:${Y[2] + H + 12}px">ITS OWN COMPRESSION</div>
<svg class="ov" viewBox="0 0 1920 1080"><path pathLength="100" id="s08-pt" d="M${X + 116} ${Y[2] + H / 2}H${tip.toFixed(1)}m16 -11l-16 11l16 11"/></svg>
<div class="l" id="s08-l1" style="right:112px;top:${Y[1] + H + 12}px">PROGRAMS THAT LOOK FURTHER BACK REACH ${Math.round(N.film.others)}. ${N.cut}</div>
<div class="h" id="s08-h0" style="top:${DY[0] - 2}px"><b>Eight dots in a row</b><i>in picture ${com(CUT.eight.picture)}, from the cat's eye</i></div>
<div class="h" id="s08-h1" style="top:${DY[1] - 2}px"><b>The same eight dots</b><i>one picture later</i></div>
${DY.map((y) => A.map((_, i) => `<div class="wait" style="left:${DX + i * DP}px;top:${y}px"></div>`).join("")).join("")}
${row(A, 0)}${row(B, 1)}
${same.map((s, i) => (s ? "" : `<div class="ring" style="left:${DX + i * DP - 6}px;top:${DY[1] - 6}px"></div>`)).join("")}
<div class="l" id="s08-l2" style="left:${DX}px;top:${DY[1] + DH + 15}px">EACH DOT IS THREE NUMBERS: RED, GREEN, BLUE. RINGED: NOT AN EXACT COPY</div>`;
  },
  motion: withFolder("08", function (tl, S, T, k, seg, el, F) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const show = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    F.dots();
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    show($$(".ghost"), S + 0.1, 0.4);
    show($$(".wait"), S + 0.3, 0.5);
    // the film as dots
    tl.fromTo($("#s08-b0"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power2.inOut" }, S + 0.1);
    ["#s08-l0", "#s08-n1", "#s08-n2"].forEach((e, i) => show($(e), S + 0.5 + i * 0.25));
    F.off("words", w("Not") - 0.1);
    F.on("film", w("pictures") - 0.1);
    // zipped: the bar starts as long as the film, and stops at its real length
    const shrink = (id, at, dur) => { const b = $(id); show(b, at - 0.25, 0.2); tl.fromTo(b, { scaleX: 1 }, { scaleX: Number(b.dataset.s), duration: dur, ease: "power3.inOut" }, at); };
    shrink("#s08-b1", w("makes") - 0.1, 1.0);
    k.rise($("#s08-t1"), w("few") - 0.1, { y: 12, dur: 0.45 });
    show($("#s08-l1"), w("times"));
    // its own compression: the same start, and where that one stops
    shrink("#s08-b2", w("smaller") + 0.2, 0.9);
    k.draw([$("#s08-pt")], w("hundreds") - 0.05, 0.4, 0);
    k.rise($("#s08-t2"), w("hundreds") - 0.05, { y: 12, dur: 0.45 });
    // exact copies: the run of dots, and the same place one picture later
    show($("#s08-h0"), w("needs") - 0.2);
    show($("#s08-h1"), w("exact") + 0.1);
    for (let i = 0; i < 8; i++) { show($(`#s08-d0${i}`), w("needs") + i * 0.07, 0.14); show($(`#s08-d1${i}`), w("copies") - 0.1 + i * 0.07, 0.14); }
    show($("#s08-l2"), w("copies") + 0.4);
    $$(".ring").forEach((r, i) => k.pop(r, w("rarely") - 0.15 + i * 0.09, { from: 1.25, dur: 0.25, ease: "power2.out" }));
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 },
      { name: "whoosh", at: ctx.word("makes"), vol: 0.14 },
      { name: "whoosh", at: ctx.word("smaller") + 0.25, vol: 0.14 },
      { name: "tick", at: ctx.word("hundreds"), vol: 0.18 },
      { name: "keys", at: ctx.word("needs"), vol: 0.16 },
      { name: "tick", at: ctx.word("rarely"), vol: 0.16 },
    ];
  },
};
