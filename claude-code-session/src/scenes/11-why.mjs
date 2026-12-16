// 11 WHY SO LARGE? The question, and the answer, in the window. Then one search for one word goes
// over everything that could hold it: the page, the notes, and the file.
import { css, esc, glass, labPx, lines, motion, overPx, stroke } from "./_kit.mjs";
import { desk, deskCss } from "./_desk.mjs";
import { BECAUSE, WHY } from "./_lab.mjs";

const sc = "#s11", CH = 12.6, FLOOR = 842;
const PG = { x: 130, y: 414, w: 320, f: 40 }, NT = { x: 486, y: 520, w: 278 };
const paper = (p, f) => `M${p.x} ${p.y}H${p.x + p.w - f}L${p.x + p.w} ${p.y + f}V${FLOOR}H${p.x}ZM${p.x + p.w - f} ${p.y}V${p.y + f}H${p.x + p.w}`;
const cut = BECAUSE.indexOf(" so make"), she = BECAUSE.indexOf("She is turning ninety");
export default {
  id: "11",
  css: `${css(sc)}${deskCss(sc)}
${sc} .paper { position: absolute; background: var(--surface); overflow: hidden; }
${sc} .paper > * { position: absolute; white-space: nowrap; color: var(--ink); }
${sc} .paper .h1 { font: var(--display-w) 72px/1 var(--display); letter-spacing: -0.01em; }
${sc} .paper .h2 { font: var(--display-w) 34px/1 var(--display); }
${sc} .paper .lk { font: var(--serif-w) 24px/31px var(--serif); border-bottom: 1.6px solid var(--ink); }
${sc} .paper .tx { font: 400 18px/34px "JetBrains Mono", monospace; color: var(--ink2); }
${sc} .glass u { position: absolute; height: 3.4px; background: var(--glint); border-radius: 2px; transform-origin: 0 50%; }
${sc} .res { font-weight: 600; font-size: 20px; letter-spacing: 3px; }
${sc} .slide { position: absolute; left: 0; top: 0; width: 0; height: 0; z-index: 4; }
${sc} .slide .bar { position: absolute; left: -2px; top: 204px; width: 4px; height: 640px; background: var(--link); border-radius: 2px; }
${sc} .slide .pill { position: absolute; left: -66px; top: 842px; width: 132px; height: 30px; border-radius: 16px; background: var(--link); color: var(--surface); font: 600 18px/29px "JetBrains Mono", monospace; text-align: center; letter-spacing: 1px; }
${sc} .glass { z-index: 5; }
${sc} #s11-r0 em { position: relative; font-style: inherit; }
${sc} #s11-r0 em i { position: absolute; left: -2px; right: -1px; top: -4px; bottom: -5px; border-radius: 4px; background: color-mix(in oklab, var(--link) 22%, transparent); }
`,
  html: (ctx) => `
${desk(ctx, "s11").replace(/(id="s11-r0".*?turning )ninety/, '$1<em>ninety<i id="s11-hit"></i></em>')}
<div class="paper" id="s11-ps" style="left:${PG.x}px;top:${PG.y}px;width:${PG.w}px;height:${FLOOR - PG.y}px;clip-path:polygon(0 0, calc(100% - ${PG.f}px) 0, 100% ${PG.f}px, 100% 100%, 0 100%)">
<span class="h1" style="left:24px;top:40px">Ada's party</span><span class="h2" style="left:25px;top:122px">Saturday, four o'clock</span>
${["The way there", "What to bring", "The songs"].map((t, i) => `<span class="lk" style="left:25px;top:${186 + i * 46}px">${esc(t)}</span>`).join("")}</div>
<div class="paper" id="s11-ns" style="left:${NT.x}px;top:${NT.y}px;width:${NT.w}px;height:${FLOOR - NT.y}px;clip-path:polygon(0 0, calc(100% - 34px) 0, 100% 34px, 100% 100%, 0 100%)">
${["Saturday, four o'clock.", "Pages: way.html,", "food.html, songs.html"].map((t, i) => `<span class="tx" style="left:18px;top:${48 + i * 36}px">${esc(t)}</span>`).join("")}</div>
${overPx([stroke(paper(PG, PG.f), "s11-po", "ink"), stroke(paper(NT, 34), "s11-no", "ink")])}
${glass("s11-win", "left:130px;top:207px;width:651px;height:164px", "claude &nbsp;~/party", `${lines([["ask", WHY, "s11-q"], ["say", BECAUSE.slice(0, cut), "s11-a0"], ["say", BECAUSE.slice(cut + 1), "s11-a1"]])}<u id="s11-u" style="left:${22 + she * CH}px;top:${40 + 14 + 57}px;width:${21 * CH}px"></u>`)}
${labPx("s11-l0", PG.x + 2, PG.y - 30, "party.html", { cls: "mut" })}
${labPx("s11-l1", NT.x + 2, NT.y - 30, "notes.txt", { cls: "mut" })}
${labPx("s11-x0", PG.x + PG.w / 2, 800, "NOT HERE", { at: "c", cls: "res" })}
${labPx("s11-x1", NT.x + NT.w / 2, 800, "NOT HERE", { at: "c", cls: "res" })}
${labPx("s11-x2", 1645, 354, "HERE", { at: "c", cls: "res acc" })}
<div class="slide" id="s11-slide"><div class="bar"></div><div class="pill">ninety</div></div>
${ctx.fig(6, "LOCAL RUN · A STAND-IN MODEL")}`,
  motion: motion(function (tl, S, T, k, seg, el, H) {
    const w = H.w;
    H.show([".K-frame", ".K-g0", ".K-g1", ".K-g2", ".K-easel", ".K-easel2", "#s11-gap"], S + T + 5, 0.1);
    H.open("#s11-win", S + 0.02);
    H.draw("#s11-po", S + 0.1, 0.8, 0); H.draw("#s11-no", S + 0.3, 0.8, 0);
    H.show(["#s11-ps", "#s11-ns"], S + 0.35, 0.5, { each: 0.2 }); H.show(["#s11-l0", "#s11-l1"], S + 0.6, 0.3, { each: 0.2 });
    // the question, and the answer
    H.type("#s11-q", w("Ask") + 0.05, w("large") + 0.2 - w("Ask"));
    H.show("#s11-q-l b", w("Ask") - 0.1, 0.1);
    H.type("#s11-a0", w("knows") - 0.2, 1.1);
    H.type("#s11-a1", w("knows") + 0.95, 0.5);
    k.strike(H.all("#s11-u"), w("turning") - 0.1, 0.55);
    // one search, over all three
    const sl = H.one("#s11-slide"), go = w("The", 1) - 0.15, a = w("say"), b = w("so", 1), c = w("does");
    H.show(sl, go, 0.2);
    tl.fromTo(sl, { x: 118 }, { x: 452, duration: a - go, ease: "none" }, go);
    tl.fromTo(sl, { x: 452 }, { x: 766, duration: b + 0.15 - a, ease: "none", immediateRender: false }, a);
    tl.fromTo(sl, { x: 766 }, { x: 1723, duration: c - b - 0.15, ease: "power1.out", immediateRender: false }, b + 0.15);
    k.pop(H.all("#s11-x0"), a - 0.08, { from: 0.8, dur: 0.35 });
    k.pop(H.all("#s11-x1"), b + 0.1, { from: 0.8, dur: 0.35 });
    k.pop(H.all("#s11-hit"), c - 0.05, { from: 0.8, dur: 0.4 });
    k.pop(H.all("#s11-x2"), c + 0.08, { from: 0.8, dur: 0.35 });
  }),
  sfx: (ctx) => [
    { name: "keys", at: ctx.word("Ask") + 0.05, vol: 0.18 }, { name: "keys", at: ctx.word("knows") - 0.1, vol: 0.14 },
    { name: "tick", at: ctx.word("say"), vol: 0.2 }, { name: "tick", at: ctx.word("so", 1) + 0.1, vol: 0.2 },
    { name: "seal", at: ctx.word("does") - 0.02, vol: 0.26 },
  ],
};
