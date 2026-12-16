// 20 · Two of the five are marked. It starts on the page where 19 left it: no warning on it, and none
// in Chrome's own tools either (lab 7). Then Firefox shows the file, a real screen of its source view,
// and the five numbers move over to their five lines. 1 and 2 are in red. 3, 4 and 5 are not marked.
// The small note is the exception: Firefox's console, another window, does warn about 3.

import { DX, LINE, SV, SX, opened, openedCss, py, sourceX as sx, sourceY as ly } from "./_opened.mjs";
import { screen } from "./_page.mjs";

export default {
  id: "20",
  css: `
${openedCss("#s20")}
#s20 .no { position: absolute; left: 1040px; top: 352px; font: var(--display-w) 128px/.94 var(--display); color: var(--ink); white-space: nowrap; }
#s20 .ns { position: absolute; left: 1044px; top: 622px; font: 500 22px/1.6 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s20 .rg { position: absolute; box-sizing: border-box; border-bottom: 5px solid #2a52c4; background: rgba(42,82,196,.15); transform-origin: 0 50%; }
#s20 .lb { position: absolute; right: ${1920 - SX + 36}px; font: 600 20px/1 "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
#s20 .lb.a { color: var(--ink); }
#s20 .n { position: absolute; left: ${SV.x - 4}px; top: 796px; font: var(--display-w) 118px/.8 var(--display); color: var(--link); white-space: nowrap; }
#s20 .nt { position: absolute; left: ${SV.x + 62}px; top: 814px; font: var(--display-w) 64px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s20 .nt span { display: inline-block; }
#s20 .cn { position: absolute; right: 120px; top: 818px; text-align: right; font: 500 19px/1.5 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const ring = (n, a, b) => `<div class="rg" id="s20-r${n}" style="left:${sx(a).toFixed(1)}px;top:${(ly(n) - 21).toFixed(1)}px;width:${(sx(b) - sx(a)).toFixed(1)}px;height:43px"></div>`;
    const lab = (n, t, a) => `<div class="lb${a ? " a" : ""}" id="s20-l${n}" style="top:${(ly(n) - 10).toFixed(1)}px">${t}</div>`;
    return `${ctx.fig(ctx.seg.fig, "LOCAL RUN · CHROME 159, 2026, THEN FIREFOX 92, 2021")}
<div class="no" id="s20-no">No warning<br>on the page</div>
<div class="ns" id="s20-ns">Chrome's console<br>names none of the five</div>
${screen(ctx, "s20-sv", "firefox-source", { ...SV, view: 600 })}
${ring(1, 219, 259)}${ring(2, 219, 251)}
${opened(ctx, "s20")}
<div id="s20-go" ${[1, 2, 3, 4, 5].map((n) => `data-y${n}="${(ly(n) - py(LINE[n])).toFixed(1)}"`).join(" ")} data-x="${SX - DX}"></div>
${lab(1, "in red", 1)}${lab(2, "in red", 1)}${lab(3, "not marked")}${lab(4, "not marked")}${lab(5, "not marked")}
<div class="n" id="s20-n">2</div><div class="nt"><span id="s20-of">of 5</span> <span id="s20-mr">marked in red</span></div>
<div class="cn" id="s20-cn">Firefox's console<br>also warns about 3</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const all = [1, 2, 3, 4, 5], go = $("#s20-go").dataset;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // the page as 19 left it: 1 and 2 hollow, 3, 4 and 5 full
    for (const n of [1, 2]) tl.fromTo($("#s20-d" + n + "-f"), { opacity: 0 }, { opacity: 0, duration: 0.02, ease: "none" }, S);
    tl.fromTo($("#s20-hi"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none" }, S + 0.1);
    k.rise($("#s20-no"), w("Nothing") - 0.3, { y: 22, dur: 0.5 });
    k.rise($("#s20-ns"), w("Nothing") - 0.1, { y: 12, dur: 0.4 });
    // Firefox shows the file
    const f = w("Firefox") - 0.1;
    tl.fromTo([$("#s20-o"), $("#s20-op"), $("#s20-no"), $("#s20-ns")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, f - 0.2);
    tl.fromTo($("#s20-sv"), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, f);
    for (const n of all) tl.fromTo($("#s20-d" + n), { x: 0, y: 0, scale: 1 }, { x: +go.x, y: +go["y" + n], scale: 0.86, duration: 0.6, ease: "power3.inOut" }, f + 0.1 + n * 0.05);
    // two of them in red
    const m = w("marks") - 0.05, t = w("two") + 0.05;
    for (const [n, at] of [[1, m], [2, t]]) {
      k.strike($("#s20-r" + n), at, 0.3);
      k.rise($("#s20-l" + n), at + 0.05, { y: 0, dur: 0.3 });
    }
    k.rise($("#s20-n"), t, { y: 18, dur: 0.4 });
    k.rise($("#s20-of"), w("five") - 0.08, { y: 14, dur: 0.35 });
    k.rise([3, 4, 5].map((n) => $("#s20-l" + n)), w("mistakes") - 0.05, { y: 0, dur: 0.3, stagger: 0.12 });
    k.rise($("#s20-mr"), w("red") - 0.12, { y: 14, dur: 0.35 });
    k.rise($("#s20-cn"), w("red") + 0.05, { y: 10, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("Firefox") - 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("marks"), vol: 0.18 },
      { name: "tick", at: ctx.word("two") + 0.05, vol: 0.18 },
      { name: "seal", at: ctx.word("red"), vol: 0.2 },
    ];
  },
};
