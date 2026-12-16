// 14 · The planes keep leaving. It snows, and one line goes in at the bottom of the file. Nothing on the
// screen is marked: the reason is in full view, and it is the viewer's to find.

import { stage, stageCss, staged, pencil, DAY, col, row } from "./_stage.mjs";
import { airCss, plane, shutter, snow, GROUND, WHEELS } from "./_airfield.mjs";

export default {
  id: "14",
  css: `${stageCss("#s14")}${airCss("#s14")}
#s14 .typed { position: absolute; left: ${col(0)}px; top: ${row(7)}px; white-space: pre; font: 500 30px/40px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
#s14 .caret { position: absolute; left: ${col(0) - 1}px; top: ${row(5) + 4}px; width: 4px; height: 32px; background: var(--ink); }`,
  html(ctx) {
    const no = ["DK", "NO", "SE"], digits = "12345678901234567";
    return `${ctx.fig(9, "THE AIRPORT, CLOSED FOR SNOW")}
${stage(ctx, "s14", { states: ["toml"], plain: true, numbers: 8, pages: [[no, digits, "cafe opens 7"], [no, digits, "~cafe closed"]], board: DAY("NO") })}
<div class="typed" id="s14-typed" data-text="closed = true">closed = true</div><i class="caret" id="s14-caret"></i>
<div class="pw" id="s14-af">${ctx.plate("airfield")}</div>${shutter("s14")}
${[0, 1, 2].map((i) => plane("s14-jet" + i, 996, GROUND - WHEELS)).join("")}${snow("s14")}${pencil("s14")}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    G.fig();
    k.drawPlate(own("af"), S + 0.1, 1.3);
    tl.fromTo(own("shut"), { y: -80 }, { y: -80, duration: 0.01 }, S);
    // the planes leave, before the snow and after it
    G.fly("jet0", S + 1.5);
    G.fly("jet1", S + 3.9); // it lifts off on "the planes keep leaving"
    G.fly("jet2", S + T - 2.4);
    // then the snow comes
    G.snow(S, T);
    tl.fromTo(own("sky"), { opacity: 0 }, { opacity: 1, duration: 1.4, ease: "none" }, w("snow") - 0.1);
    // you close the airport, with one line at the bottom
    G.show([own("no6"), own("no7")], w("close") - 0.1, 0.2);
    const c = own("caret"), t0 = w("with") - 0.02, d = w("bottom") - t0 + 0.1, v = { n: 0 };
    tl.fromTo(c, { opacity: 0, x: 18 * 9, y: 0 }, { opacity: 1, x: 18 * 9, y: 0, duration: 0.08, ease: "none" }, w("You") - 0.1);
    tl.fromTo(c, { x: 18 * 9, y: 0 }, { x: 0, y: 80, duration: 0.3, ease: "power2.inOut", immediateRender: false }, w("close") - 0.1);
    k.typeOn(own("typed"), t0, d);
    tl.fromTo(c, { x: 0 }, { x: 18 * 13, duration: d, ease: "none", immediateRender: false }, t0);
    tl.fromTo(c, { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, w("And"));
    // the board hears of it: every flap turns once
    const at = w("bottom") + 0.3;
    G.turnPage(at, 0.3);
    ["DK    ON TIME", "NO    ON TIME", "SE    ON TIME", "CAFE  CLOSED"].forEach((s, r) => G.flap(r, s, at + 0.1 + r * 0.05, { all: true, min: 4, span: 4, seed: r }));
  }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("with"), vol: 0.3 },
      { name: "keys", at: ctx.word("the", 2), vol: 0.26 },
      { name: "keys", at: ctx.word("bottom") + 0.45, vol: 0.2 },
      { name: "whoosh", at: ctx.word("planes") + 0.2, vol: 0.1 },
    ];
  },
};
