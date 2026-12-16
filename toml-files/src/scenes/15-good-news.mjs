// 15 · A complaint is good news. The picture goes straight on from 14. The heading's name is taken
// out of the file again, as in 09, and its two letters trade places: while they move, nothing else
// does. Then the file and the name on the tree are right, the same command runs again, the picker
// may go up, and Black's own error comes (lab/out.txt, part 6). The film's strongest number is
// never spoken, so it stays up for four seconds. The counter turns to 1 on "somebody asked", and
// the last second is quiet.

import { act } from "./_act.mjs";
import { bigCss, bigPlate, BIG, cakeSvg, file, letterX, moon, moonCss, stageCss, term, theBanana, thePicker, tree } from "./_stage.mjs";

const cx = (i) => letterX(i) + BIG.cw / 2, cy = BIG.y + BIG.h / 2;
export default {
  id: "15",
  css: `${stageCss("#s15")}${moonCss("#s15")}${bigCss("#s15")}
#s15 .wl { left: 760px; top: 644px; }
#s15 .wn { left: 756px; top: 674px; font-size: 140px; color: var(--ink); }
#s15 .err { position: absolute; left: 26px; top: 112px; font: 500 24px/37px "JetBrains Mono", monospace; white-space: pre; }
#s15 .err b { color: var(--link); font-weight: 700; }
#s15 .res { position: absolute; left: 760px; width: 840px; display: flex; align-items: baseline; justify-content: space-between; border-top: 2px solid var(--line); padding-top: 18px; white-space: nowrap; }
#s15 .res span { font: 500 23px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); }
#s15 .res b { font: var(--display-w) 88px/1 var(--display); color: var(--ink); }
#s15 .res.on span { color: var(--ink); } #s15 .res.on b { color: var(--link); }
`,
  html(ctx) {
    const p = 'pathLength="100"';
    return `${ctx.fig(10, "BANANA, GIVEN TO ALL TEN. LOCAL RUN")}
<div id="s15-moon">${moon("s15")}</div>
${tree(ctx, "s15", "both")}${thePicker("s15")}${theBanana("s15-ban")}
${file("s15", { val: "banana" })}
${term("s15", "LOCAL RUN · BLACK 24.8.0", [["c", "black week.py"], ["", `All done!${cakeSvg("s15-cake")}`], ["", "1 file left unchanged."]])}
<div class="low dk" id="s15-term2"><div class="fbar"><i></i><i></i><i></i><span style="margin-left:12px">LOCAL RUN · BLACK 24.8.0</span></div><div class="out"><div class="row"><span class="ps">$ </span><span class="cmd" id="s15-cmd2">black week.py</span></div></div><div class="err" id="s15-err">Error: Invalid value for '-l' /
'--line-length': <b>'banana'</b> is not
a valid integer.</div></div>
<div class="mono-l wl" id="s15-wl" data-layout-allow-overlap>A SIMPLE WAY TO FIND OUT</div>
<div class="big wn" id="s15-wn">Write nonsense.</div>
${bigPlate("s15")}
<div class="res" id="s15-a" style="top:640px"><span>WRONG HEADING</span><b>10 of 10 silent</b></div>
<div class="res on" id="s15-b" style="top:760px"><span>RIGHT HEADING</span><b>10 of 10 complain</b></div>`;
  },
  motion: act(({ S, k, w, tw, show, rise, gone, lit, line, hold, type, hang, G, $, $$ }) => {
    hold("#s15-moon", { opacity: 1 });
    hold(".G-moon", { opacity: 0.5 });
    hold("#s15-term2, #s15-err, .G-balckT .right", { opacity: 0 });
    hold("#s15-l6 .hl", { opacity: 1 });
    // one step back, at the heading
    gone("#s15-wn, #s15-wl", w("step") - 0.15, 0.3);
    tw("#s15-l6 .hl", { opacity: 1 }, { opacity: 0 }, w("step") - 0.1, 0.3, "none");
    lit(5, w("step") - 0.05);
    line("#s15-lead", w("step") - 0.05, 0.5);
    tw("#s15-bp", { opacity: 0, scaleX: 0.9, transformOrigin: "0 50%" }, { opacity: 1, scaleX: 1 }, w("step") + 0.15, 0.4, "power3.out");
    show(".ltr", w("back") + 0.02, 0.35, { stagger: 0.05 });
    tw("#s15-c1, #s15-c2", { color: "var(--ink)" }, { color: "var(--link)" }, w("heading") + 0.1, 0.3, "none");
    // two letters trade places, and nothing else moves
    const at = w("the", 1) - 0.05, half = 0.52;
    tw("#s15-c1", { x: 0, y: 0 }, { x: G / 2, y: -54 }, at, half, "sine.in");
    tw("#s15-c1", { x: G / 2, y: -54 }, { x: G, y: 0 }, at + half, half, "sine.out");
    tw("#s15-c2", { x: 0, y: 0 }, { x: -G / 2, y: 46 }, at, half, "sine.in");
    tw("#s15-c2", { x: -G / 2, y: 46 }, { x: -G, y: 0 }, at + half, half, "sine.out");
    // then the file and the tree say it too
    const ok = at + 2 * half + 0.06;
    tw("#s15-l5 .wr", { opacity: 1 }, { opacity: 0 }, ok, 0.12, "none");
    tw("#s15-l5 .rt", { opacity: 0 }, { opacity: 1 }, ok, 0.12, "none");
    tw(".G-balckT .wrong", { opacity: 1 }, { opacity: 0 }, ok, 0.12, "none");
    tw(".G-balckT .right", { opacity: 0 }, { opacity: 1 }, ok, 0.12, "none");
    // run it again
    const run = w("run") + 0.1;
    tw("#s15-term2", { opacity: 0 }, { opacity: 1 }, run - 0.08, 0.06, "none");
    tw("#s15-term", { opacity: 1 }, { opacity: 0 }, run, 0.02, "none"); // it is covered by now
    type("#s15-cmd2", run, 0.5, 13);
    tw("#s15 .pk", { y: 0 }, { y: -68 }, run + 0.5, 0.45, "power2.inOut");
    // banana, it says
    const hit = w("Banana") - 0.02;
    [[-68, -58, 0.12], [-58, -68, 0.16], [-68, -62, 0.12], [-62, -66, 0.14]].reduce((t, [a, b, d]) => { tw("#s15 .pk", { y: a }, { y: b }, t, d, "sine.inOut"); return t + d; }, hit);
    hang("#s15-ban", hit, 7);
    show("#s15-err", hit + 0.05, 0.12);
    lit(6, hit, w("Good") - 0.2);
    // ten of ten
    gone(".bp, .ltr, #s15-lead", w("Good") - 0.75, 0.3);
    tw("#s15-l5 .hl", { opacity: 1 }, { opacity: 0 }, w("Good") - 0.7, 0.3, "none");
    rise("#s15-a", w("Good") - 0.15, 16, 0.45);
    rise("#s15-b", w("Good") + 0.15, 16, 0.45);
    // somebody asked
    k.counter(w("asked") - 0.05, "ASKED FOR IT", 1, 0.5);
  }, BIG.cw),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("back") - 0.1, vol: 0.16 },
      { name: "page", at: ctx.word("the", 1), vol: 0.16 },
      { name: "seal", at: ctx.word("right") + 0.1, vol: 0.2 },
      { name: "keys", at: ctx.word("run") + 0.12, vol: 0.2 },
      { name: "lock", at: ctx.word("Banana"), vol: 0.22 },
      { name: "tick", at: ctx.word("Good"), vol: 0.14 },
      { name: "bell", at: ctx.word("asked"), vol: 0.3 },
    ];
  },
};
