// 01 Where should it live? An empty tram, and a blue umbrella on its rail. The tram closes down to
// one window to make room for what the office writes: the record, a name for every fact. Behind it,
// the next thing in, with a fact the umbrella does not have. Then an empty place, and a question.
import { Art } from "../../assets/plates/src/ink.mjs";
import { shut, tag } from "../../assets/plates/src/parts.mjs";
import { TROMBONE, card, cardCss } from "./_card.mjs";
import { at, base, own } from "./_mount.mjs";

const X = 1046, Y = 226, F = { font: 28, lh: 41, pad: [20, 26] };
export default {
  id: "01",
  css: `${base("#s01")}${cardCss("#s01")}
#s01 .dkk { fill: var(--ink); }
#s01 .two { opacity: .9; } #s01 .two .rl b, #s01 .two .rl i { color: var(--muted); }
#s01-cam { clip-path: inset(0px 63px 0px 0px); }
#s01 #s01-q { font-size: 250px; line-height: 1; }`,
  html(ctx) {
    const u = new Art();
    shut(u, 340, 318, 1.06, { m: "a", d: "a", f: "kf" });
    return `<div class="pw" id="s01-cam">${own(ctx.plate("tram"), "01")}</div>
<svg class="over" viewBox="0 0 1920 1080"><g id="s01-wall"><path stroke-width="2.6" d="M1857 204V870"/><path class="d2" stroke-width="1.3" d="M1849 212V862"/></g>
<g id="s01-umb">${u.svg()}<g id="s01-tag">${tag(362, 438, "1042", { s: 1.12 })}</g></g></svg>
<div class="lab" id="s01-off" ${at(X, 184)}>THE LOST PROPERTY OFFICE</div>
<svg class="over" viewBox="0 0 1920 1080"><path id="s01-place" class="d2" stroke-width="2.2" stroke-dasharray="3 9" d="M1290 414H1810V827H1290Z"/></svg>
<div class="big acc c" id="s01-q" ${at(1510, 500, 300)}>?</div>
${card("s01-b", { x: 1290, y: 412, w: 520, ...F, lines: TROMBONE, under: true, cls: "two" })}
${card("s01-a", { x: X, y: Y, w: 462, ...F, u: [1, 2, 3, 4, 5, 6, 7] })}
<div class="big" id="s01-json" ${at(X, 688)}>JSON</div>
<div class="lab" id="s01-made" ${at(X, 842)}>MADE-UP RECORDS, REALLY TIMED</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), $$ = (s) => k.$$(s, el), w = (x, n) => k.word(seg, x, n), off = { immediateRender: false };
    const four = w("four"), off0 = w("the", 0), wr = w("writes"), rec = w("record"), nm = w("name"), js = w("JSON"), wh = w("where");
    // the tram, running
    tl.fromTo($("#s01-cam"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S);
    tl.fromTo($(".mv"), { x: 0 }, { x: -520, duration: T, ease: "none" }, S);
    tl.fromTo($(".fall"), { x: 40, y: -150 }, { x: -52, y: 138, duration: T, ease: "none" }, S);
    tl.fromTo($("#s01-umb"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.1);
    const sw = [[0, 3.4, -2.8, 1.5], [1.5, -2.8, 2.2, 1.5], [3.0, 2.2, -1.6, 1.5], [4.5, -1.6, 1.1, 1.5], [6.0, 1.1, -0.7, 1.5], [7.5, -0.7, 0.4, 1.5], [9.0, 0.4, 0, 1.4]];
    sw.forEach(([t, a, b, d], i) => tl.fromTo($("#s01-umb"), { rotation: a, svgOrigin: "340 318" }, { rotation: b, svgOrigin: "340 318", duration: d, ease: "sine.inOut", immediateRender: i === 0 }, S + t));
    // the line's number, on its word
    tl.fromTo($(".K-four .sf"), { scale: 1 }, { scale: 1.16, duration: 0.25, ease: "power2.out", transformOrigin: "50% 50%", yoyo: true, repeat: 1 }, four);
    // the tram closes down to its first window
    const a = off0 - 0.15;
    tl.fromTo($("#s01-cam"), { clipPath: "inset(0px 63px 0px 0px)" }, { clipPath: "inset(0px 952px 0px 0px)", duration: 1.15, ease: "power3.inOut" }, a);
    tl.fromTo($("#s01-wall"), { x: 0 }, { x: -889, duration: 1.15, ease: "power3.inOut" }, a);
    tl.fromTo($("#s01-wall"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.1);
    k.rise($("#s01-off"), w("property") + 0.1, { y: 10, dur: 0.5 });
    // the record
    k.rise($("#s01-a"), a + 0.7, { y: 34, dur: 0.6 });
    $$("#s01-a .rl > span").forEach((e, i) => tl.fromTo(e, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: i === 0 || i === 8 ? 0.08 : 0.26, ease: "steps(14)" }, wr + i * 0.262));
    tl.fromTo($("#s01-tag"), { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.5, ease: "back.out(1.6)" }, rec);
    k.strike($$("#s01-a .rl u"), nm, 0.34, 0.15);
    k.fade($("#s01-made"), w("with"), 0.5);
    // the next thing in has other facts
    tl.fromTo($("#s01-b"), { opacity: 0, x: -130, y: -60 }, { opacity: 1, x: 0, y: 0, duration: 0.75, ease: "power3.out" }, w("every"));
    tl.fromTo($("#s01-json"), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, js - 0.06);
    // an empty place
    tl.fromTo($("#s01-b"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", ...off }, wh - 0.1);
    k.fade($("#s01-place"), wh - 0.15, 0.4);
    k.pop($("#s01-q"), w("live") - 0.12, { from: 0.7 });
  },
  sfx: (ctx) => [{ name: "page", at: ctx.word("the", 0), vol: 0.2 }, { name: "keys", at: ctx.word("writes"), vol: 0.3 }, { name: "tick", at: ctx.word("JSON"), vol: 0.25 }],
};
