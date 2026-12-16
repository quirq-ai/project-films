// 19 · Your line, twice. Day again. The mended line in its usual place: Enter, one pass for its shape
// and the frame locks, a second pass word by word and the words are filled in. Then where to read
// more, the writer's credit, and stillness.

import { stage, stageCss, glass, staged } from "./_stage.mjs";
import { keyCss, key } from "./_bench.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

export default {
  id: "19",
  css: `${stageCss("#s19")}${keyCss("#s19")}
#s19 .ans { position: absolute; left: 0; right: 0; top: 448px; text-align: center; font: var(--display-w) 126px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s19 .ans span { display: inline-block; } #s19 .ans .tw { color: var(--link); }
#s19 .two { position: absolute; left: 0; right: 0; top: 592px; display: flex; justify-content: center; align-items: center; gap: 72px; font: italic var(--serif-w) 42px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s19 .two span { display: flex; align-items: center; gap: 18px; }
#s19 .two i { width: 46px; height: 46px; box-sizing: border-box; border: 3px solid var(--link); border-radius: 50%; text-align: center; font: 600 24px/40px "JetBrains Mono", monospace; font-style: normal; color: var(--link); }
#s19 .big { position: absolute; left: 778px; top: 470px; transform: scale(1.54); transform-origin: 0 0; }
${closeCss("#s19")}`,
  html(ctx) {
    return `${stage(ctx, "s19", { words: ["cp", "bare", "quoted", "echo", "saved"], open: true, frame: true, soft: [16, 21, 26], patch: [["bare", 3, 7, "my notes.txt", 22], ["whole", 10, 31, "16 Dec my notes.txt", 34]] })}
<div class="big">${key("s19-key", 0, 0)}</div>
<div class="ans" id="s19-ans"><span id="s19-a1">Your line,</span> <span class="tw" id="s19-a2">twice.</span></div>
<div class="two"><span id="s19-o1"><i>1</i>once for its shape</span><span id="s19-o2"><i>2</i>again, word by word</span></div>
${closeHtml("s19")}
${glass("s19", { n: 1, open: true, pairs: [[0.5, "cp"]] })}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    G.start(0, { open: true, hidden: true });
    k.drawPlate(own("bench"), S - 0.2, 2.4, { lbl: 0.5, mainSpread: 0.12, detSpread: 0.16 });
    tl.fromTo(own("strip"), { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.1);
    // you press Enter
    tl.fromTo(own("key"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.35);
    tl.fromTo(own("key-cap"), { y: 0 }, { y: 12, duration: 0.09, ease: "power2.in" }, w("Enter") - 0.02);
    tl.fromTo(own("key-cap"), { y: 12 }, { y: 0, duration: 0.2, ease: "power2.out", immediateRender: false }, w("Enter") + 0.14);
    tl.fromTo(own("key"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("Your", 1) - 0.32);
    // your line, twice
    G.in(own("a1"), w("Your", 1) - 0.08, { y: 26, dur: 0.6 });
    G.in(own("a2"), w("twice") - 0.08, { y: 26, dur: 0.6 });
    // once for its shape
    G.show(w("Once") - 0.75, 0.3);
    G.go(46, w("Once") - 0.4, 0.95, "power1.inOut");
    const p = w("Once") - 0.4;
    G.bracket("cp", p + 0.16, 0.25);
    G.bracket("bare", p + 0.34, 0.25);
    G.bracket("quoted", p + 0.66, 0.3);
    G.bracket("echo", p + 0.82, 0.25);
    G.bracket("saved", p + 0.95, 0.25);
    G.in(own("o1"), w("Once") - 0.1, { y: 14, dur: 0.5 });
    G.frame(w("shape") - 0.2, 0.5);
    // and again, word by word, just before it runs
    G.again(0.5, w("and") - 0.05, 2);
    G.in(own("o2"), w("again") - 0.1, { y: 14, dur: 0.5 });
    G.go(3, w("word") - 0.1, 0.4);
    G.patch("bare", w("word") + 0.22);
    G.go(9, w("by") - 0.05, 0.4);
    G.go(33, w("word", 1) + 0.1, 0.6);
    G.patch("whole", w("word", 1) + 0.35);
    G.go(37, w("before") - 0.05, 0.4);
    k.pulseMeter(w("runs") - 0.1, 1.6);
    const end = seg.voStart + seg.vo.duration;
    G.hide(end - 0.15, 0.4); // the whole line, filled in, stays
    k.rise(own("more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise(own("url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise(own("credit"), end + 0.8, { y: 12, dur: 0.8 });
  }),
  sfx(ctx) {
    return [
      { name: "lock", at: ctx.word("Enter") + 0.04, vol: 0.3 },
      { name: "page", at: ctx.word("Once") - 0.35, vol: 0.16 },
      { name: "lock", at: ctx.word("shape") + 0.3, vol: 0.24 },
      { name: "page", at: ctx.word("again"), vol: 0.14 },
      { name: "bell", at: ctx.word("runs") - 0.02, vol: 0.2 },
    ];
  },
};
