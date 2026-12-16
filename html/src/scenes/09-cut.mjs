// 09 · Crossed tags are cut apart. Mistake 2, line 5. Under the line, each pair of tags as a plank
// from where it opens to where it closes: they cross. The rule saws the italic where the bold ends
// (the adoption agency algorithm, source, line 151261), and the pieces drop straight into the tray:
// one inside the bold, one after it. That is the tree all three browsers build (lab 2).

import { hatch } from "../../assets/plates/src/lib.mjs";
import { charX, code, mini, miniCss, strip, stripCss } from "./_page.mjs";

const B0 = charX(3), B1 = charX(26), I0 = charX(15), I1 = charX(39); // <b> to </b>, <i> to </i>
const PB = 356, PI = 424, PH = 50; // the planks
const TY = 570, TH = 262; // the tray
const P = { x: 470, w: 1300 }, BB = { x: B0 - 26, w: B1 - B0 + 34 }, IN = { x: I0 - 8, w: B1 - I0 - 4 }, AF = { x: B1 + 34, w: I1 - B1 + 14 };

export default {
  id: "09",
  css: `
${miniCss("#s09")}${stripCss("#s09")}
#s09 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linejoin: round; stroke-linecap: round; }
#s09 .ov path, #s09 .ov rect { stroke-dasharray: 100 110; }
#s09 .ov .d { stroke: var(--ink2); stroke-width: 1.2; }
#s09 .ov .a { stroke: var(--link); stroke-width: 3; }
#s09 .ov .cut { stroke: var(--link); stroke-width: 3.4; }
#s09 .ov .th { stroke: var(--con); stroke-width: 1.6; }
#s09 .w { position: absolute; height: ${PH}px; line-height: ${PH - 2}px; padding: 0 14px; font-family: var(--serif); font-size: 32px; color: var(--ink); white-space: nowrap; }
#s09 .tag { position: absolute; font: 600 22px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s09 .tx { position: absolute; top: ${TY + 112}px; font: 400 50px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s09 .tx.b { font-weight: 700; }
#s09 .tx.i { font-style: italic; }
#s09 .x { position: absolute; left: ${(I0 + B1) / 2 - 200}px; width: 400px; text-align: center; top: 506px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const p = `pathLength="100"`, f = (v) => v.toFixed(1);
    const grain = (x0, x1, y, seed) => {
      let d = "";
      for (let i = 0; i < 4; i++) {
        const yy = y + 9 + i * 11;
        for (let x = x0 + 8; x < x1 - 20;) {
          const L = 60 + 90 * Math.abs(Math.sin(x * 0.7 + i * 3 + seed));
          d += `M${f(x)} ${f(yy)}H${f(Math.min(x1 - 8, x + L))}`;
          x += L + 14;
        }
      }
      return d;
    };
    const shade = (b, y, h, k) => (hatch(b.x + 1, y + 1, b.w - 2, k - 2, 7, -45) + hatch(b.x + 1, y + k, k - 2, h - k - 2, 7, -45)).replaceAll("<path ", `<path ${p} class="d" `);
    const tray = (b, y, h, id, k = 7) => `<g id="${id}"><rect ${p} x="${f(b.x)}" y="${y}" width="${f(b.w)}" height="${h}" rx="6"/><rect ${p} class="d" x="${f(b.x + k)}" y="${y + k}" width="${f(b.w - 2 * k)}" height="${h - 2 * k}" rx="4"/>${shade(b, y, h, k)}</g>`;
    const ties = [[B0, 320, PB], [B1, 320, PB], [I0, 320, PI], [I1, 320, PI]].map(([x, a, b], i) => `<path ${p} class="th" id="s09-t${i}" d="M${f(x)} ${a}V${b}"/>`).join("");
    return `${ctx.fig(ctx.seg.fig, "THE RULE FOR TAGS THAT CROSS")}
${mini("s09-m", { now: 2, done: [1] })}
${strip("s09-s", 2, code(5, [["</b>", "bad", "s09-u"]]))}
<svg class="ov" viewBox="0 0 1920 1080">${ties}
${tray(P, TY, TH, "s09-p")}
${tray(BB, TY + 34, TH - 68, "s09-bt")}
<g id="s09-pb"><rect ${p} x="${f(B0)}" y="${PB}" width="${f(B1 - B0)}" height="${PH}" rx="4"/><path ${p} class="d" d="${grain(B0 + 96, B1, PB, 1)}"/></g>
<g id="s09-i1"><rect ${p} x="${f(I0)}" y="${PI}" width="${f(B1 - I0)}" height="${PH}" rx="4"/><path ${p} class="d" d="${grain(I0, B1, PI, 2)}"/></g>
<g id="s09-i2"><rect ${p} x="${f(B1)}" y="${PI}" width="${f(I1 - B1)}" height="${PH}" rx="4"/><path ${p} class="d" d="${grain(B1, I1 - 112, PI, 3)}"/></g>
${tray(IN, TY + 62, TH - 124, "s09-nt1")}${tray(AF, TY + 34, TH - 68, "s09-nt2")}
<rect ${p} class="a" id="s09-x" x="${f(I0 - 7)}" y="${PB - 8}" width="${f(B1 - I0 + 14)}" height="${PI + PH - PB + 16}" rx="10"/>
<path ${p} class="cut" id="s09-cut" d="M${f(B1)} ${PB - 22}V${PI + PH + 26}"/></svg>
<div class="w" id="s09-wb" style="left:${B0 + 6}px;top:${PB}px;font-weight:700">bold</div><div class="w" id="s09-wi" style="left:${I1 - 112}px;top:${PI}px;font-style:italic">italic</div>
<div class="x" id="s09-xt">both open here</div>
<div class="tag" id="s09-gp" style="left:${P.x + 26}px;top:${TY + TH / 2 - 11}px">p</div><div class="tag" id="s09-gb" style="left:${BB.x + 22}px;top:${TY + 58}px">b</div><div class="tag" id="s09-g1" style="left:${IN.x + 20}px;top:${TY + 84}px">i</div><div class="tag" id="s09-g2" style="left:${AF.x + 22}px;top:${TY + 58}px">i</div>
<div class="tx b" id="s09-v1" style="left:${BB.x + 66}px">Boils in</div><div class="tx b i" id="s09-v2" style="left:${IN.x + 76}px">four</div><div class="tx i" id="s09-v3" style="left:${AF.x + 72}px">minutes.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const sh = (s) => $$(s + " rect," + s + " path");
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // the file sheet is there from the frame before, and stands still
    k.draw([$("#s09-m-ld")], S + 0.3, 0.4, 0);
    k.rise([$("#s09-s"), $("#s09-s-d")], S + 0.15, { y: 18, dur: 0.5 });
    k.draw(sh("#s09-p"), S + 0.3, 0.9, 0.2);
    tl.fromTo($("#s09-gp"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.8);
    // two planks, each from its opening tag to its closing one
    const b = w("bold") - 0.15, i = w("italic") - 0.15;
    k.draw([$("#s09-t0"), $("#s09-t1")], b, 0.25, 0);
    k.draw(sh("#s09-pb"), b + 0.08, 0.55, 0.15);
    k.fade($("#s09-wb"), b + 0.3, 0.3);
    k.draw([$("#s09-t2"), $("#s09-t3")], i, 0.25, 0);
    k.draw(sh("#s09-i1"), i + 0.08, 0.35, 0.05, "none");
    k.draw(sh("#s09-i2"), i + 0.3, 0.35, 0.05, "none");
    k.fade($("#s09-wi"), i + 0.45, 0.3);
    const x = w("cross") - 0.1;
    k.draw([$("#s09-x")], x, 0.45, 0);
    tl.fromTo($("#s09-u"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, x);
    k.rise($("#s09-xt"), x + 0.2, { y: 10, dur: 0.4 });
    // boxes can't: the bold's box is drawn, and there is no way across its wall
    const c = w("Boxes") - 0.05;
    k.draw(sh("#s09-bt"), c, 0.7, 0.2);
    tl.fromTo($("#s09-gb"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, c + 0.3);
    k.rise($("#s09-v1"), c + 0.35, { y: 10, dur: 0.4 });
    // the cut
    const q = w("cuts") - 0.1;
    tl.fromTo([$("#s09-x"), $("#s09-xt")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, q - 0.15);
    k.draw([$("#s09-cut")], q, 0.3, 0, "power3.in");
    tl.fromTo([$("#s09-i2"), $("#s09-wi")], { x: 0 }, { x: 30, duration: 0.4, ease: "power3.out" }, q + 0.3);
    const two = w("two") - 0.05;
    k.counter(two, seg.counter[0], 2, 0.5);
    tl.fromTo([$("#s09-s-d-f"), $("#s09-m-d2-f")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, two);
    // the pieces fall into their places
    const drop = (els, tie, n, tag, txt, at) => {
      tl.fromTo($(tie), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, at);
      tl.fromTo(els, { y: 0 }, { y: 170, duration: 0.5, ease: "power2.in", immediateRender: false }, at);
      tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: 0.22, ease: "none", immediateRender: false }, at + 0.28);
      k.draw(sh(n), at + 0.32, 0.5, 0.15);
      tl.fromTo($(tag), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, at + 0.5);
      k.rise($(txt), at + 0.5, { y: -14, dur: 0.4 });
    };
    drop([$("#s09-i1")], "#s09-t2", "#s09-nt1", "#s09-g1", "#s09-v2", w("inside") - 0.3);
    drop([$("#s09-i2"), $("#s09-wi")], "#s09-t3", "#s09-nt2", "#s09-g2", "#s09-v3", w("after") - 0.45);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("bold") - 0.1, vol: 0.12 },
      { name: "tick", at: ctx.word("cross"), vol: 0.14 },
      { name: "seal", at: ctx.word("cuts") + 0.15, vol: 0.26 },
      { name: "tick", at: ctx.word("inside") + 0.1, vol: 0.18 },
      { name: "tick", at: ctx.word("after"), vol: 0.18 },
    ];
  },
};
