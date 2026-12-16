// 05 · What the one that sees picks. Ten places, closest first, filled with our own engravings of
// its list (lab/out.txt, part 1). The three the voice names draw on their words; on "shaped" the
// violin's bare outline is laid over them. The other list's ten places wait below, empty.

import { ROW, cx, draw, readsRow, rowsCss, seesRow } from "./_parts.mjs";

const over = [[1, 38, 146], [2, 4, 118], [5, 38, 136]];

export default {
  id: "05",
  css: `${rowsCss("#s05")}
#s05 .gh { position: absolute; left: 0; top: 0; overflow: visible; }`,
  html(ctx) {
    return `${ctx.fig(2, "THE SAME RUN · THE TEN NEAREST TO A VIOLIN, CLOSEST FIRST")}
${seesRow("s05")}${readsRow("s05", true)}
<svg class="gh" width="1920" height="1080" fill="none">${over.map(([n, rot, fit]) => `<g class="ov">${draw("ghost", { x: cx(n - 1), y: ROW.top + 94, fit, rot, sw: 3 })}</g>`).join("")}</svg>
<div class="say" id="s05-say" style="left:${ROW.x}px;top:462px">Our drawings. The model itself was shown the emoji.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const put = (n, at, d = 0.55) => {
      const c = $("#s05-s" + n), g = c.querySelector(".th");
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at);
      k.draw([...g.querySelectorAll(".tm path, .to path")], at, d, d * 0.5);
      tl.fromTo([...g.querySelectorAll(".td path")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.015 }, at + d * 0.6);
      tl.fromTo($("#s05-n" + n), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, at + 0.1);
    };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($$(".cell.s"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", stagger: 0.035 }, S + 0.1);
    tl.fromTo($$(".cell.r"), { opacity: 0 }, { opacity: 0.75, duration: 0.45, ease: "none", stagger: 0.035 }, S + 0.3);
    tl.fromTo($$("#s05-qS, #s05-qR"), { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out", stagger: 0.1 }, S + 0.05);
    k.rise($("#s05-whoS"), S + 0.2, { y: 10, dur: 0.45 });
    tl.fromTo($("#s05-whoR"), { opacity: 0 }, { opacity: 0.45, duration: 0.5, ease: "none" }, S + 0.3);
    put(1, w("guitar") - 0.15);
    put(2, w("boot") - 0.15);
    put(5, w("pushpin") - 0.15);
    k.rise($("#s05-say"), w("pushpin") + 0.1, { y: 8, dur: 0.4 });
    [3, 4, 6, 7, 8, 9, 10].forEach((n, i) => put(n, w("things") - 0.45 + i * 0.13, 0.4));
    // shaped a little like a violin
    k.draw($$(".ov path"), w("shaped"), 0.8, 0.5);
  },
  sfx(ctx) {
    return [["guitar", 0.16], ["boot", 0.16], ["pushpin", 0.16]].map(([x, vol]) => ({ name: "tick", at: ctx.word(x), vol })).concat({ name: "pencil", at: ctx.word("shaped"), vol: 0.2 });
  },
};
