// 16 · Seven days, one under the other. Dawn. The forty goes back into the file and back onto the
// branch; the picker, let through by the right heading, takes it, and it fits. Your line has lain
// there all the while. It comes apart at its commas and folds into nine short lines, exactly the
// ones Black wrote (lab/out.txt, part 8), each of them left of the mark for 40. Then its own words,
// and a second of quiet.

import { act } from "./_act.mjs";
import { cakeSvg, file, LOW, SC, stageCss, STRIP, theApple, theBanana, thePicker, tree } from "./_stage.mjs";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const FS = 21, CW = FS * 0.6, LH = 28, X = LOW.x + 26, Y = LOW.y + 50;
// every piece: its text, its first character in the line, its indent and its row in the folded code
let at = 8;
const PIECES = [["week = [", 0, 0], ...DAYS.map((d) => { const p = [`"${d}"${d === "Sunday" ? "" : ","}`, at, 4]; at += d.length + 4; return p; }), ["]", 84, 0]]
  .map(([t, n, ind], i) => ({ t, left: X + ind * CW, top: Y + i * LH, dx: STRIP.x + STRIP.tx + n * SC - (X + ind * CW), dy: STRIP.y + STRIP.h / 2 - (Y + (i + 0.5) * LH) }));
const M40 = X + 40 * CW;

export default {
  id: "16",
  css: `${stageCss("#s16")}
#s16 .pc { position: absolute; font: 500 ${FS}px/${LH}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; transform-origin: 0 50%; }
#s16 .m40 { position: absolute; left: ${M40.toFixed(1)}px; top: ${LOW.y + 44}px; width: 3px; height: ${LOW.h - 46}px; background: var(--link); transform-origin: 50% 0; }
#s16 #s16-l40 { position: absolute; right: 18px; color: var(--link); font-weight: 700; }
#s16 #s16-said { left: 760px; top: 634px; width: 840px; height: 244px; }
#s16 #s16-said .out { padding-top: 8px; font-size: 27px; } #s16 #s16-said .row { height: 45px; }
`,
  html(ctx) {
    return `${ctx.fig(11, "THE SAME LINE, AFTER. LOCAL RUN, BLACK 24.8.0")}
${tree(ctx, "s16", "black")}${theBanana("s16-ban")}${thePicker("s16", theApple("s16-apple"))}
${file("s16", { head: "black", val: "banana" })}
<div class="mono-l" id="s16-n" style="left:${STRIP.x + 4}px;top:648px">YOUR CODE, week.py</div>
<div class="low" id="s16-code"><div class="fbar"><svg viewBox="0 0 19 22"><path d="M2 1H12L17 6V21H2ZM12 1V6H17"/></svg>week.py<span id="s16-l40">40</span></div></div><div class="m40" id="s16-m40"></div>
<div class="strip" id="s16-strip"></div>
${PIECES.map((p, i) => `<div class="pc" id="s16-p${i}" style="left:${p.left.toFixed(2)}px;top:${p.top}px">${p.t}${i === 7 ? `<span id="s16-comma">,</span>` : ""}</div>`).join("")}
<div class="low dk" id="s16-said"><div class="fbar"><i></i><i></i><i></i><span style="margin-left:12px">LOCAL RUN · BLACK 24.8.0</span></div><div class="out"><div class="row"><span class="ps">$ </span>black week.py</div><div class="row">reformatted week.py</div><div class="row">All done!${cakeSvg("s16-cake")}</div><div class="row">1 file reformatted.</div></div></div>`;
  },
  motion: act(({ S, w, tw, show, rise, gone, lit, hold, hang, fig, G, $, $$ }) => {
    fig();
    const { P, s } = G;
    // your line, at its place, all the while
    hold("#s16-code, #s16-m40, #s16-l40, #s16-said, #s16-comma", { opacity: 0 });
    tw("#s16-strip", { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, S + 0.35, 0.5, "power3.out");
    show(".pc", S + 0.4, 0.4);
    show("#s16-n", S + 0.4, 0.4);
    P.forEach((p, i) => tw("#s16-p" + i, { x: p.dx, y: p.dy, scale: s }, { x: p.dx, y: p.dy, scale: s }, S, 0.05, "none"));
    // the forty back
    const f = w("forty") - 0.12;
    lit(6, w("give") - 0.1, w("long") - 0.2);
    tw("#s16-l6 .f", { opacity: 1 }, { opacity: 0 }, f - 0.08, 0.08, "none");
    tw("#s16-l6 .n", { opacity: 0 }, { opacity: 1 }, f, 0.08, "none");
    tw("#s16-ban", { opacity: 1, scale: 1, transformOrigin: "0 0" }, { opacity: 0, scale: 0.5, transformOrigin: "0 0" }, f - 0.08, 0.28, "power2.in");
    tw("#s16-apple", { opacity: 0, scale: 0.2, transformOrigin: "0 0" }, { opacity: 1, scale: 1, transformOrigin: "0 0" }, f + 0.15, 0.5, "back.out(1.5)");
    // it asks: up to the fruit. It checks: the fruit fits, and comes down with it
    tw("#s16 .pk", { y: -68 }, { y: -134 }, w("asks") - 0.25, 0.5, "power2.inOut");
    const c = w("checks") - 0.08;
    tw("#s16-apple", { y: 0 }, { y: 62 }, c, 0.26, "power2.in");
    tw("#s16 .pk", { y: -134 }, { y: -126 }, c + 0.24, 0.1, "power2.out");
    tw("#s16 .pk", { y: -126 }, { y: -44 }, c + 0.42, 0.75, "power2.inOut");
    tw("#s16-apple", { y: 62 }, { y: 144 }, c + 0.42, 0.75, "power2.inOut");
    // and your long line folds
    const z = w("folds") - 0.1;
    gone("#s16-n, #s16-strip", z, 0.45);
    show("#s16-code", z, 0.45);
    const go = (i, t) => tw("#s16-p" + i, { x: P[i].dx, y: P[i].dy, scale: s }, { x: 0, y: 0, scale: 1 }, t, 0.55, "power3.inOut");
    go(0, z + 0.05);
    for (let i = 1; i < 8; i++) go(i, z + 0.3 + (i - 1) * 0.27);
    go(8, z + 0.3 + 6 * 0.27 + 0.12);
    show("#s16-comma", z + 0.3 + 6 * 0.27 + 0.5, 0.1);
    tw("#s16-m40", { scaleY: 0, opacity: 1 }, { scaleY: 1, opacity: 1 }, w("under") - 0.2, 0.5, "power2.inOut");
    show("#s16-l40", w("under") - 0.1, 0.3);
    // its own words, and quiet
    rise("#s16-said", w("other") + 0.05, 14, 0.45);
  }, { P: PIECES.map(({ dx, dy }) => ({ dx: +dx.toFixed(2), dy: +dy.toFixed(2) })), s: STRIP.fs / FS }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("forty") - 0.1, vol: 0.16 },
      { name: "tick", at: ctx.word("asks"), vol: 0.14 },
      { name: "seal", at: ctx.word("checks") + 0.15, vol: 0.24 },
      { name: "page", at: ctx.word("folds"), vol: 0.2 },
      ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({ name: "tick", at: ctx.word("folds") + 0.6 + i * 0.27, vol: 0.09 })),
      { name: "bell", at: ctx.word("other") + 0.15, vol: 0.14 },
    ];
  },
};
