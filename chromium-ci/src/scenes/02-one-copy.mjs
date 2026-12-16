// 02 · One shared copy. The fix comes close enough to read: its real lines (lab/source/the-fix.txt),
// with the one question marked. It is folded small, tries the trunk and is sent back. Then everybody
// else: all their computers hang on this one trunk, main, and their changes fall into it.

import { act } from "./_act.mjs";
import { AT, fixSheet, pile, plainSheet, trunk, trunkCss, WAIT } from "./_trunk.mjs";

const COLS = 6, ROWS = 4, DESK = Array.from({ length: COLS * ROWS }, (_, i) => ({ x: 1120 + (i % COLS) * 122 + (Math.floor(i / COLS) % 2) * 30, y: 262 + Math.floor(i / COLS) * 108 }));
const N0 = 24, N1 = 30, MOUTH = [AT.x + 372, 420];
const FLY = [8, 3, 15, 22, 10, 1, 19, 12, 5, 17, 23, 7, 14, 2, 20];
const BIG = { x: 650, y: 232, w: 1160, h: 376 };
const lap = ({ x, y }, i) => `<g id="s02-d${i}"><path class="pf" d="M${x - 24} ${y - 30}h48a3 3 0 0 1 3 3v30h-54v-30a3 3 0 0 1 3 -3z"/><path class="bf" d="M${x - 21} ${y - 25}h42v23h-42z"/><path class="pf" d="M${x - 27} ${y + 3}h54l7 11h-68z"/><path class="th" d="M${x - 24} ${y + 7}h48"/></g>`;
// every cord goes from a computer to the one trunk
const cord = ({ x, y }) => `<path pathLength="100" d="M${x - 33} ${y + 10}C${x - 190} ${y + 10} ${MOUTH[0] + 290} ${(y + MOUTH[1] * 2) / 3} ${MOUTH[0] + 22} ${MOUTH[1] + (y - 420) * 0.3}"/>`;
export default {
  id: "02",
  css: `${trunkCss("#s02")}
#s02 .big { position: absolute; left: ${BIG.x}px; top: ${BIG.y}px; width: ${BIG.w}px; height: ${BIG.h}px; transform-origin: 0 0; }
#s02 .big svg { position: absolute; inset: 0; overflow: visible; filter: drop-shadow(0 20px 22px rgba(28,27,24,.28)); }
#s02 .big svg path { fill: var(--fix); stroke: var(--fix-ink); stroke-width: 2.4; stroke-linejoin: round; }
#s02 .big svg .f { fill: color-mix(in oklab, var(--fix) 62%, white); }
#s02 .txt { position: absolute; inset: 0; }
#s02 .txt pre { position: absolute; left: 44px; margin: 0; font: 500 25.4px/1 "JetBrains Mono", monospace; color: #1c1b18; white-space: pre; letter-spacing: 0; font-variant-ligatures: none; }
#s02 .txt .hot { font-weight: 800; }
#s02 .txt .un { position: absolute; left: 380px; top: 144px; width: 568px; height: 5px; border-radius: 3px; background: #1c1b18; transform-origin: 0 50%; }
#s02 .txt .ask { position: absolute; left: 380px; top: 164px; font: var(--display-w) 76px/1 var(--display); color: #1c1b18; white-space: nowrap; }
#s02 .desks { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 1.8; stroke-linejoin: round; stroke-linecap: round; }
#s02 .desks .th { stroke-width: 1.1; }
#s02 #s02-cords { stroke: color-mix(in oklab, var(--ink) 44%, var(--bg)); stroke-width: 1.3; }
#s02 #s02-wall { stroke-width: 6; }
#s02 #s02-n { left: 112px; top: 706px; font-size: 176px; }
#s02 #s02-nt { left: 366px; top: 752px; font-size: 42px; }
#s02 #s02-ns { left: 368px; top: 816px; }
`,
  html(ctx) {
    return `${ctx.fig(2, "ONE COPY OF THE CODE, ONE NEW QUESTION")}
<svg class="wire" id="s02-cords">${DESK.map(cord).join("")}</svg>
<svg class="desks">${DESK.map(lap).join("")}</svg>
${trunk(ctx, "s02", { open: false, tag: "MAIN", n: N1 })}
<svg class="wire"><path pathLength="100" id="s02-wall" d="M${AT.x + 402} 236V640"/></svg>
${FLY.map((_, i) => plainSheet(`s02-f${i}`)).join("")}
<div class="big" id="s02-big"><svg viewBox="0 0 ${BIG.w} ${BIG.h}"><path d="M0 0H${BIG.w - 62}L${BIG.w} 62V${BIG.h}H0Z"/><path class="f" d="M${BIG.w - 62} 0V62H${BIG.w}"/></svg><div class="txt" id="s02-txt"><pre style="top:50px">TextControlElement* text_control = EnclosingTextControl(position);</pre><pre style="top:108px">if (!text_control || <span class="hot">text_control->IsDisabledFormControl()</span>) {</pre><i class="un" id="s02-un"></i><div class="ask" id="s02-ask">is this box turned off?</div><pre style="top:262px">  return nullptr;</pre><pre style="top:312px">}</pre></div></div>
${fixSheet("s02-fix", { x: WAIT.x, y: WAIT.list, label: "the fix" })}
<div class="num" id="s02-n">933</div><div class="say" id="s02-nt">changes a day, from people and robots</div><div class="lab" id="s02-ns">OUR COUNT, 7 NOVEMBER TO 16 DECEMBER 2026</div>`;
  },
  motion: act(({ S, T, k, w, tw, hold, show, gone, rise, hop, line, fig, $, $$, G }) => {
    fig();
    k.drawPlate($("#s02-L"), S + 0.1, 1.9);
    tw("#s02-L .pile", { opacity: 0 }, { opacity: 1 }, S + 0.7, 0.6, "none");
    hold("#s02-tag", { opacity: 0 });
    for (let i = G.N0; i < G.N1; i++) hold("#s02-s" + i, { opacity: 0 });
    // the fix, close enough to read
    tw("#s02-big", { x: 250, y: 20, scaleX: 0.09, scaleY: 0.32, opacity: 0, rotation: 5 }, { x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1, rotation: 0 }, S + 0.1, 0.8, "expo.out");
    show("#s02-txt", S + 0.5, 0.35);
    hop("#s02-L", w("code") - 0.02, 1.02);
    k.strike($("#s02-un"), w("is") - 0.12, 0.6);
    rise("#s02-ask", w("is"), 18, 0.55);
    // folded small, it tries the trunk ...
    const t = w("nobody") - 0.1;
    gone("#s02-txt", t, 0.2);
    tw("#s02-big", { x: 0, y: 0, scaleX: 1, scaleY: 1 }, { x: 286, y: 4, scaleX: 0.083, scaleY: 0.319 }, t + 0.1, 0.5, "power3.inOut");
    gone("#s02-big", t + 0.5, 0.14);
    hold("#s02-fix", { opacity: 0 });
    show("#s02-fix", t + 0.44, 0.14);
    const hit = w("put") + 0.1;
    tw("#s02-fix", { x: 0, y: 0, rotation: 0 }, { x: -402, y: 96, rotation: -9 }, hit - 0.45, 0.45, "power2.in");
    line("#s02-wall", hit - 0.05, 0.16);
    gone("#s02-wall", hit + 0.35, 0.5);
    tw("#s02-fix", { x: -402, y: 96, rotation: -9 }, { x: 0, y: 0, rotation: 0 }, hit + 0.03, 0.85, "expo.out");
    tw("#s02-L", { x: 0 }, { x: -6 }, hit, 0.07, "power2.out");
    tw("#s02-L", { x: -6 }, { x: 0 }, hit + 0.07, 0.4, "elastic.out(1, 0.5)");
    // ... as anybody else would be: they are all there, and all hang on the same one
    const e = t + 0.3;
    for (let i = 0; i < G.desks; i++) tw("#s02-d" + i, { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, e + ((i * 7) % G.desks) * 0.035, 0.4, "power3.out");
    line("#s02-cords path", w("shares") - 0.1, 0.7, 0.02);
    hop("#s02-L", w("one", 1) + 0.05, 1.03);
    tw("#s02-tag", { rotation: -34, opacity: 0, y: -20 }, { rotation: 0, opacity: 1, y: 0 }, w("main") - 0.15, 1.1, "elastic.out(1, 0.45)");
    // their changes
    const g = w("nine") - 0.5;
    G.fly.forEach(([x, y], i) => {
      const at = g + i * 0.235;
      tw("#s02-f" + i, { x: x - 15, y: y - 60, opacity: 0, scale: 0.6, rotation: 0 }, { x: x - 15, y: y - 66, opacity: 1, scale: 1, rotation: -4 }, at, 0.2, "power2.out");
      tw("#s02-f" + i, { x: x - 15, y: y - 66 }, { x: 330, y: 300 }, at + 0.2, 0.62, "power2.inOut");
      tw("#s02-f" + i, { opacity: 1 }, { opacity: 0 }, at + 0.74, 0.1, "none");
    });
    for (let i = G.N0; i < G.N1; i++) {
      const at = g + 0.85 + (i - G.N0) * 0.52;
      tw("#s02-s" + i, { y: -150, opacity: 0 }, { y: 0, opacity: 1 }, at, 0.4, "power2.in");
    }
    tw("#s02-n", { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, w("nine") - 0.15, 0.6, "power3.out");
    k.countUp($("#s02-n"), w("nine") - 0.15, 1.1, 0, 933);
    rise("#s02-nt", w("changes") - 0.1);
    show("#s02-ns", w("hundred") + 0.1, 0.4);
  }, { N0, N1, desks: DESK.length, fly: FLY.map((i) => [DESK[i].x, DESK[i].y]) }),
  sfx(ctx) {
    const hit = ctx.word("put") + 0.1, g = ctx.word("nine") - 0.5;
    return [
      { name: "page", at: ctx.word("nobody"), vol: 0.22 },
      { name: "lock", at: hit, vol: 0.3 },
      { name: "tick", at: ctx.word("main") + 0.1, vol: 0.2 },
      ...[0, 3, 6, 9, 12].map((i) => ({ name: "page", at: g + i * 0.235 + 0.7, vol: 0.08 })),
    ];
  },
};
