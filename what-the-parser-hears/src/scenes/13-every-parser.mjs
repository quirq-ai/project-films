// 13 · At last, every parser agrees. The wheels and the rail are back, and the seven has no place again.
// But this format has a rule for that, so the parser complains and points at the account. The account
// goes in quote marks, and six parsers hear the same file.

import { stage, stageCss, staged, pencil, where, ringPath, DAY, col, row } from "./_stage.mjs";
import { heard, heardCss, sixCss, sixSlips, term, termCss } from "./_desk.mjs";
import { wheelsCss, digits, cart, marks } from "./_wheels.mjs";

export default {
  id: "13",
  css: `${stageCss("#s13")}${heardCss("#s13")}${sixCss("#s13")}${termCss("#s13")}${wheelsCss("#s13")}
#s13 .caret { position: absolute; left: ${col(10) - 2}px; top: ${row(2) + 4}px; width: 4px; height: 32px; background: var(--link); }
#s13 .rule { position: absolute; left: 1204px; top: 636px; width: 606px; height: 244px; box-sizing: border-box; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 12px; box-shadow: 0 30px 56px -34px rgba(28,27,24,.6); }
#s13 .rule .bar { position: absolute; left: 0; right: 0; top: 0; height: 44px; border-bottom: 1.6px solid var(--line); }
#s13 .rule .bar b { position: absolute; left: 24px; top: 0; font: 600 18px/43px "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--ink); white-space: nowrap; }
#s13 .rule .bar span { position: absolute; right: 20px; top: 0; font: 500 17px/43px "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
#s13 .rule p { position: absolute; left: 26px; top: 60px; margin: 0; font: italic var(--serif-w) 42px/54px var(--serif); color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    const d = "12345678901234567", n = where("toml-bare", d);
    return `${ctx.fig(8, "A COMPLAINT, AND THEN SIX PAGES OF THE SAME NOTES")}
${stage(ctx, "s13", { states: ["json", "toml-bare", "toml"], accent: [2], fresh: [], pages: [[["DK", "NO", "SE"], "1234567890123456{8}", "cafe opens 7"], [], [["DK", "NO", "SE"], d, "cafe opens 7"]], board: DAY("NO") })}
<div id="s13-rail"><div class="pw" id="s13-wh">${ctx.plate("wheels")}</div>${digits("s13", true)}${marks("s13")}<div class="small" style="left:120px;top:766px">JAVASCRIPT'S NUMBERS</div>${cart("s13")}</div>
${term("s13", "win", { x: 110, y: 636, w: 1050, h: 244 }, "THE PARSER", "SMOL-TOML 1.5.2, JAVASCRIPT", [["Error: Invalid TOML document:", 50, "", 30], ["integer value cannot be represented losslessly", 88, "hot", 33], ['2:  flies_to = ["DK", "NO", "SE"]', 136, "o2", 25], ["3:  account = 12345678901234567", 168, "", 25], ["              ^", 197, "hot", 25]])}
<div class="rule" id="s13-law"><div class="bar"><b>THE FORMAT'S OWN RULE</b><span>TOML 1.0.0</span></div><p>If an integer cannot be<br>represented losslessly,<br>an error must be thrown.</p></div>
<div id="s13-all">${heard("s13", "0", 6)}${sixSlips("s13")}</div>
<i class="caret" id="s13-caret"></i>
<svg class="ov"><path id="s13-rn" pathLength="100" d="${ringPath(n, 6, -1)}"/><path id="s13-um" pathLength="100" d="M1230 850H1640"/></svg>${pencil("s13")}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, $$, w } = G, x = (n) => 290 + (n - 566) * 172;
    G.fig();
    G.show("rail", S + 0.05, 0.4);
    k.rise(own("law"), S + 0.15, { y: 26, dur: 0.6 });
    // so try TOML, a format made for settings
    G.file(1, w("TOML") - 0.2, 0.8);
    G.turnPage(w("TOML") + 0.1, 0.4);
    // here, a number that won't fit
    G.draw("rn", w("number") - 0.06, 0.5);
    const c = own("cart"), move = (p, a, b, t, d, e) => tl.fromTo(c, { [p]: a }, { [p]: b, duration: d, ease: e, immediateRender: false }, t);
    const up = w("Here") - 0.1, t7 = w("won't") - 0.02;
    tl.fromTo(c, { x: 1087, y: 664, opacity: 0 }, { x: 1087, y: 664, opacity: 1, duration: 0.15, ease: "none" }, up);
    move("y", 664, 746, up + 0.15, 0.45, "power2.inOut");
    move("x", 1087, x(567), up + 0.25, t7 - up - 0.25, "power2.inOut");
    move("y", 746, 750, t7, 0.08, "power2.in");
    [-5, 5, -4, 3, 0].forEach((v, i, all) => move("rotation", i ? all[i - 1] : 0, v, t7 + 0.1 + i * 0.13, 0.13, "sine.inOut"));
    // must be an error: the rule says so, and the parser does it
    G.draw("um", w("must") - 0.06, 0.6);
    G.hide("rail", w("must") + 0.02, 0.3);
    k.rise(own("win"), w("must") + 0.06, { y: 24, dur: 0.4 });
    tl.fromTo([0, 1, 2, 3, 4].map((i) => own("win" + i)), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.05 }, w("must") + 0.2);
    k.counter(w("error") - 0.05, "WARNINGS", 1, 0.4);
    for (let r = 0; r < 4; r++) G.flap(r, "", w("error") - 0.1 + r * 0.07, { min: 3, span: 3 }); // no notes, no flights
    // so the account goes in quote marks too, by hand: one on the left, one on the right
    const r = own("caret"), q = w("quote"), m = w("marks");
    G.hide("rn", w("account") - 0.1, 0.25);
    tl.fromTo(r, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, w("account") + 0.1);
    G.file(2, q - 0.2, 0.24, { '"@12345678901234567|0': m - q });
    tl.fromTo(r, { x: 0 }, { x: 18, duration: 0.05, ease: "none" }, q - 0.1);
    tl.fromTo(r, { x: 18 }, { x: 18 * 18, duration: 0.25, ease: "power2.inOut", immediateRender: false }, q + 0.08);
    tl.fromTo(r, { x: 18 * 18 }, { x: 19 * 18, duration: 0.05, ease: "none", immediateRender: false }, m - 0.1);
    G.hide("caret", w("too") + 0.2, 0.15);
    // at last, every parser we tried hears the same file
    const at = w("At");
    tl.fromTo([own("win"), own("law")], { opacity: 1, y: 0 }, { opacity: 0, y: 18, duration: 0.28, ease: "power2.in", immediateRender: false }, at - 0.28);
    G.hide("um", at - 0.28, 0.2);
    k.counter(at - 0.2, "WARNINGS", 0, 0.4);
    G.turnPage(at - 0.1, 0.35);
    ["DK", "NO", "SE"].forEach((c, r) => G.flap(r, (c.padEnd(6) + "ON TIME").toUpperCase(), at + 0.05 + r * 0.07, { min: 4, span: 4 }));
    G.flap(3, "CAFE  OPENS AT 7", at + 0.26, { min: 4, span: 4 });
    G.show("heard", at, 0.3);
    const slips = $$(".six"), each = 0.2;
    tl.fromTo(slips, { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", stagger: each }, w("last") - 0.1);
    G.count("n", w("last") + 0.0, 6 * each, 0, 6);
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("TOML"), vol: 0.2 },
      { name: "whoosh", at: ctx.word("Here"), vol: 0.12 },
      { name: "lock", at: ctx.word("must") + 0.1, vol: 0.24 },
      { name: "keys", at: ctx.word("error") - 0.05, vol: 0.16 },
      { name: "tick", at: ctx.word("quote"), vol: 0.26 },
      { name: "tick", at: ctx.word("marks"), vol: 0.26 },
      { name: "keys", at: ctx.word("At") + 0.1, vol: 0.2 },
    ];
  },
};
