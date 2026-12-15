// 09 · The model can only ask. The same place. The letter has gone in; the model reaches for your
// file and the wall stops it, as before. What does come back is a slip of paper, twice: show me
// the file, then replace this line with that one. Both are the lab's own (LOCAL RUN).
import { L, inkCss } from "./_mount.mjs";
import { letter, letterCss, slipPath } from "./_letter.mjs";
import { BALL, insideCss, insideHtml } from "./_inside.mjs";

const SX = 694, SW = 596, A = { y: 212, h: 182 }, B = { y: 450, h: 272 };

export default {
  id: "09",
  css: `${inkCss("#s09")}${letterCss("#s09")}${insideCss("#s09")}
#s09 .slip { fill: var(--surface); stroke: var(--ink); stroke-width: 2.6; }
#s09 .st { position: absolute; left: ${SX + 36}px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s09 .say { position: absolute; left: ${SX + 36}px; font: italic var(--serif-w) 43px/1.1 var(--serif); color: var(--ink); white-space: nowrap; }
#s09 .cd { position: absolute; left: ${SX + 36}px; font: 500 21px/34px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); white-space: pre; }
#s09 .cd span { position: relative; display: inline-block; }
#s09 .cd u { position: absolute; left: -4px; right: -4px; bottom: 1px; height: 4px; background: var(--link); transform-origin: 0 50%; border-radius: 2px; }
#s09 .ask { position: absolute; left: ${(BALL[0] - 220).toFixed(0)}px; width: 440px; text-align: center; top: ${(BALL[1] + BALL[2] + 92).toFixed(0)}px; font: italic var(--serif-w) 36px/1 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const [bx, by, br] = BALL, e = ctx.esc;
    const lh = 136, lx = bx - 182, ly = 206;
    return `${ctx.fig(6, "LOCAL RUN · THE MODEL'S TWO ANSWERS, AS THEY CAME BACK")}
${insideHtml(ctx, "s09")}
<svg class="ink" viewBox="0 0 1920 1080">
${letter(lx, ly, lh, { n: 1, id: "s09-l", sw: 0.72 })}
<path ${L} class="d" id="s09-in" d="M${(lx + lh * 0.85 + 14).toFixed(0)} ${ly + lh / 2}C${bx + 20} ${ly + lh / 2} ${bx + 4} ${ly + lh / 2 + 20} ${bx} ${(by - br - 12).toFixed(0)}M${bx - 10} ${(by - br - 27).toFixed(0)}L${bx} ${(by - br - 11).toFixed(0)}L${bx + 11} ${(by - br - 26).toFixed(0)}"/>
<path ${L} class="slip" id="s09-s1" d="${slipPath(SX, A.y, SW, A.h)}"/>
<path ${L} class="slip" id="s09-s2" d="${slipPath(SX, B.y, SW, B.h)}"/>
<path ${L} class="a" id="s09-a1" d="M${(bx - br * 0.86).toFixed(0)} ${(by - br * 0.62).toFixed(0)}C${bx - br - 60} ${(by - br * 0.9).toFixed(0)} ${SX + SW + 70} ${A.y + A.h / 2} ${SX + SW + 14} ${A.y + A.h / 2}M${SX + SW + 31} ${A.y + A.h / 2 - 11}L${SX + SW + 14} ${A.y + A.h / 2}L${SX + SW + 31} ${A.y + A.h / 2 + 11}"/>
<path ${L} class="a" id="s09-a2" d="M${(bx - br - 14).toFixed(0)} ${(by + 50).toFixed(0)}C${bx - br - 50} ${(by + 60).toFixed(0)} ${SX + SW + 60} ${B.y + B.h / 2} ${SX + SW + 14} ${B.y + B.h / 2}M${SX + SW + 31} ${B.y + B.h / 2 - 11}L${SX + SW + 14} ${B.y + B.h / 2}L${SX + SW + 31} ${B.y + B.h / 2 + 11}"/>
</svg>
<div class="st" id="s09-t1" style="top:${A.y + 28}px">FIRST</div>
<div class="say" id="s09-q1" style="top:${A.y + 54}px">Show me the file.</div>
<div class="cd" id="s09-c1" style="top:${A.y + 116}px"><span>${e('read {"path": "hello.py"}')}</span></div>
<div class="st" id="s09-t2" style="top:${B.y + 28}px">THEN</div>
<div class="say" id="s09-q2" style="top:${B.y + 54}px">Replace this line with that one.</div>
<div class="cd" id="s09-c2" style="top:${B.y + 124}px">${e('edit {"path": "hello.py",')}
 ${e('"old": "')}<span>${e('    return \\"Hello, \\" + name')}<u id="s09-u1"></u></span>${e('",')}
 ${e('"new": "')}<span>${e('    return f\\"Hello, {name}\\"')}<u id="s09-u2"></u></span>${e('"}')}</div>
<div class="ask" id="s09-ask">can only ask</div>
<div class="small" id="s09-sm" style="left:121px;top:752px;white-space:pre">IN THE TEST, SEVEN READ FIRST.
CODEX AND MINI-SWE-AGENT WROTE
WITHOUT READING. AIDER HAD THE
FILE PASTED IN.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $("#s09-p .plate-svg");
    const part = (key) => Array.from(svg.querySelectorAll(".K-" + key + " path, .K-" + key + " line, .K-" + key + " circle"));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.drawPlate(svg, S, 1.5, { mainSpread: 0.3, detSpread: 0.5 });
    tl.fromTo(svg.querySelector(".K-sheet"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.25);
    k.draw(part("folder"), S + 0.05, 0.6, 0.2);
    k.draw(part("sheet"), S + 0.25, 0.5, 0.2);
    k.fade($("#s09-src"), S + 0.55, 0.4);
    k.draw(part("wall"), S + 0.15, 0.5, 0.5);
    k.draw(part("walld"), S + 0.5, 0.4, 0.5);
    k.draw(part("slot"), S + 0.8, 0.3, 0.1);
    k.draw(part("gate"), S + 0.85, 0.3, 0.1);
    k.rise([$("#s09-w1"), $("#s09-w2"), $("#s09-w3")], S + 0.3, { y: 12, dur: 0.5, stagger: 0.12 });
    // the letter has gone in
    tl.fromTo($("#s09-l"), { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, S + 0.35);
    tl.fromTo($$("#s09-l path, #s09-l rect, #s09-l circle"), { strokeDashoffset: 0 }, { strokeDashoffset: 0, duration: 0.1 }, S);
    k.draw([$("#s09-in")], w("model") - 0.2, 0.5, 0.1);
    // it reaches for the file, and the wall stops it
    const no = w("cannot") - 0.1;
    tl.fromTo(svg.querySelector(".K-sight"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, no - 0.02);
    tl.fromTo(part("sight"), { clipPath: "inset(-20px 0 -20px 100%)" }, { clipPath: "inset(-20px 0 -20px 0%)", duration: 0.7, ease: "power2.in" }, no);
    tl.fromTo(part("sight"), { strokeDashoffset: 0 }, { strokeDashoffset: 0, duration: 0.1 }, S);
    k.draw(part("stop"), w("file") - 0.05, 0.25, 0, "power3.out");
    const clear = w("ask") + 0.35;
    tl.fromTo(svg.querySelector(".K-stop"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none" }, clear);
    tl.fromTo(svg.querySelector(".K-sight"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, clear);
    k.rise($("#s09-ask"), w("ask") - 0.15, { y: 14, dur: 0.5 });
    // two slips
    const f1 = w("first") - 0.15;
    tl.fromTo($("#s09-s1"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, f1);
    k.draw([$("#s09-s1")], f1, 0.6, 0.1);
    k.draw([$("#s09-a1")], f1 - 0.1, 0.55, 0.1);
    k.fade($("#s09-t1"), f1 + 0.1, 0.3);
    k.rise($("#s09-q1"), w("show") - 0.12, { y: 12, dur: 0.45 });
    k.rise($("#s09-c1"), w("file", 1) - 0.1, { y: 10, dur: 0.4 });
    const f2 = w("then") - 0.15;
    tl.fromTo($("#s09-s2"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, f2);
    k.draw([$("#s09-s2")], f2, 0.6, 0.1);
    k.draw([$("#s09-a2")], f2 - 0.1, 0.55, 0.1);
    k.fade($("#s09-t2"), f2 + 0.1, 0.3);
    k.rise($("#s09-q2"), w("replace") - 0.12, { y: 12, dur: 0.45 });
    k.rise($("#s09-c2"), w("replace") + 0.1, { y: 10, dur: 0.4 });
    k.strike($("#s09-u1"), w("this") - 0.05, 0.3);
    k.strike($("#s09-u2"), w("that") - 0.05, 0.3);
    k.fade($("#s09-sm"), w("show") + 0.2, 0.5);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("file") + 0.02, vol: 0.2 },
      { name: "page", at: ctx.word("first") - 0.05, vol: 0.22 },
      { name: "page", at: ctx.word("then") - 0.05, vol: 0.22 },
    ];
  },
};
