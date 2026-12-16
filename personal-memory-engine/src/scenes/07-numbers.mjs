// 07 Numbers that say what it is about. Next week's question will use other words, so its card
// is still empty. The machine from under the stairs, close up, prints the first six of the real
// numbers the lab got for the remark, and all 512 stand under it. Then why this happens at home:
// the study that turned such numbers back into words.

import { css, house, homeLabel, card, mini, drawerFront, REMARK } from "./_parts.mjs";
import { PRESS, drawer } from "../../assets/plates/src/house-geo.mjs";
import { TK } from "../../assets/plates/src/ticker-geo.mjs";

const [dx, dy, dw, dh] = drawer(0);
const SIX = "-0.028  0.002  -0.006  -0.042  0.002  0.048 ...";
export default {
  id: "07",
  css: `
${css("#s07")}
#s07 .sheet [class*="K-trace"] { color: var(--link); }
#s07 .nextcard { position: absolute; left: 1330px; top: 342px; width: 476px; height: 92px; }
#s07 .nextcard svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
#s07 .nextcard path { fill: none; stroke: var(--ink2); stroke-width: 2; stroke-dasharray: 8 7; }
#s07 .nextcard i { position: absolute; left: 20px; top: 27px; font: italic var(--serif-w) 30px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s07 .six { position: absolute; left: ${TK.x + 152}px; top: ${TK.tape.y + 9}px; font: 500 18.5px/28px "JetBrains Mono", monospace; letter-spacing: -0.5px; color: var(--link); white-space: pre; }
#s07 .big { position: absolute; left: 996px; top: 738px; font: var(--display-w) 138px/1 var(--display); color: var(--ink); letter-spacing: -0.02em; }
#s07 .ring { fill: none; stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; }
`,
  html(ctx) {
    const day1 = ["night", "light", "hands3", "row0", "row1", "row2", "row3", "row4"];
    return `${ctx.fig(4, "WHAT IT IS ABOUT, AS NUMBERS")}
${house(ctx, "s07", { on: ["press"], hide: day1 })}
${homeLabel("s07")}
<div class="sheet" id="s07-tk">${ctx.plate("ticker")}</div>
<svg class="ov" viewBox="0 0 1920 1080">${drawerFront({ id: "s07-d0", x: dx, y: dy, w: dw, h: dh })}
<ellipse class="ring" pathLength="100" id="s07-ring" cx="${PRESS[0] + 4}" cy="${PRESS[1] + 2}" rx="50" ry="46"/>
${mini({ id: "s07-go", me: true, x: 1132, y: 440, w: 78, h: 46 })}</svg>
${card({ id: "s07-card", me: true, x: 1330, y: 214, w: 476, h: 106, lines: REMARK, size: 31 })}
<div class="nextcard" id="s07-next"><svg viewBox="0 0 476 92"><path d="M1,1H457L475,19V91H1Z"/></svg><i id="s07-nx">next week, in other words: ?</i></div>
<div class="six" id="s07-six">${SIX}</div>
<div class="fine" id="s07-fine" style="left:1000px;top:686px;font-size:17px">All 512, from the lab's model. The project's own makes 384.</div>
<div class="big" id="s07-big">92</div>
<div class="tag" id="s07-of" style="left:1136px;top:746px">OF 100 SHORT TEXTS REBUILT, WORD FOR WORD</div>
<div class="say" id="s07-how" style="left:1136px;top:778px">from numbers like these, with other models</div>
<div class="fine" id="s07-who" style="left:1136px;top:822px;font-size:17px;line-height:1.45">"Text Embeddings Reveal (Almost) As Much As Text",<br>Morris, Kuleshov, Shmatikov and Rush, 2023</div>`;
  },
  motion(tl, S, T, k, seg) {
    const { $, $$ } = k, w = (x, n) => k.word(seg, x, n), shapes = "path,line,circle,ellipse,rect";
    const tk = $("#s07-tk"), g = (c) => $(".K-" + c, tk);
    k.fade($("#s07 .fig"), S + 0.05, 0.3);
    k.rise($("#s07-card"), S + 0.1, { y: 12, dur: 0.5 });
    for (const [c, at] of [["base", 0.15], ["works", 0.3]]) {
      k.fade(g(c), S + at, 0.35);
      k.draw($$(shapes, g(c)), S + at, 0.55, 0.9);
    }
    k.fade($("#s07-next"), S + 0.7, 0.5);
    k.draw($$(shapes, g("axis")), S + 0.9, 0.9, 0.1); // the line the numbers will stand on
    k.rise($("#s07-nx"), w("other") - 0.15, { y: 8 });
    // the message goes in
    const m = w("message") - 0.1, n = w("numbers"), go = $("#s07-go");
    k.fade(go, m - 0.05, 0.15);
    tl.fromTo(go, { x: 1372, y: 268, scale: 1 }, { x: 1180, y: 330, scale: 0.8, duration: 0.4, ease: "power1.in" }, m);
    tl.fromTo(go, { x: 1180, y: 330, scale: 0.8 }, { x: 1132, y: 474, scale: 0.35, duration: 0.3, ease: "power1.in", immediateRender: false }, m + 0.4);
    tl.fromTo(go, { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, m + 0.62);
    // the wheels turn while the tape runs
    const t0 = m + 0.3, t1 = w("about") + 0.7;
    tl.fromTo($(".gr1", tk), { rotation: 0, svgOrigin: "1110 402" }, { rotation: 260, svgOrigin: "1110 402", duration: t1 - t0, ease: "sine.inOut" }, t0);
    tl.fromTo($(".gr2", tk), { rotation: 0, svgOrigin: "1168 430" }, { rotation: -440, svgOrigin: "1168 430", duration: t1 - t0, ease: "sine.inOut" }, t0);
    const tape = g("tape");
    tl.fromTo(tape, { clipPath: "inset(-5% 100% -5% 0%)" }, { clipPath: "inset(-5% 0% -5% 0%)", duration: 1.3, ease: "power1.inOut" }, n - 0.1);
    tl.fromTo($("#s07-six"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.2, ease: "power1.inOut" }, n);
    // all of them
    for (let i = 0; i < 8; i++) k.draw($$(shapes, g("trace" + i)), n + 0.5 + i * 0.14, 0.45, 0);
    k.draw($$(shapes, g("cut")), n + 1.7, 0.3, 0);
    k.fade($("#s07-fine"), w("about") + 0.1, 0.5);
    // at home too, and the reason
    k.draw([$("#s07-ring")], w("home") - 0.1, 0.6, 0);
    const b = w("because") - 0.05;
    k.rise($("#s07-big"), b, { y: 20, dur: 0.6 });
    k.rise($("#s07-of"), b + 0.2, { y: 8 });
    k.rise($("#s07-how"), b + 0.45, { y: 8 });
    k.rise($("#s07-who"), b + 0.7, { y: 8 });
  },
  sfx(ctx) {
    const S = ctx.seg.start, n = ctx.word("numbers");
    return [{ name: "pencil", at: S + 0.15, vol: 0.16 }, { name: "page", at: ctx.word("message"), vol: 0.2 }, { name: "keys", at: n - 0.05, vol: 0.24 }, { name: "keys", at: n + 0.7, vol: 0.18 }, { name: "seal", at: ctx.word("because"), vol: 0.2 }];
  },
};
