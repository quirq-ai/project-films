// 10 · Where the airport gets paid. JSON's quote marks go round the words, the number stays bare. It is
// the account the airport is paid into: seventeen digits on seventeen wheels, ending in seven.

import { stage, stageCss, staged, pencil, where, under, ringPath, BLANK } from "./_stage.mjs";
import { wheelsCss, digits, wheelBox, WHEEL, SAFE } from "./_wheels.mjs";

export default {
  id: "10",
  css: `${stageCss("#s10")}${wheelsCss("#s10")}
#s10 .K-rail { display: none; }
#s10 .ct { position: absolute; top: 752px; width: ${WHEEL.w}px; text-align: center; font: 500 18px/1 "JetBrains Mono", monospace; color: var(--ink2); }
#s10 .sum { position: absolute; left: ${WHEEL.l}px; width: ${WHEEL.r - WHEEL.l}px; top: 806px; text-align: center; font: var(--display-w) 72px/1 var(--display); color: var(--ink); }
#s10 .drop { position: absolute; left: ${SAFE.slot[0] - 60}px; top: 590px; width: 120px; height: ${SAFE.slot[1] + 1 - 590}px; overflow: hidden; }
#s10 .drop svg { position: absolute; left: 0; top: 0; width: 120px; height: 120px; overflow: visible; fill: var(--surface); stroke: var(--link); stroke-width: 3; }`,
  html(ctx) {
    const n = where("json", "12345678901234567"), a = wheelBox(0).x, b = wheelBox(16).x + WHEEL.w;
    return `${ctx.fig(6, "SEVENTEEN WHEELS, AND A BOX")}
${stage(ctx, "s10", { states: ["json-bare", "json"], pages: [[["DK", "NO", "SE"], "12345678901234567", "cafe opens 7"]], board: [BLANK, BLANK, BLANK, BLANK] })}
<div class="pw" id="s10-wh">${ctx.plate("wheels")}</div>${digits("s10")}
${Array.from({ length: 17 }, (_, i) => `<div class="ct" style="left:${wheelBox(i).x}px">${i + 1}</div>`).join("")}
<div class="sum" id="s10-sum">seventeen digits</div>
<div class="pw" id="s10-box">${ctx.plate("strongbox")}</div>
<div class="drop"><svg id="s10-coin" viewBox="-60 -60 120 120"><circle r="37"/><circle r="29" style="stroke-width:1.6"/><path d="M0 -19L4 -9V-4L18 5V9L4 5L3 13L8 17V19L0 17L-8 19V17L-3 13L-4 5L-18 9V5L-4 -4V-9Z" style="stroke-width:1.8"/></svg></div>
<svg class="ov"><path id="s10-u" pathLength="100" d="${under(n, 0)}"/><path id="s10-br" pathLength="100" d="M${a + 2} 778V790H${b - 2}V778"/>
<path id="s10-last" pathLength="100" d="${ringPath(wheelBox(16), 6, 7, 9)}"/><path id="s10-l7" pathLength="100" d="${ringPath({ x: n.x + n.w - 18, y: n.y, w: 18, h: n.h }, 2, -1, 5)}"/></svg>${pencil("s10")}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, $$, w } = G;
    G.fig();
    k.drawPlate(own("wh"), S + 0.1, 1.7);
    k.drawPlate(own("box"), S + 0.55, 1.8);
    tl.fromTo(own("coin"), { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 1.3);
    // JSON asks for quote marks around words
    G.file(1, w("quote") - 0.12, 0.6);
    G.write("c0", w("words") - 0.28, 0.16);
    G.write("c1", w("words") + 0.0, 0.16);
    G.write("c2", w("words") + 0.28, 0.16);
    ["DK    ON TIME", "NO    ON TIME", "SE    ON TIME"].forEach((s, r) => G.flap(r, s, w("words") + 0.1 + r * 0.1, { min: 3, span: 4 }));
    // not numbers
    G.draw("u", w("numbers") - 0.06, 0.45);
    // the next line is the account
    G.dim([0, 1, 3, 4], w("line") - 0.1);
    G.write("a", w("account") - 0.05, 0.45);
    tl.fromTo($$(".wh > b").filter((e) => e.id !== "s10-next"), { y: -80 }, { y: 0, duration: 0.34, ease: "power3.out", stagger: 0.035 }, w("account") - 0.05);
    G.write("f", w("where") + 0.3, 0.3);
    G.rest(w("where") + 0.7);
    G.flap(3, "CAFE  OPENS AT 7", w("where") + 0.4, { min: 3, span: 4 });
    // where the airport gets paid
    tl.fromTo(own("coin"), { y: 0 }, { y: -14, duration: 0.22, ease: "sine.out", immediateRender: false }, w("paid") - 0.3);
    tl.fromTo(own("coin"), { y: -14 }, { y: 112, duration: 0.42, ease: "power2.in", immediateRender: false }, w("paid") - 0.08);
    // seventeen digits, ending in seven
    tl.fromTo($$(".ct"), { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.16, ease: "none", stagger: 0.035 }, w("seventeen") - 0.08);
    G.draw("br", w("seventeen"), 0.6);
    G.in("sum", w("digits") - 0.25, { y: 18 });
    G.hide("u", w("ending") - 0.1, 0.3);
    G.draw("last", w("seven") - 0.1, 0.45);
    G.draw("l7", w("seven") - 0.1, 0.45);
    tl.fromTo([own("w16")], { color: "var(--ink)" }, { color: "var(--link)", duration: 0.01, ease: "none", immediateRender: false }, w("seven") - 0.02);
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("quote") + 0.2, vol: 0.2 },
      { name: "keys", at: ctx.word("words") + 0.1, vol: 0.16 },
      { name: "keys", at: ctx.word("account"), vol: 0.2 },
      { name: "seal", at: ctx.word("paid") + 0.28, vol: 0.22 },
      { name: "tick", at: ctx.word("seven"), vol: 0.26 },
    ];
  },
};
