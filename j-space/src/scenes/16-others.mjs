// 16  Who measured what. Claude's tower was read by its own maker. Another AI stands beside it,
// and its doors open for anyone: the spider is there too, but fewer swaps worked.
import { act, card, MOUNT, ov, tower, worldCss } from "./_world.mjs";
import { T2, y2, LIT2 } from "../../assets/plates/src/tower2-geo.mjs";

const s = "#s16";
const yl = (y2(LIT2[0]) + y2(LIT2[1] + 1)) / 2 + 1; // the middle of floors 22 to 24
const y25 = y2(25) - 8;
const hinge = (x) => `${x - MOUNT.x} ${537 - MOUNT.y}`;

export default {
  id: "16",
  css: `
${worldCss(s)}
${s} .tw .K-lit { opacity: 0; }
${s} #s16-u .K-leafl, ${s} #s16-u .K-leafr { color: var(--ink2); }
${s} #s16-cl, ${s} #s16-ge { font-size: 60px; }
${s} .pct { position: absolute; right: 112px; font: var(--display-w) 66px/1 var(--display); color: var(--ink); white-space: nowrap; }
${s} #s16-sp span { top: 0; height: 100%; font-size: 66px; }
${s} #s16-le span { top: 0; height: 100%; font-size: 48px; }
${s} .rule { position: absolute; left: 1222px; width: 586px; height: 2px; background: var(--con); transform-origin: 0 50%; }
`,
  html(ctx) {
    return `${ctx.fig(13, "NAMES AND DATES BESIDE EACH RESULT · THREE SOURCES, 2026")}
${tower(ctx, { id: "s16-t", cls: "lit" })}
<div class="dis" id="s16-cl" style="left:602px;top:372px">Claude</div>
<div class="lab k" id="s16-by" style="left:604px;top:446px">READ BY ITS<br>OWN MAKER,<br>ANTHROPIC</div>
${ov("s16-pt", `<path class="a" d="M592,424H492M506,414L491,424L506,434" stroke-width="3.2"/>`)}
<div class="pl tw" id="s16-u">${ctx.plate("tower2")}</div>
${ov("s16-arms", `<path class="a" d="M${T2.x1 - 12},${yl}H1222" stroke-width="3.4"/><path d="M${T2.x1 - 12},${y25}L1176,346H1500"/>`)}
<div class="cd sp" id="s16-sp" style="left:1222px;top:${(yl - 59).toFixed(1)}px;width:232px;height:118px;--w:232px" data-layout-allow-overlap><span data-layout-allow-overlap>Spiders</span></div>
<div class="cd" id="s16-le" style="left:1500px;top:306px;width:150px;height:80px;--w:150px" data-layout-allow-overlap><span data-layout-allow-overlap>legs</span></div>
<div class="dis" id="s16-ge" style="left:1220px;top:216px">Gemma 3 4B</div>
<div class="lab k" id="s16-op" style="left:1500px;top:222px">AN OPEN MODEL<br>OF 34 LAYERS</div>
<div class="lab k" id="s16-who" style="left:1222px;top:${(yl + 76).toFixed(1)}px">ON TOP AT LAYERS 22 TO 24. READ BY<br>DAVID LOUAPRE, HUGGING FACE, 13 JULY 2026.<br>NO SWAP WAS TRIED THERE</div>
<div class="rule" id="s16-r0" style="top:590px"></div>
<div class="lab k" id="s16-h" style="left:1222px;top:606px">SWAPS LIKE SPIDER TO ANT THAT WORKED</div>
<div class="it" id="s16-a" style="left:1222px;top:650px">the new answer came first</div>
<div class="pct" id="s16-pa" style="top:630px">54 to 70%</div>
<div class="lab k" id="s16-wa" style="left:1222px;top:698px">3 CLAUDE MODELS · THE PAPER</div>
<div class="it" id="s16-b" style="left:1222px;top:752px">it reached the top ten</div>
<div class="pct" id="s16-pb" style="top:732px">28 to 60%</div>
<div class="lab k" id="s16-wb" style="left:1222px;top:800px">5 OPEN MODELS · OTHER QUESTIONS · GONG,<br>HUANG AND WANG, TSINGHUA UNIVERSITY,<br>28 SEP 2026</div>`;
  },
  motion: act(`(a, tl, S, T, k) => {
    const { $, $$, w, draw, to, then, show, hide } = a;
    show(".fig", S + 0.05, 0.35);
    // the second tower, its doors shut
    const U = "#s16-u";
    draw(U + " .K-leafl", S + 0.1, 0.5, 0.5);
    draw(U + " .K-leafr", S + 0.2, 0.5, 0.5);
    k.drawPlate($(U + " .plate-svg"), S - 0.1, 1.5, { mainSpread: 0.3, detSpread: 0.5 });
    to(U + " .L-det", { opacity: 0 }, { opacity: 1 }, S + 0.7, 0.3, "none");
    // measured by its own maker
    draw("#s16-pt", w("measured") - 0.1, 0.4, 0.2);
    to("#s16-cl", { opacity: 0, x: 14 }, { opacity: 1, x: 0 }, S + 0.35, 0.45);
    show("#s16-by", w("measured"), 0.4);
    to("#s16-r0", { scaleX: 0 }, { scaleX: 1 }, S + 0.8, 0.6);
    show("#s16-h", S + 0.9, 0.4);
    show("#s16-a", w("Anthropic") - 0.2, 0.35);
    show("#s16-wa", w("Anthropic"), 0.35);
    to("#s16-pa", { opacity: 0, x: 14 }, { opacity: 1, x: 0 }, w("own") - 0.1, 0.4);
    // others have tried AIs that anyone can open up
    to("#s16-ge", { opacity: 0, x: 14 }, { opacity: 1, x: 0 }, w("tried"), 0.45);
    show("#s16-op", w("AIs"), 0.35);
    show("#s16-who", w("anyone"), 0.4);
    show("#s16-b", w("open") - 0.1, 0.35);
    show("#s16-wb", w("open") + 0.1, 0.35);
    const o = w("open") - 0.35;
    to(U + " .K-leafl", { scaleX: 1 }, { scaleX: -0.34 }, o, 1.0, "power2.inOut", { svgOrigin: "${hinge(T2.x0)}" });
    to(U + " .K-leafr", { scaleX: 1 }, { scaleX: -0.34 }, o + 0.06, 1.0, "power2.inOut", { svgOrigin: "${hinge(T2.x1)}" });
    // the spider turned up there too
    to(U + " .K-lit", { opacity: 0 }, { opacity: 0.42 }, w("spider") - 0.1, 0.3, "none");
    const A = a.strokes("#s16-arms");
    k.draw(A.slice(0, 1), w("spider"), 0.4, 0, "power2.out");
    to("#s16-sp", { opacity: 0, x: -120, scale: 0.4 }, { opacity: 1, x: 0, scale: 1 }, w("spider") + 0.2, 0.5, "back.out(1.35)", { transformOrigin: "0% 50%" });
    k.draw(A.slice(1, 2), w("up", 1), 0.4, 0, "power2.out");
    to("#s16-le", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1 }, w("there"), 0.4, "back.out(1.35)", { transformOrigin: "0% 50%" });
    // but fewer swaps worked
    to("#s16-pb", { opacity: 0, x: 14 }, { opacity: 1, x: 0 }, w("fewer"), 0.4);
  }`),
  sfx: (ctx) => [
    { name: "whoosh", at: ctx.word("open") - 0.2, vol: 0.16 },
    { name: "seal", at: ctx.word("spider") + 0.25, vol: 0.28 },
    { name: "tick", at: ctx.word("fewer"), vol: 0.25 },
  ],
};
