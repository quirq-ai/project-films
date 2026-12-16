// 06 · What the one that reads picks. The same ten places, filled with names, because names are
// all it was given (lab/out.txt, part 1). On "the same kind of story" the three named words, and
// the violin, turn up in a few lines of writing: an example, not something the model said.

import { ROW, readsRow, rowsCss, seesRow } from "./_parts.mjs";

const rule = (n) => `<i style="width:${n}px"></i>`;

export default {
  id: "06",
  css: `${rowsCss("#s06")}
#s06 .story { position: absolute; left: ${ROW.x}px; top: 762px; width: 1480px; }
#s06 .story p { display: flex; align-items: baseline; gap: 14px; height: 50px; white-space: nowrap; font: italic var(--serif-w) 34px/50px var(--serif); color: var(--link); }
#s06 .story i { display: inline-block; height: 2px; background: var(--con); transform: translateY(-8px); }
#s06 .eg { position: absolute; left: 1640px; top: 866px; }`,
  html(ctx) {
    return `${ctx.fig(3, "THE SAME RUN · THE TEN NEAREST TO THE WORD, CLOSEST FIRST")}
${seesRow("s06")}${readsRow("s06")}
<div class="story" id="s06-story"><p><span>violin</span>${rule(190)}<span>microphone</span>${rule(300)}<span>musical keyboard</span>${rule(170)}</p><p>${rule(250)}<span>necktie</span>${rule(330)}<em class="small" style="position:static;font-style:normal">AN EXAMPLE OF SUCH A STORY</em></p></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the first list stays, quieter
    tl.fromTo($$(".cell.s, .nm, #s06-qS, #s06-whoS"), { opacity: 1 }, { opacity: 0.34, duration: 0.8, ease: "none" }, S + 0.3);
    tl.fromTo($$(".cell.r, #s06-qR, #s06-whoR"), { opacity: 0.6 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.1);
    tl.fromTo($("#s06-qR"), { scale: 1 }, { scale: 1.05, duration: 0.3, ease: "power2.out" }, w("reads") - 0.1);
    tl.fromTo($("#s06-qR"), { scale: 1.05 }, { scale: 1, duration: 0.5, ease: "power2.inOut", immediateRender: false }, w("reads") + 0.25);
    const put = (n, at) => tl.fromTo($("#s06-r" + n + " .wd"), { opacity: 0, y: 14, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: "power3.out" }, at);
    put(4, w("microphone") - 0.1);
    put(3, w("musical") - 0.1);
    put(6, w("necktie") - 0.1);
    [1, 2, 5, 7, 8, 9, 10].forEach((n, i) => put(n, w("words") - 0.5 + i * 0.12));
    // the same kind of story
    k.strike($$("#s06-story i"), w("words") + 0.1, 0.5, 0.08);
    k.rise($$("#s06-story span"), w("words") + 0.2, { y: 10, dur: 0.4, stagger: 0.16 });
    k.fade($$("#s06-story em"), w("words") + 0.25, 0.35);
  },
  sfx(ctx) {
    return [["microphone", 0.16], ["musical", 0.16], ["necktie", 0.16]].map(([x, vol]) => ({ name: "tick", at: ctx.word(x), vol })).concat({ name: "pencil", at: ctx.word("words") + 0.1, vol: 0.18 });
  },
};
