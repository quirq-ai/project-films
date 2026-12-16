// 05 · The harness writes a letter. The instrument from close up. The model looks for your file
// and its line of sight ends at the wall. Then the letter is written between them, a third at a
// time: your sentence, which comes in through the slot, the instructions, the tools. Every word on
// it was sent by the small harness of the lab (LOCAL RUN, lab/tiny.py, 635 bytes).
import { L, inkCss } from "./_mount.mjs";
import { letter, letterCss } from "./_letter.mjs";
import { BALL, SLOT, insideCss, insideHtml } from "./_inside.mjs";

const LX = 694, LY = 206, LH = 660, T = LH / 3;

export default {
  id: "05",
  css: `${inkCss("#s05")}${letterCss("#s05")}${insideCss("#s05")}
#s05 .lb { position: absolute; left: ${LX + 56}px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s05 .sen { position: absolute; left: ${LX + 56}px; top: ${LY + 112}px; font: italic var(--serif-w) 37px/44px var(--serif); color: var(--link); white-space: pre; }
#s05 .ins { position: absolute; left: ${LX + 56}px; top: ${LY + T + 62}px; font: var(--serif-w) 33px/45px var(--serif); color: var(--ink); white-space: pre; }
#s05 .tl { position: absolute; left: ${LX + 56}px; display: flex; align-items: baseline; gap: 18px; color: var(--ink); white-space: pre; }
#s05 .tl i { width: 21px; height: 21px; border: 2.2px solid var(--ink); border-radius: 4px; align-self: flex-start; margin-top: 8px; box-sizing: border-box; position: relative; }
#s05 .tl i u { position: absolute; inset: 3px; background: var(--link); border-radius: 1px; }
#s05 .tl b { position: relative; font: 600 28px/36px "JetBrains Mono", monospace; width: 84px; }
#s05 .tl span { font: italic var(--serif-w) 29px/36px var(--serif); color: var(--ink2); }
#s05 .you { position: absolute; left: 121px; top: ${(SLOT - 26).toFixed(0)}px; font: italic var(--serif-w) 34px/1.2 var(--serif); color: var(--link); white-space: nowrap; }
#s05 .ghost { stroke: var(--con); stroke-width: 2; }
`,
  html(ctx) {
    const [bx, by, br] = BALL, w = LH * 0.85;
    // the sheet it will be written on, first as a dashed outline
    let g = "";
    for (let x = LX; x < LX + w - 8; x += 26) g += `M${x.toFixed(0)} ${LY}h14M${x.toFixed(0)} ${LY + LH}h14`;
    for (let y = LY; y < LY + LH - 8; y += 26) g += `M${LX} ${y}v14M${(LX + w).toFixed(0)} ${y}v14`;
    return `${ctx.fig(3, "LOCAL RUN · THE FIRST LETTER OF A SMALL HARNESS, 635 BYTES")}
${insideHtml(ctx, "s05")}
<svg class="ink" viewBox="0 0 1920 1080">
<path ${L} class="ghost" id="s05-gh" d="${g}"/>
<g id="s05-sheet">${letter(LX, LY, LH, { n: 1, parts: false, id: "s05-l" })}</g>
<path ${L} class="a" id="s05-in" d="M324 ${SLOT.toFixed(0)}H${LX - 14}M${LX - 30} ${(SLOT - 12).toFixed(0)}L${LX - 14} ${SLOT.toFixed(0)}L${LX - 30} ${(SLOT + 12).toFixed(0)}"/>
<path ${L} class="a" id="s05-go" d="M${(LX + w + 20).toFixed(0)} ${by.toFixed(0)}H${(bx - br - 14).toFixed(0)}M${(bx - br - 30).toFixed(0)} ${(by - 12).toFixed(0)}L${(bx - br - 14).toFixed(0)} ${by.toFixed(0)}L${(bx - br - 30).toFixed(0)} ${(by + 12).toFixed(0)}"/>
</svg>
<div class="you" id="s05-you">your sentence</div>
<div class="lb" id="s05-b1" style="top:${LY + 34}px">YOUR SENTENCE</div><div class="sen" id="s05-sen">In hello.py, change greet
so it returns an f-string.</div>
<div class="lb" id="s05-b2" style="top:${LY + T + 26}px">INSTRUCTIONS</div><div class="ins" id="s05-ins">You are a coding agent.
Use the tools. Say DONE
when the job is done.</div>
<div class="lb" id="s05-b3" style="top:${LY + 2 * T + 26}px">TOOLS IT MAY ASK FOR</div>
<div class="tl" id="s05-t1" style="top:${LY + 2 * T + 60}px"><i><u id="s05-u1"></u></i><b>read</b><span>Show a file.</span></div>
<div class="tl" id="s05-t2" style="top:${LY + 2 * T + 108}px"><i><u id="s05-u2"></u></i><b>edit</b><span>Replace one piece
of text in a file.</span></div>
<div class="small" id="s05-sm" style="left:121px;top:764px">AIDER SENDS NO TOOL LIST:
IT PASTES YOUR FILE INTO
THE LETTER INSTEAD.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $("#s05-p .plate-svg");
    const part = (key) => Array.from(svg.querySelectorAll(".K-" + key + " path, .K-" + key + " line, .K-" + key + " circle"));
    $("#s05-sm").style.whiteSpace = "pre";
    tl.fromTo($(".fig"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, w("harness") - 0.1);
    // the place: your folder, the wall, the model
    k.drawPlate(svg, S, 1.8, { mainSpread: 0.3, detSpread: 0.5 });
    tl.fromTo(svg.querySelector(".K-sheet"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.35);
    k.draw(part("folder"), S + 0.05, 0.7, 0.2);
    k.draw(part("sheet"), S + 0.35, 0.6, 0.2);
    k.fade($("#s05-src"), S + 0.75, 0.4);
    k.draw(part("wall"), S + 0.3, 0.6, 0.6);
    k.draw(part("walld"), S + 0.7, 0.4, 0.6);
    k.draw(part("slot"), S + 1.0, 0.4, 0.1);
    k.draw(part("gate"), S + 1.1, 0.4, 0.1);
    k.rise($("#s05-w1"), S + 0.3, { y: 12, dur: 0.5 });
    k.rise($("#s05-w3"), w("model") - 0.2, { y: 12, dur: 0.5 });
    // it cannot open your file
    const no = w("cannot") - 0.1;
    tl.fromTo(svg.querySelector(".K-sight"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, no - 0.02);
    tl.fromTo(part("sight"), { clipPath: "inset(-20px 0 -20px 100%)" }, { clipPath: "inset(-20px 0 -20px 0%)", duration: 0.75, ease: "power2.in" }, no);
    tl.fromTo(part("sight"), { strokeDashoffset: 0 }, { strokeDashoffset: 0, duration: 0.1 }, S);
    k.draw(part("stop"), w("file") - 0.1, 0.25, 0, "power3.out");
    const clear = w("only") - 0.1;
    tl.fromTo([svg.querySelector(".K-stop")], { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none" }, clear);
    tl.fromTo(svg.querySelector(".K-sight"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, clear);
    // it only reads what it is sent
    tl.fromTo($("#s05-gh"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("reads") - 0.1);
    tl.fromTo($("#s05-gh"), { strokeDashoffset: 0 }, { strokeDashoffset: 0, duration: 0.1 }, S);
    k.draw([$("#s05-go")], w("sent") - 0.25, 0.55, 0.1);
    // the harness writes
    k.rise($("#s05-w2"), w("harness") - 0.12, { y: 14, dur: 0.5 });
    const wr = w("writes") - 0.1;
    tl.fromTo($("#s05-sheet"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, wr);
    k.draw($$("#s05-l .lt-o"), wr, 0.8, 0.1);
    k.draw($$("#s05-l .lt-c"), wr + 0.4, 0.5, 0.2);
    tl.fromTo($("#s05-gh"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, wr + 0.3);
    k.draw($$("#s05-l .lt-m, #s05-l .lt-m2"), w("letter") - 0.05, 0.45, 0.4);
    tl.fromTo($("#s05-l .lt-n"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("letter") + 0.3);
    // a third at a time
    const s1 = w("sentence") - 0.25;
    k.rise($("#s05-you"), w("your", 1) - 0.25, { y: 10, dur: 0.4 });
    k.draw([$("#s05-in")], s1 - 0.1, 0.5, 0.1);
    k.rise($("#s05-b1"), s1, { y: 8, dur: 0.35 });
    tl.fromTo($("#s05-sen"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 -4% 0 0)", duration: 0.7, ease: "power1.inOut" }, s1 + 0.2);
    const s2 = w("instructions") - 0.15;
    k.rise($("#s05-b2"), s2, { y: 8, dur: 0.35 });
    tl.fromTo($("#s05-ins"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 -6% 0)", duration: 0.8, ease: "power1.inOut" }, s2 + 0.05);
    k.rise($("#s05-b3"), w("list") - 0.1, { y: 8, dur: 0.35 });
    k.rise($("#s05-t1"), w("tools") - 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s05-t2"), w("tools") + 0.25, { y: 10, dur: 0.4 });
    k.pop([$("#s05-u1"), $("#s05-u2")], w("ask") - 0.1, { dur: 0.35, stagger: 0.12 });
    k.fade($("#s05-sm"), w("tools") + 0.35, 0.5);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("file") - 0.02, vol: 0.2 },
      { name: "page", at: ctx.word("writes"), vol: 0.22 },
      { name: "seal", at: ctx.word("letter") + 0.15, vol: 0.2 },
      { name: "keys", at: ctx.word("sentence") - 0.15, vol: 0.16 },
    ];
  },
};
