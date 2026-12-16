// 02 · The obvious way: every line on the page. A tab, and the page running on below it, row
// after row, with three of the real lines beside it, large enough to read. On "each one is a
// piece" each of them turns into an element, and those are what the browser builds, places and
// keeps. Then they fold into one, for the bill of a million, measured here (lab/out.txt, step 4),
// and for the 18,447,465 of this change, eighteen such blocks and a bit. 03 goes on from this picture.

import { COL, columnCss, edges, rowsPath, tabFill, tabPaths } from "./_column.mjs";

const X = 800, BX = 1064, BW = 34, BG = 6, N = 18, REST = 0.447;
const ry = COL.top + 8.5 * COL.pitch; // the row that is taken out
const PY = 320, PP = 84; // the first of the three pieces, and how far apart they are
const LINES = [[82, "'__for_each_thread'"], [83, "'__hlist_for_each_rcu'"], [84, "'__map__for_each_symbol_by_name'"]]; // .clang-format, as the patch has them
const DOWN = 166; // the three words wait this much lower, under the pieces

export default {
  id: "02",
  css: `${columnCss("#s02")}
#s02 .ov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
#s02 .ov path, #s02 .ov rect { stroke-dasharray: 100 110; }
#s02 .ttl { position: absolute; left: ${X - 2}px; top: 206px; font: var(--display-w) 58px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .lab { position: absolute; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s02 .piece { position: absolute; left: ${X}px; width: 996px; height: 72px; }
#s02 .piece b { position: absolute; inset: 0; border: 2.6px solid var(--link); border-radius: 8px; background: var(--surface); }
#s02 .piece span, #s02 .piece i, #s02 .piece u { position: absolute; top: 20px; font: 500 32px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; font-feature-settings: "liga" 0, "calt" 0; white-space: pre; text-decoration: none; }
#s02 .piece span { left: 126px; color: var(--ink); }
#s02 .piece i { color: var(--link); }
#s02 .piece i.o { left: 30px; }
#s02 .piece u { left: 30px; color: var(--muted); }
#s02 .full { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
#s02 .wd { position: absolute; top: 424px; font: var(--display-w) 70px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .un { position: absolute; top: 500px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s02 .not { position: absolute; left: 752px; top: 742px; font: italic var(--serif-w) 34px/1.16 var(--serif); color: var(--link); white-space: nowrap; }
#s02 .big { position: absolute; left: ${X - 6}px; top: 534px; font: var(--display-w) 150px/1 var(--display); color: var(--ink); letter-spacing: -0.01em; white-space: nowrap; }
#s02 .of { position: absolute; left: 1330px; top: 572px; font: italic var(--serif-w) 35px/1.22 var(--serif); color: var(--ink2); white-space: nowrap; }
#s02 .bl { fill: none; stroke: var(--ink); stroke-width: 2; stroke-dasharray: 100 110; }
#s02 .b1 { fill: var(--link); stroke: var(--link); }
#s02 .sm { position: absolute; left: ${BX}px; top: 828px; font: 400 18px/1.45 "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const p = `pathLength="100"`, yb = 742, hb = 66;
    const blocks = Array.from({ length: N }, (_, i) => `<rect ${p} class="bl${i ? " more" : " b1"}" x="${BX + i * (BW + BG)}" y="${yb}" width="${BW}" height="${hb}" rx="3"/>`).join("") + `<rect ${p} class="bl more" x="${BX + N * (BW + BG)}" y="${yb}" width="${(BW * REST).toFixed(1)}" height="${hb}" rx="3"/>`;
    const b0 = COL.y + COL.h + 14, b1 = COL.end - 6;
    return `${ctx.fig(1, "MEASURED ON THIS MAC · A PLAIN PAGE, ONE ELEMENT A LINE · MEDIAN OF 3")}
<svg class="col" viewBox="0 0 1920 1080">${tabFill()}</svg>
<div class="fadeout" style="position:absolute;left:0;top:0;width:1920px;height:1080px"><svg class="col" viewBox="0 0 1920 1080">${edges()}<g class="lines">${rowsPath("ln", "s02-r")}</g></svg></div>
<svg class="col" viewBox="0 0 1920 1080"><g class="win">${tabPaths()}</g></svg>
<div class="ttl" id="s02-t">The obvious way: every line on the page</div>
<svg class="ov" viewBox="0 0 1920 1080">
  <path ${p} id="s02-ld" d="M${COL.x + COL.w - 60} ${ry}H${X - 46}V${PY + 37}H${X - 4}"/>
  <path ${p} id="s02-br" d="M${COL.x + COL.w + 4} ${b0}H${COL.x + COL.w + 20}V${b1}H${COL.x + COL.w + 4}"/>
  ${blocks}
</svg>
<div class="lab" id="s02-l0" style="left:${X}px;top:290px">THREE LINES, FROM THE FIRST FILE</div>
<div class="lab" id="s02-l1" style="left:${X}px;top:290px;color:var(--link)">ONE LINE, ONE PIECE</div>
${LINES.map(([n, t], i) => `<div class="piece" id="s02-p${i}" style="top:${PY + i * PP}px"><b></b><u>${n}</u><i class="o">&lt;div&gt;</i><span>  - ${t}</span><i class="c" style="left:${(126 + (4 + t.length) * 19.2).toFixed(1)}px">&lt;/div&gt;</i></div>`).join("")}
<div class="full" id="s02-wds"><div class="wd" id="s02-w0" style="left:${X}px">build</div><div class="wd" id="s02-w1" style="left:1044px">place</div><div class="wd" id="s02-w2" style="left:1300px">keep</div>
<div class="un" id="s02-u0" style="left:${X + 2}px;width:122px"></div><div class="un" id="s02-u1" style="left:1046px;width:120px"></div><div class="un" id="s02-u2" style="left:1302px;width:106px"></div></div>
<div class="not" id="s02-not">not seen,<br>still kept</div>
<div class="big" id="s02-big">2,640 MB</div><div class="of" id="s02-of">of memory, for<br>one million lines</div>
<div class="lab" id="s02-l2" style="left:${BX}px;top:710px">THIS CHANGE: 18,447,465 LINES</div>
<div class="sm" id="s02-sm">CSS can skip placing what is off the screen: 728 MB<br>a million. Every line is still built, and still kept.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.draw($$(".win path"), S + 0.04, 0.9, 0.25);
    k.fade($(".tf"), S + 0.5, 0.6);
    k.rise($("#s02-t"), S + 0.15, { y: 18, dur: 0.6 });
    k.draw($$(".pe"), w("every") - 0.2, 2.0, 0.1);
    k.draw($$(".ln"), w("put") - 0.3, 0.22, 2.6, "power1.out");
    // three of them, as text
    const P = [0, 1, 2].map((i) => $("#s02-p" + i)), DOWN = 166, PP = 84;
    k.rise($("#s02-l0"), w("put") - 0.1, { y: 8, dur: 0.4 });
    P.forEach((p, i) => k.rise([p.querySelector("u"), p.querySelector("span")], w("put") + 0.05 + i * 0.3, { y: 12, dur: 0.45 }));
    // each of them, a piece
    const a = w("each") - 0.1, st = (w("piece") + 0.15 - a) / 3;
    k.draw([$("#s02-ld")], a - 0.3, 0.6, 0);
    P.forEach((p, i) => {
      const t = a + 0.15 + i * st;
      tl.fromTo(p.querySelector("b"), { opacity: 0, scaleX: 0.94 }, { opacity: 1, scaleX: 1, duration: 0.35, ease: "power2.out" }, t);
      tl.fromTo(p.querySelector("u"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, t);
      k.fade(p.querySelectorAll("i"), t + 0.12, 0.25);
    });
    tl.fromTo($("#s02-l0"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("piece") - 0.3);
    k.rise($("#s02-l1"), w("piece") - 0.1, { y: 8, dur: 0.4 });
    ["build", "place", "keep"].forEach((x, i) => {
      k.rise($("#s02-w" + i), w(x) - 0.12, { y: 16, dur: 0.45 });
      k.strike($("#s02-u" + i), w(x) + 0.05, 0.4, 0);
    });
    k.draw([$("#s02-br")], w("seen") - 0.05, 0.7, 0);
    k.rise($("#s02-not"), w("not") - 0.2, { y: 10, dur: 0.45 });
    k.fade($("#s02-sm"), w("not") + 0.35, 0.5);
    // they fold into the one, and make place for the bill
    const f = w("On", 1) - 0.1;
    [1, 2].forEach((i) => {
      tl.fromTo(P[i], { y: 0 }, { y: -PP * i, duration: 0.55, ease: "power2.inOut" }, f);
      tl.fromTo(P[i], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, f + 0.2);
    });
    tl.fromTo($("#s02-wds"), { y: DOWN }, { y: 0, duration: 0.6, ease: "power2.inOut" }, f);
    const m = w("million") - 0.2;
    k.counter(m, "PIECES ON PAGE", 1000000, 1.5);
    const b1 = $(".b1");
    tl.fromTo(b1, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, m);
    k.draw([b1], m, 0.4, 0);
    tl.fromTo($("#s02-big"), { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, w("two") - 0.15);
    k.countUp($("#s02-big"), w("two") - 0.15, 1.3, 0, 2640, (v) => Math.round(v).toLocaleString("en-US") + " MB");
    k.rise($("#s02-of"), w("gigabytes") - 0.1, { y: 12, dur: 0.5 });
    k.rise($("#s02-l2"), w("This") - 0.1, { y: 8, dur: 0.4 });
    k.draw($$(".more"), w("eighteen") - 0.25, 0.3, 0.9, "power2.out");
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("put"), vol: 0.16 },
      { name: "tick", at: ctx.word("keep"), vol: 0.14 },
      { name: "seal", at: ctx.word("two"), vol: 0.2 },
    ];
  },
};
