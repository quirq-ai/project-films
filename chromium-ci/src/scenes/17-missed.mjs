// 17 · How the mistake got in. The same way as the fix: an earlier change lies deeper in the pile,
// and it went past the same three shelves. It did what it set out to do, and one thing more. Below,
// the cursor's tests as they were then, with the gap nobody had seen.

import { act } from "./_act.mjs";
import { cards, cardsCss, cardsHead } from "./_cards.mjs";
import { AT, PILE, plainSheet, trunk, trunkCss } from "./_trunk.mjs";

const OLD = 22, OY = AT.y + PILE.y - OLD * PILE.step - 3;
const B = { x: 972, y: 204, w: 838, h: 466 };
const RUNS = "xxxxxxvvvvvvxv"; // seven that failed, six that passed, and the one that let it in
const F = [{ y: 70 }, { y: 206 }], FX = 36, FW = 470, FH = 76;
const field = (i, text, cls) => `<g class="fd ${cls}" id="s17-fd${i}"><rect x="${FX}" y="${F[i].y}" width="${FW}" height="${FH}" rx="3"/></g><path class="cur" id="s17-cu${i}" d="M${FX + 24 + [98, 98][i]} ${F[i].y + 15}v${FH - 30}"/>`;
export default {
  id: "17",
  css: `${trunkCss("#s17")}${cardsCss("#s17")}
#s17 .q { position: absolute; left: 982px; font: var(--display-w) 92px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s17 .q.hot { color: var(--link); }
#s17 .old path { stroke: var(--link); stroke-width: 2.4; }
#s17 .big { position: absolute; left: ${B.x}px; top: ${B.y}px; width: ${B.w}px; height: ${B.h}px; transform-origin: 0 50%; }
#s17 .big > svg { position: absolute; inset: 0; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.2; stroke-linejoin: round; stroke-linecap: round; }
#s17 .fd rect { fill: var(--bg); }
#s17 .fd.off rect { fill: color-mix(in oklab, var(--ink) 16%, var(--bg)); stroke: color-mix(in oklab, var(--ink) 55%, var(--bg)); }
#s17 .cur { stroke: var(--link); stroke-width: 5; }
#s17 .in { position: absolute; left: ${FX + 22}px; font: 400 33px/${FH}px Georgia, serif; color: var(--ink); white-space: nowrap; }
#s17 .in.off { color: color-mix(in oklab, var(--ink) 66%, var(--bg)); }
#s17 .what { left: ${FX}px; font-size: 34px; }
#s17 .say.r { left: ${FX + FW + 108}px; font-size: 38px; }
#s17 #s17-one { left: ${FX}px; top: 306px; }
#s17 .runs { stroke-width: 4; }
#s17 .runs .v { opacity: .5; stroke-width: 3.2; }
#s17 #s17-back { left: ${FX}px; top: 412px; font-size: 35px; }
#s17 #s17-runt { left: 420px; top: 424px; font-size: 16.5px; }
`,
  html(ctx) {
    const mark = (c, i) => { const x = FX + 14 + i * 57, y = 374; return c === "x" ? `<path class="x" id="s17-u${i}" d="M${x - 12} ${y - 12}l24 24M${x + 12} ${y - 12}l-24 24"/>` : `<path class="v" id="s17-u${i}" d="M${x - 13} ${y + 1}l9 10l18 -21"/>`; };
    const lampish = (i, ok) => `<g id="s17-j${i}" transform="translate(${FX + FW + 56} ${F[i].y + FH / 2})"><circle r="31" style="fill:${ok ? "var(--link)" : "var(--bg)"}"/><path style="stroke-width:6;${ok ? "stroke:var(--bg)" : ""}" d="${ok ? "M-14 1L-4 12L15 -11" : "M-12 -12L12 12M12 -12L-12 12"}"/></g>`;
    return `${ctx.fig(14, "AN EARLIER CHANGE")}
${trunk(ctx, "s17", { tag: "MAIN", n: 42, fix: 30, rings: ["list", "jobs", "tests"] })}
<div id="s17-ask"><div class="q" id="s17-q0" style="top:256px">How did the</div><div class="q" id="s17-q1" style="top:354px">mistake get in?</div><div class="q hot" id="s17-q2" style="top:482px">The same way.</div></div>
${plainSheet("s17-fly", { w: 64, h: 80 })}
<div class="big" id="s17-big"><svg viewBox="0 0 ${B.w} ${B.h}"><path class="pf" d="M0 0H${B.w - 46}L${B.w} 46V${B.h}H0Z"/><path class="pf" d="M${B.w - 46} 0V46H${B.w}"/></svg>
<div id="s17-body"><svg style="position:absolute;inset:0;overflow:visible;fill:none;stroke:var(--ink);stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round" viewBox="0 0 ${B.w} ${B.h}" width="${B.w}" height="${B.h}">${field(0, "", "")}${field(1, "", "off")}${lampish(0, true)}${lampish(1, false)}<g class="runs">${[...RUNS].map(mark).join("")}</g></svg>
<div class="say what" id="s17-w0" style="top:22px">in a box you can only read</div><div class="in" id="s17-i0" style="top:${F[0].y}px">You can read this</div><div class="say r" id="s17-r0" style="top:${F[0].y + 15}px">meant</div>
<div class="say what" id="s17-w1" style="top:160px">in a greyed-out box</div><div class="in off" id="s17-i1" style="top:${F[1].y}px">You can't type here</div><div class="say r" id="s17-r1" style="top:${F[1].y + 15}px">by accident</div>
<div class="lab" id="s17-one">AN IMPROVEMENT THAT WENT ONE STEP TOO FAR.</div>
<div class="say" id="s17-back">turned back seven times</div><div class="lab" id="s17-runt">ITS RUNS IN ORDER. THE LAST LET IT IN.</div></div></div>
${cardsHead("s17-head", "THE CURSOR'S TESTS, BEFORE THE FIX")}${cards("s17")}`;
  },
  motion: act(({ S, T, k, w, tw, hold, show, gone, rise, hop, mid, line, fig, $, $$, G }) => {
    fig();
    tw("#s17-tk", { opacity: 0, x: -24 }, { opacity: 1, x: 0 }, S + 0.05, 0.7, "power3.out");
    // the question, and the short answer
    tw("#s17-q0", { opacity: 0, y: 28 }, { opacity: 1, y: 0 }, w("how") - 0.1, 0.5, "power3.out");
    tw("#s17-q1", { opacity: 0, y: 28 }, { opacity: 1, y: 0 }, w("mistake") - 0.1, 0.5, "power3.out");
    tw("#s17-q2", { opacity: 0, y: 28 }, { opacity: 1, y: 0 }, w("The") - 0.1, 0.5, "power3.out");
    ["list", "jobs", "tests"].forEach((r, i) => { tw("#s17-rg-" + r, { opacity: 0 }, { opacity: 1 }, w("same") - 0.05 + i * 0.14, 0.2, "none"); tw("#s17-rg-" + r, { opacity: 1 }, { opacity: 0 }, w("change") + 0.5, 0.5, "none"); });
    const c = w("way") - 0.1;
    show("#s17-head", c, 0.4);
    for (let i = 0; i < 9; i++) if (i !== 4) tw("#s17-c" + i, { opacity: 0, y: 22 }, { opacity: 1, y: 0 }, c + i * 0.06, 0.45, "power3.out");
    show("#s17-gap", c + 0.4, 0.5);
    hold("#s17-gap2", { opacity: 0 });
    // the earlier change is drawn out of the pile
    const a = w("An") - 0.15;
    gone("#s17-ask", a - 0.1, 0.25);
    tw("#s17-s22", { x: 0, opacity: 1 }, { x: 60, opacity: 1 }, a - 0.1, 0.35, "power2.inOut");
    tw("#s17-s22", { x: 60, opacity: 1 }, { x: 110, opacity: 0 }, a + 0.25, 0.15, "power2.in");
    tw("#s17-fly", { x: 470, y: G.oy - 40, opacity: 0, rotation: -80, scaleX: 0.5 }, { x: 600, y: G.oy - 46, opacity: 1, rotation: -20, scaleX: 1 }, a + 0.15, 0.25, "power2.out");
    tw("#s17-fly", { x: 600, y: G.oy - 46, rotation: -20 }, { x: 990, y: 396, rotation: 0 }, a + 0.4, 0.4, "power2.inOut");
    gone("#s17-fly", a + 0.78, 0.08);
    tw("#s17-big", { opacity: 0, scaleX: 0.08, scaleY: 0.18 }, { opacity: 1, scaleX: 1, scaleY: 1 }, a + 0.72, 0.55, "expo.out");
    // what it was for: the box first, then its cursor, its name, and that it was meant
    const b = w("put") - 0.1, cu = w("cursor") - 0.05;
    show("#s17-fd0", b, 0.3);
    show("#s17-i0", b + 0.05, 0.3);
    tw("#s17-cu0", { opacity: 0 }, { opacity: 1 }, cu, 0.05, "none");
    show("#s17-w0", w("boxes") - 0.1, 0.3);
    tw("#s17-j0", { opacity: 0 }, { opacity: 1 }, w("read") - 0.05, 0.2, "none");
    tw("#s17-r0", { opacity: 0, x: -12 }, { opacity: 1, x: 0 }, w("read"), 0.35);
    // and what it did besides
    const d = w("and") - 0.1, cv = w("accident") - 0.05;
    show("#s17-fd1", d, 0.3);
    show("#s17-i1", d + 0.05, 0.3);
    tw("#s17-cu1", { opacity: 0 }, { opacity: 1 }, cv, 0.05, "none");
    tw("#s17-j1", { opacity: 0 }, { opacity: 1 }, cv, 0.2, "none");
    tw("#s17-r1", { opacity: 0, x: -12 }, { opacity: 1, x: 0 }, cv + 0.05, 0.35);
    show("#s17-w1", w("greyed-out") - 0.1, 0.3);
    show("#s17-one", w("greyed-out") + 0.35, 0.4);
    for (let i = 0, t = cu + 0.5; t < S + G.dur; i++, t += 0.5) tw("#s17-cu0", { opacity: i % 2 ? 0 : 1 }, { opacity: i % 2 ? 1 : 0 }, t, 0.001, "none");
    for (let i = 0, t = cv + 0.5; t < S + G.dur; i++, t += 0.5) tw("#s17-cu1", { opacity: i % 2 ? 0 : 1 }, { opacity: i % 2 ? 1 : 0 }, t, 0.001, "none");
    // turned back, seven times
    const u = w("turned") - 0.1;
    for (let i = 0; i < 14; i++) tw("#s17-u" + i, { opacity: 0, scale: 1.7 }, { opacity: G.runs[i] === "x" ? 1 : 0.55, scale: 1 }, u + i * 0.095, 0.16, "power2.out", mid);
    rise("#s17-back", w("seven") - 0.1, 12);
    show("#s17-runt", w("times"), 0.4);
    // but nothing looked here
    const n = w("test") - 0.1;
    tw("#s17-gap2", { opacity: 0, scale: 1.16 }, { opacity: 1, scale: 1 }, n, 0.45, "power2.out");
    hop("#s17-gap2", w("that") - 0.1, 1.07);
  }, { oy: OY, dur: 16.42, runs: RUNS }),
  sfx(ctx) {
    const u = ctx.word("turned") - 0.1;
    return [
      { name: "page", at: ctx.word("An") - 0.1, vol: 0.2 },
      { name: "tick", at: ctx.word("read"), vol: 0.2 },
      { name: "tick", at: ctx.word("accident"), vol: 0.24 },
      ...[0, 1, 2, 3, 4, 5, 12].map((i) => ({ name: "tick", at: u + i * 0.095, vol: 0.14 })),
      { name: "lock", at: ctx.word("test"), vol: 0.16 },
    ];
  },
};
