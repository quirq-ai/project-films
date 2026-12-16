// 11 · The seven becomes an eight. On JavaScript's rail there is a notch for six and one for eight. The
// seven is put down between them, finds nothing to hold it, and slides. Nobody says a word about it.

import { stage, stageCss, staged, pencil, where, ringPath, DAY } from "./_stage.mjs";
import { term, termCss } from "./_desk.mjs";
import { wheelsCss, digits, cart, marks, wheelBox } from "./_wheels.mjs";

export default {
  id: "11",
  css: `${stageCss("#s11")}${wheelsCss("#s11")}${termCss("#s11")}
#s11 .diff { position: absolute; left: 1230px; top: 820px; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--link); white-space: nowrap; }`,
  html(ctx) {
    const no = ["DK", "NO", "SE"], cafe = "cafe opens 7", n = where("json", "12345678901234567");
    return `${ctx.fig(7, "A NUMBER WITH NO PLACE TO STAND")}
${stage(ctx, "s11", { states: ["json"], dim: [0, 1, 3, 4], pages: [[no, "12345678901234567", cafe], [no, "1234567890123456{8}", cafe]], board: DAY("NO") })}
<div class="small" id="s11-nine" style="left:110px;top:592px">9 OF THESE 13 PARSERS KEEP THE SEVEN</div>
<div class="pw" id="s11-wh">${ctx.plate("wheels")}</div>${digits("s11", true)}
${marks("s11")}<div class="small" id="s11-js" style="left:120px;top:766px">JAVASCRIPT'S NUMBERS</div>
${term("s11", "web", { x: 1204, y: 636, w: 606, h: 244 }, "THE AIRPORT'S WEBSITE", "JAVASCRIPT", [["paid into account", 60, "o2", 25], ["1234567890123456{8}", 108, "", 50]])}
<div class="diff" id="s11-diff">a different account</div>
<svg class="ov"><path id="s11-last" d="${ringPath(wheelBox(16), 6, 7, 9)}" style="stroke-dasharray:none"/><path d="${ringPath({ x: n.x + n.w - 18, y: n.y, w: 18, h: n.h }, 2, -1, 5)}" style="stroke-dasharray:none"/>
<path id="s11-hud" pathLength="100" d="${ringPath({ x: 1722, y: 64, w: 112, h: 76 }, 12, 4, 14)}"/></svg>
${cart("s11")}${pencil("s11")}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G, x = (n) => 290 + (n - 566) * 172, RIDE = 750, SET = 766;
    G.fig();
    // the airport's website reads this file too
    k.rise(own("web"), w("website") - 0.45, { y: 30, dur: 0.6 });
    G.show("web0", w("reads"), 0.3);
    // there, numbers this big only come in twos
    G.key("wh", "rail", w("There") - 0.15, 0.9);
    G.in("js", w("There") + 0.1);
    G.in("m566", w("numbers") - 0.05, { y: 10, dur: 0.35 });
    G.in("m568", w("only") - 0.05, { y: 10, dur: 0.35 });
    G.in("m570", w("twos") - 0.05, { y: 10, dur: 0.35 });
    // there's a six and an eight, but no seven
    const nod = (id, t) => {
      tl.fromTo(own(id), { scale: 1 }, { scale: 1.28, duration: 0.18, ease: "power2.out", transformOrigin: "50% 0%", immediateRender: false }, t);
      tl.fromTo(own(id), { scale: 1.28 }, { scale: 1, duration: 0.35, ease: "power2.inOut", transformOrigin: "50% 0%", immediateRender: false }, t + 0.3);
    };
    nod("m566", w("six") - 0.06);
    nod("m568", w("eight") - 0.06);
    const c = own("cart"), move = (p, a, b, t, d, e) => tl.fromTo(c, { [p]: a }, { [p]: b, duration: d, ease: e, immediateRender: false }, t);
    const t7 = w("seven") + 0.05, up = w("but") - 0.15;
    tl.fromTo(c, { x: 1087, y: 664, opacity: 0 }, { x: 1087, y: 664, opacity: 1, duration: 0.15, ease: "none" }, up);
    move("y", 664, RIDE - 4, up + 0.12, 0.4, "power2.inOut");
    move("x", 1087, x(567), up + 0.2, t7 - up - 0.2, "power2.inOut");
    move("y", RIDE - 4, RIDE, t7, 0.08, "power2.in");
    [-5, 5, -4, 3, 0].forEach((v, i, all) => { // it finds nothing to hold it
      move("rotation", i ? all[i - 1] : 0, v, t7 + 0.12 + i * 0.13, 0.13, "sine.inOut");
      move("x", x(567) + (i ? all[i - 1] * 1.4 : 0), x(567) + v * 1.4, t7 + 0.12 + i * 0.13, 0.13, "sine.inOut");
    });
    // so the seven becomes an eight
    const t8 = w("eight", 1);
    move("x", x(567), x(568), w("becomes") - 0.05, t8 - w("becomes") - 0.03, "power1.in");
    move("y", RIDE, SET, t8 - 0.08, 0.1, "power3.in");
    G.fade("c7", t8 - 0.02, 0, 1, 0.08);
    G.fade("c8", t8 - 0.02, 1, 0, 0.08);
    tl.fromTo(own("w16"), { y: 0 }, { y: -74, duration: 0.45, ease: "power3.inOut" }, t8 + 0.08);
    tl.fromTo(own("next"), { y: 74, opacity: 1 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.inOut" }, t8 + 0.08);
    G.turnPage(t8 + 0.15, 0.35);
    tl.fromTo(own("web1"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, t8 + 0.35);
    // a different account
    G.in("diff", w("different") - 0.08);
    // JSON allows that, and nothing warns you
    G.in("nine", w("JSON") - 0.15);
    G.draw("hud", w("nothing") - 0.06, 0.7);
  }),
  sfx(ctx) {
    const t8 = ctx.word("eight", 1);
    return [
      { name: "page", at: ctx.word("website") - 0.4, vol: 0.18 },
      { name: "pencil", at: ctx.word("There"), vol: 0.16 },
      { name: "tick", at: ctx.word("six"), vol: 0.22 },
      { name: "tick", at: ctx.word("eight"), vol: 0.22 },
      { name: "whoosh", at: ctx.word("but"), vol: 0.14 },
      { name: "lock", at: t8 - 0.04, vol: 0.32 },
      { name: "keys", at: t8 + 0.15, vol: 0.14 },
      { name: "tick", at: ctx.word("nothing"), vol: 0.2 },
    ];
  },
};
