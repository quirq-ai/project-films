// 07 · One file, ten programs. Ten slips in the order the lab asked them: seven heard Norway, two heard
// false, and kubectl heard both. Every one of them follows the rules of its own edition.

import { stage, stageCss, staged, pencil, DAY, ringPath } from "./_stage.mjs";
import { heard, heardCss, slipsCss, tenSlips, slipAt } from "./_desk.mjs";

export default {
  id: "07",
  css: `${stageCss("#s07")}${heardCss("#s07")}${slipsCss("#s07")}
#s07 .ov .on { stroke-width: 5; }`,
  html(ctx) {
    const digits = "12345678901234567", cafe = "cafe opens 7", no = [["DK", "NO", "SE"], digits, cafe], fa = [["DK", "false", "SE"], digits, cafe];
    const box = (i) => ringPath(slipAt(i), 5, 5, 8);
    return `${ctx.fig(4, "THE SAME FILE, READ TEN TIMES")}
${stage(ctx, "s07", { states: ["yaml"], pages: [no, fa, no], board: DAY("NO"), hotGlasses: true })}
<div class="small" id="s07-sm1" style="left:470px;top:592px">EIGHT LIBRARIES AND TWO TOOLS ON ONE MAC</div>
<div class="small" id="s07-sm2" style="left:1010px;top:592px">BOTH ANSWERS FOLLOW THE RULES OF THEIR OWN EDITION</div>
${heard("s07", "0", 10, "HEARD NORWAY")}${tenSlips("s07")}
<svg class="ov"><path id="s07-hud" pathLength="100" d="${ringPath({ x: 1722, y: 64, w: 112, h: 76 }, 12, 4, 14)}"/>
<path class="on" id="s07-l1" pathLength="100" d="${box(2)}"/><path class="on" id="s07-l2" pathLength="100" d="${box(3)}"/></svg>${pencil("s07")}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, $$, w } = G;
    G.fig();
    G.show("heard", S + 0.1, 0.4);
    // we gave this file to ten programs
    const slips = $$(".slip");
    tl.fromTo(slips, { opacity: 0, y: -46, rotation: (i) => (G.hash(i + 3) - 0.5) * 9 }, { opacity: 1, y: 0, rotation: 0, duration: 0.42, ease: "power3.out", stagger: 0.13 }, w("gave") - 0.15);
    G.in("sm1", w("programs") + 0.1);
    const pop = (id, t) => tl.fromTo(own(id), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.24, ease: "power3.out" }, t);
    // seven heard Norway
    const t7 = w("Seven") - 0.05, each = 0.15;
    ["s1a", "s3a", "s4a", "s5a", "s6a", "s7a", "s8a"].forEach((id, i) => pop(id, t7 + i * each));
    G.count("n", t7 - each * 0.3, 7 * each, 0, 7);
    // two heard false, and one heard both
    pop("s0a", w("two") + 0.1);
    pop("s2a", w("false") - 0.15);
    G.in("sm2", w("false") + 0.25);
    pop("s9a", w("heard", 2) - 0.08);
    pop("s10a", w("both") - 0.05);
    // it has two parsers inside
    tl.fromTo(own("cut"), { scaleY: 0 }, { scaleY: 1, duration: 0.35, ease: "power2.out" }, w("two", 1) - 0.1);
    G.show("h1", w("parsers") - 0.15, 0.3);
    G.show("h2", w("parsers") + 0.1, 0.3);
    // not one gave a warning
    G.draw("hud", w("one", 1) - 0.1, 0.7);
    G.hide("hud", w("So") - 0.2);
    // so what your file says (one listener) depends on who's listening (the next one)
    G.draw("l1", w("So") - 0.05, 0.35);
    G.turnPage(w("So") + 0.02, 0.3);
    G.flap(1, "FALSE ON TIME", w("So") + 0.15, { hot: true, min: 3, span: 4 });
    G.hide("l1", w("listening") - 0.12, 0.2);
    G.draw("l2", w("listening") - 0.1, 0.35);
    G.turnPage(w("listening") - 0.05, 0.3);
    G.flap(1, "NO    ON TIME", w("listening") + 0.08, { hot: false, min: 3, span: 4 });
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("gave"), vol: 0.2 },
      { name: "keys", at: ctx.word("Seven"), vol: 0.2 },
      { name: "tick", at: ctx.word("false"), vol: 0.22 },
      { name: "tick", at: ctx.word("both"), vol: 0.22 },
      { name: "tick", at: ctx.word("one", 1), vol: 0.2 },
      { name: "page", at: ctx.word("So"), vol: 0.18 },
      { name: "keys", at: ctx.word("So") + 0.15, vol: 0.14 },
      { name: "page", at: ctx.word("listening"), vol: 0.18 },
    ];
  },
};
