// 18 · A new rule. What nobody wrote down, nobody checks. So out of the fix's own layer comes a card,
// its test, with its real lines; it goes into the gap among the others, and from then on every
// later change is held against nine cards and not eight.

import { act } from "./_act.mjs";
import { CARDS, cards, cardsCss, cardsHead, CH, CW, CX, CY, GAP, limeCard, ticks } from "./_cards.mjs";
import { AT, pileTop, plainSheet, trunk, trunkCss } from "./_trunk.mjs";

const B = { x: 972, y: 212, w: 838, h: 448 };
export default {
  id: "18",
  css: `${trunkCss("#s18")}${cardsCss("#s18")}
#s18 .q { position: absolute; left: 982px; font: var(--display-w) 92px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .big { position: absolute; left: ${B.x}px; top: ${B.y}px; width: ${B.w}px; height: ${B.h}px; transform-origin: 0 0; }
#s18 .big > svg { position: absolute; inset: 0; overflow: visible; stroke: var(--fix-ink); stroke-width: 2.4; stroke-linejoin: round; }
#s18 .big path { fill: var(--fix); }
#s18 .txt { position: absolute; inset: 0; color: #1c1b18; }
#s18 .txt .t { position: absolute; left: 44px; top: 44px; font: 600 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; white-space: nowrap; }
#s18 .txt .h { position: absolute; left: 42px; font: var(--display-w) 76px/1 var(--display); white-space: nowrap; }
#s18 .txt pre { position: absolute; left: 44px; margin: 0; font: 500 20px/1 "JetBrains Mono", monospace; white-space: pre; font-variant-ligatures: none; }
#s18 .txt pre.b { font-size: 30px; font-weight: 800; }
#s18 #s18-n { left: 972px; top: 214px; font-size: 220px; }
#s18 #s18-nt { left: 1190px; top: 276px; font-size: 42px; line-height: 1.12; }
#s18 #s18-ns { left: 1192px; top: 386px; }
`,
  html(ctx) {
    return `${ctx.fig(15, "THE FIX'S OWN TEST")}
${trunk(ctx, "s18", { tag: "MAIN", n: 45, fix: 30, rings: ["tests"], lime: true })}
<div id="s18-say"><div class="q" id="s18-q0" style="top:250px">Rules only catch</div><div class="q" id="s18-q1" style="top:350px">what somebody</div><div class="q" id="s18-q2" style="top:450px">thought to write down.</div></div>
${cardsHead("s18-h0", "THE CURSOR'S TESTS, BEFORE THE FIX")}${cardsHead("s18-h1", "THE CURSOR'S TESTS, SINCE THE FIX")}${cards("s18")}${limeCard("s18-lime", "greyed-out boxes")}${ticks("s18")}
<div class="big" id="s18-big"><svg viewBox="0 0 ${B.w} ${B.h}"><path d="M0 14V${B.h}H${B.w}V14H340L318 -22H60L38 14Z"/></svg><div class="txt" id="s18-txt"><div class="t" id="s18-t">ITS OWN TEST, WITH TWO OF ITS REAL LINES</div>
<div class="h" id="s18-a" style="top:98px">click in a greyed-out box</div><pre id="s18-ap" style="top:192px">// Simulate clicking at the start of the disabled text control.</pre>
<div class="h" id="s18-b" style="top:266px">expect no cursor</div><pre class="b" id="s18-bp" style="top:364px">EXPECT_FALSE(ShouldShowCaret(caret))</pre></div></div>
<div class="num" id="s18-n">77</div><div class="say" id="s18-nt">more changes have gone<br>into its folder since</div><div class="lab" id="s18-ns">THE TEST IS STILL THERE, 16 DECEMBER 2026.</div>
${[0, 1, 2].map((i) => plainSheet(`s18-f${i}`, { w: 72, h: 90 })).join("")}`;
  },
  motion: act(({ S, T, k, w, tw, hold, show, gone, rise, hop, line, fig, $, $$, G }) => {
    fig();
    for (let i = 42; i < 45; i++) hold("#s18-s" + i, { opacity: 0 });
    hold("#s18-tab", { opacity: 0 });
    hold("#s18-h1", { opacity: 0 });
    hold("#s18-gap", { opacity: 1 });
    // what nobody wrote down, nobody checks
    [["Rules", "q0"], ["what", "q1"], ["thought", "q2"]].forEach(([x, id]) => tw("#s18-" + id, { opacity: 0, y: 28 }, { opacity: 1, y: 0 }, w(x) - 0.1, 0.5, "power3.out"));
    let n = 0;
    for (let i = 0; i < 9; i++) if (i !== 4) hop("#s18-c" + i, w("catch") - 0.05 + n++ * 0.11, 1.05);
    hop("#s18-gap2", w("write") - 0.05, 1.07);
    // out of its own layer comes a card
    const b = w("brought") - 0.25;
    gone("#s18-say", w("fix") - 0.02, 0.28);
    tw("#s18-fx", { x: 0 }, { x: 22 }, w("fix") - 0.1, 0.35, "power2.out");
    tw("#s18-big", { x: G.fx - G.B.x, y: G.fy - G.B.y, scaleX: 320 / G.B.w, scaleY: 0.028, opacity: 0 }, { x: G.fx - G.B.x + 40, y: G.fy - G.B.y, scaleX: 320 / G.B.w, scaleY: 0.028, opacity: 1 }, b - 0.12, 0.14, "none");
    tw("#s18-big", { x: G.fx - G.B.x + 40, y: G.fy - G.B.y, scaleX: 320 / G.B.w, scaleY: 0.028 }, { x: 0, y: 0, scaleX: 1, scaleY: 1 }, b + 0.02, 0.8, "power3.inOut");
    tw("#s18-fx", { x: 22 }, { x: 0 }, b + 0.2, 0.5, "power2.inOut");
    hold("#s18-txt", { opacity: 1 });
    show("#s18-t", w("own") - 0.05, 0.3);
    tw("#s18-a", { opacity: 0, y: 18 }, { opacity: 1, y: 0 }, w("click") - 0.1, 0.45, "power3.out");
    tw("#s18-ap", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 -1% 0 0)" }, w("greyed-out") - 0.1, 0.8, "power1.inOut");
    tw("#s18-b", { opacity: 0, y: 18 }, { opacity: 1, y: 0 }, w("and") - 0.1, 0.4, "power3.out");
    tw("#s18-bp", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 -1% 0 0)" }, w("expect") - 0.1, 0.35, "power1.inOut");
    // it fills the gap
    const g = w("in", 1) - 0.05, sx = G.cw / G.B.w, sy = G.ch / G.B.h;
    tw("#s18-txt", { opacity: 1 }, { opacity: 0 }, g, 0.18, "none");
    tw("#s18-big", { x: 0, y: 0, scaleX: 1, scaleY: 1 }, { x: G.gx - G.B.x + 4, y: G.gy - G.B.y + 10, scaleX: sx * 0.95, scaleY: sy * 0.93 }, g + 0.08, 0.6, "power3.inOut");
    tw("#s18-big", { opacity: 1 }, { opacity: 0 }, g + 0.66, 0.08, "none");
    tw("#s18-lime", { opacity: 0 }, { opacity: 1 }, g + 0.62, 0.06, "none");
    hop("#s18-lime", g + 0.68, 1.09);
    tw("#s18-gap2", { opacity: 1 }, { opacity: 0 }, g + 0.5, 0.2, "none");
    gone("#s18-h0", g + 0.5, 0.2);
    show("#s18-h1", g + 0.7, 0.3);
    tw("#s18-rg-tests", { opacity: 0 }, { opacity: 1 }, g + 0.45, 0.25, "none");
    tw("#s18-tab", { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, g + 0.62, 0.35, "back.out(2)");
    // and every later change is held against it
    const e = w("every") - 0.25;
    tw("#s18-n", { opacity: 0, y: 34 }, { opacity: 1, y: 0 }, e, 0.5, "power3.out");
    k.countUp($("#s18-n"), e, 0.9, 0, 77);
    rise("#s18-nt", w("later") - 0.1, 12);
    show("#s18-ns", w("change"), 0.4);
    for (let i = 0; i < 9; i++) hold("#s18-k" + i, { opacity: 0 });
    for (let j = 0; j < 3; j++) {
      const at = e + 0.1 + j * 0.62;
      tw("#s18-f" + j, { x: 1860, y: 520, opacity: 0, rotation: 10 }, { x: 1600, y: 520, opacity: 1, rotation: 4 }, at, 0.3, "power2.out");
      tw("#s18-f" + j, { x: 1600, y: 520, rotation: 4 }, { x: 960, y: 520, rotation: -3 }, at + 0.3, 0.75, "none");
      tw("#s18-f" + j, { x: 960, y: 520, rotation: -3, scaleY: 1 }, { x: 290, y: 300, rotation: 0, scaleY: 0.4 }, at + 1.05, 0.5, "power2.in");
      gone("#s18-f" + j, at + 1.48, 0.07);
      tw("#s18-s" + (42 + j), { opacity: 0 }, { opacity: 1 }, at + 1.52, 0.06, "none");
      if (!j) for (let i = 0; i < 9; i++) tw("#s18-k" + i, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1 }, at + 0.5 + i * 0.06, 0.25, "back.out(2)");
      else for (let i = 0; i < 9; i++) hop("#s18-k" + i, at + 0.5 + i * 0.06, 1.22);
    }
  }, { B, fx: AT.x + 34, fy: AT.y + pileTop(31, true) + 3, gx: CX(GAP), gy: CY, cw: CW, ch: CH, n: CARDS.length }),
  sfx(ctx) {
    const g = ctx.word("in", 1), e = ctx.word("every") - 0.25;
    return [
      { name: "page", at: ctx.word("brought") - 0.2, vol: 0.24 },
      { name: "pencil", at: ctx.word("click"), vol: 0.18 },
      { name: "pencil", at: ctx.word("expect"), vol: 0.18 },
      { name: "seal", at: g + 0.62, vol: 0.3 },
      ...[0, 1, 2].map((j) => ({ name: "tick", at: e + 0.65 + j * 0.62, vol: 0.2 })),
    ];
  },
};
