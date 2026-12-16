// 17 · Where mistakes are caught. The same building; the mistake is stopped at the step that made
// it. Below, Blink's files at release 160.0.8195.19, one square to a thousand: 218,398 files, 194,893
// of them in web_tests (counted from the repository's file list, FACTS.md). Then what one of them
// is, with our own card as the test (lab/out.txt, part 9): the page after the click, the picture it
// should become, and 0 of 1,920,000 dots between them.

import { act } from "./_act.mjs";
import { TOP, allRooms, marks, marksCss } from "./16-mistake.mjs";
import { shopCss, world } from "./_shop.mjs";

const p = "s17";
const N = 218, TESTS = 195, SQ = 28, GAP = 34, FX = 120, FY = 478;
const cell = (i) => `M${FX + Math.floor(i / 10) * GAP} ${FY + (i % 10) * GAP}h${SQ}v${SQ}h${-SQ}z`;
const columns = (n) => Array.from({ length: Math.ceil(n / 10) }, (_, c) => Array.from({ length: Math.min(10, n - c * 10) }, (_, r) => cell(c * 10 + r)).join(""));
export default {
  id: "17",
  css: `${shopCss("#s17", { scale: 0.28 })}${marksCss("#s17")}
#s17 .lens { position: absolute; left: ${965 - 42}px; top: ${370 - 42}px; width: 84px; height: 84px; box-sizing: border-box; border: 4.4px solid var(--ink); border-radius: 50%; }
#s17 .field { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink2); stroke-width: 1.6; }
#s17 .field .f { fill: color-mix(in oklab, var(--ink) 80%, var(--bg)); stroke: none; }
#s17 .unit { position: absolute; left: 120px; top: 834px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s17 .n { position: absolute; top: 470px; white-space: nowrap; color: var(--ink); }
#s17 .n b { display: block; font: var(--display-w) 118px/1 var(--display); font-variant-numeric: tabular-nums; }
#s17 .n i { display: block; margin-top: 4px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); }
#s17 .shot { position: absolute; top: 672px; width: 200px; height: 150px; background: #fff; outline: 2px solid var(--ink); outline-offset: 5px; overflow: hidden; }
#s17 .shot img { width: 200px; display: block; }
#s17 .says { position: absolute; top: 838px; font: italic var(--serif-w) 30px/1.15 var(--serif); color: var(--ink); white-space: nowrap; }
#s17 .eq { position: absolute; left: 1162px; top: 704px; font: var(--display-w) 84px/1 var(--display); color: var(--ink); }
#s17 .zero { position: absolute; left: 1508px; top: 660px; color: var(--ink); white-space: nowrap; }
#s17 .zero b { display: block; font: var(--display-w) 104px/1 var(--display); }
#s17 .zero i { display: block; font: italic var(--serif-w) 30px/1.16 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    const g = (cls, list) => `<g class="${cls}">${list.map((d) => `<path d="${d}"/>`).join("")}</g>`;
    const shot = (id, x) => `<div class="shot" id="${id}" style="left:${x}px"><img src="${ctx.capture("open.png")}" alt=""></div>`;
    return `${ctx.fig(11, "BLINK'S FILES, COUNTED AT RELEASE 160, DECEMBER 2026")}
${world(ctx, p, { rooms: allRooms(ctx, p), views: { all: TOP }, at: "all", names: ["style", "layout", "paint"], bare: true, roof: true })}
${marks(p)}<div class="lens" id="s17-lens"></div>
<svg class="field">${g("o", columns(N))}${g("f", columns(TESTS))}</svg>
<div class="unit" id="s17-unit">1 SQUARE = 1,000 FILES</div>
<div class="n" id="s17-n1" style="left:930px"><b data-layout-allow-overlap>218,398</b><i data-layout-allow-overlap>files in Blink</i></div>
<div class="n" id="s17-n2" style="left:1390px"><b data-layout-allow-overlap>194,893</b><i data-layout-allow-overlap>of them for its tests</i></div>
${shot("s17-test1", 936)}<div class="says" id="s17-cap1" style="left:930px">a page</div><div class="eq" id="s17-eq">=</div>
${shot("s17-test2", 1236)}<div class="says" id="s17-cap2" style="left:1230px">what it should become</div>
<div class="zero" id="s17-z"><b>0</b><i>of 1,920,000 dots differ:<br>our card as a test</i></div>`;
  },
  motion: act(({ S, k, w, $, $$, tw, veil }) => {
    const hold = (s, a) => tw(s, a, a, S, 0.05, "none");
    hold(".brs span", { opacity: 0 });
    tw($(".fig"), { opacity: 0 }, { opacity: 1 }, S, 0.3, "none");
    // the mistake is caught where it is made
    k.pop($("#s17-lens"), w("hunts") - 0.1, { from: 1.9, dur: 0.5, ease: "power3.out" });
    tw("#s17-x2, #s17-x3, #s17-w1, #s17-w2", { opacity: 1 }, { opacity: 0 }, w("early") - 0.1, 0.35, "none");
    // the files, and how many of them are tests
    tw(".field .o path", { opacity: 0 }, { opacity: 1 }, S + 0.15, 0.3, "none", { stagger: 0.06 });
    tw($("#s17-unit"), { opacity: 0 }, { opacity: 1 }, w("over") - 0.2, 0.4, "none");
    k.rise($("#s17-n1"), w("hundred") - 0.3, { y: 14, dur: 0.5 });
    tw(".field .f path", { opacity: 0 }, { opacity: 1 }, w("nearly") - 0.05, 0.25, "none", { stagger: 0.055 });
    k.rise($("#s17-n2"), w("nine") - 0.15, { y: 14, dur: 0.5 });
    // one of them: a page, and what it should become
    tw("#s17-x1, #s17-lens", { opacity: 1 }, { opacity: 0 }, w("tests") - 0.1, 0.3, "none", { immediateRender: false });
    ["style", "layout", "paint", "far"].forEach((r) => veil(r, 0, 0.66, w("a") - 0.15, 0.3));
    k.pop($("#s17-test1"), w("page") - 0.15, { from: 0.9, dur: 0.45 });
    k.rise($("#s17-cap1"), w("page") - 0.05, { y: 10, dur: 0.4 });
    veil("far", 0.66, 0, w("should") - 0.1, 0.3);
    k.pop($("#s17-test2"), w("what") + 0.05, { from: 0.9, dur: 0.45 });
    k.rise($("#s17-cap2"), w("what") + 0.15, { y: 10, dur: 0.4 });
    tw($("#s17-eq"), { opacity: 0 }, { opacity: 1 }, w("become") - 0.1, 0.3, "none");
    k.rise($("#s17-z"), w("become") - 0.05, { y: 12, dur: 0.45 });
  }),
  sfx(ctx) {
    const w = (x, n) => ctx.word(x, n);
    return [
      { name: "lock", at: w("hunts") + 0.1, vol: 0.18 },
      { name: "keys", at: w("nearly"), vol: 0.16 },
      { name: "page", at: w("page") - 0.1, vol: 0.16 },
      { name: "seal", at: w("become"), vol: 0.24 },
    ];
  },
};
