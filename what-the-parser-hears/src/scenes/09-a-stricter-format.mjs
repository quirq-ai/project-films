// 09 · Quote marks, and a stricter format. With NO in quote marks all ten hear Norway; without them it is
// seven again. JSON asks for them: when they are left out the parser stops, and says where.

import { stage, stageCss, staged, pencil, where, ringPath, DAY, col, row } from "./_stage.mjs";
import { heard, heardCss, slipsCss, tenSlips, term, termCss } from "./_desk.mjs";

const BOX = { x: 110, y: 640, w: 1150, h: 232 };

export default {
  id: "09",
  css: `${stageCss("#s09")}${heardCss("#s09")}${slipsCss("#s09")}${termCss("#s09")}
#s09 .stop { position: absolute; left: 1318px; top: 636px; width: 492px; height: 230px; }
#s09 .stop .h { position: absolute; left: 0; right: 0; top: 2px; height: 36px; border-bottom: 2.4px solid var(--ink); font: 600 20px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--ink); white-space: nowrap; }
#s09 .stop .n { position: absolute; left: -4px; top: 56px; font: var(--display-w) 186px/.9 var(--display); letter-spacing: -6px; color: var(--link); white-space: nowrap; }
#s09 .stop .o { position: absolute; left: 190px; top: 136px; font: var(--display-w) 74px/1 var(--display); color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    const digits = "12345678901234567", cafe = "cafe opens 7", no = where("yaml", "NO"), q = (f) => where("json-bare", f);
    return `${ctx.fig(5, "A MARK THAT CAN BE FORGOTTEN, AND A FORMAT THAT ASKS FOR IT")}
${stage(ctx, "s09", { states: ["yaml", "yaml-q", "json-bare"], accent: [1], pages: [[["DK", "NO", "SE"], digits, cafe], []], board: DAY("NO"), hotGlasses: true })}
<div id="s09-all">${heard("s09", "7", 10, "HEARD NORWAY")}${tenSlips("s09", true)}</div>
${term("s09", "win", BOX, "THE PARSER", "PYTHON 3.12.7", [["json.decoder.JSONDecodeError:", 66, "o2", 30], ["Expecting value: {line 2 column 16} (char 17)", 120, "", 41]])}
<div class="stop"><div class="h" id="s09-jh">13 JSON PARSERS</div><div id="s09-stop"><div class="n">12</div><div class="o">of 13 stop</div></div></div>
<div class="small" id="s09-ed" style="left:1204px;top:592px">ONE, MADE FOR EDITORS, COMPLAINS AND CARRIES ON</div>
<svg class="ov"><path id="s09-no" pathLength="100" d="M${no.x - 2} ${no.y + 37}H${no.x + no.w + 2}"/>
${["DK", "NO", "SE"].map((c, i) => `<path id="s09-u${i}" pathLength="100" d="M${q(c).x - 2} ${q(c).y + 37}H${q(c).x + q(c).w + 2}"/>`).join("")}
<path id="s09-at" pathLength="100" d="${ringPath({ x: col(15), y: row(1), w: 18, h: 40 }, 3, 0, 5)}"/></svg>${pencil("s09")}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, $$, w } = G;
    G.fig();
    tl.fromTo(own("all"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, S + 0.05);
    const swap = (id, t, back) => { G.fade(id + (back ? "b" : "a"), t, 0, 1, 0.12); tl.fromTo(own(id + (back ? "a" : "b")), { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.24, ease: "power3.out", immediateRender: false }, t + 0.08); };
    // so put NO in quote marks, and all ten hear Norway
    G.draw("no", w("NO") - 0.05, 0.3);
    G.file(1, w("quote") - 0.1, 0.6);
    G.hide("no", w("quote") - 0.1, 0.2);
    ["s0", "s2", "s9"].forEach((id, i) => swap(id, w("ten") + 0.02 + i * 0.16));
    G.count("n", w("ten") - 0.02, 0.5, 7, 10);
    // but you'd have to remember
    G.show("gl2", w("you'd") - 0.05, 0.3);
    G.file(0, w("remember") - 0.02, 0.5);
    ["s0", "s2", "s9"].forEach((id, i) => swap(id, w("remember") + 0.22 + i * 0.08, true));
    tl.fromTo({ v: 10 }, { v: 10 }, { v: 7, duration: 0.3, ease: "none", immediateRender: false, onUpdate() { own("n").textContent = String(Math.round(this.targets()[0].v)); } }, w("remember") + 0.2);
    G.hide("gl2", w("A") - 0.05, 0.3);
    // a stricter format, called JSON
    tl.fromTo(own("all"), { opacity: 1, y: 0 }, { opacity: 0, y: 18, duration: 0.35, ease: "power2.in", immediateRender: false }, w("stricter") - 0.1);
    k.rise(own("win"), w("format") + 0.1, { y: 30, dur: 0.6 });
    G.in("jh", w("format") + 0.25);
    G.file(2, w("JSON") - 0.25, 0.8);
    G.turnPage(w("JSON") + 0.05, 0.4);
    // leave them out, and the parser stops
    G.draw([own("u0"), own("u1"), own("u2")], w("leave") - 0.05, 0.3, 0.45);
    G.show("win0", w("the") - 0.12, 0.15);
    tl.fromTo(own("win1"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, w("the") + 0.02);
    ["u0", "u1", "u2"].forEach((u) => G.hide(u, w("parser") + 0.1, 0.2));
    G.draw("at", w("parser") - 0.02, 0.4);
    for (let r = 0; r < 4; r++) G.flap(r, "", w("stops") - 0.1 + r * 0.07, { min: 3, span: 3 });
    k.counter(w("stops") - 0.05, "WARNINGS", 1, 0.4);
    G.in("stop", w("stops") + 0.15, { y: 22 });
    G.in("ed", w("stops") + 0.35);
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("quote"), vol: 0.22 },
      { name: "keys", at: ctx.word("ten"), vol: 0.18 },
      { name: "page", at: ctx.word("JSON"), vol: 0.22 },
      { name: "lock", at: ctx.word("the"), vol: 0.22 },
      { name: "keys", at: ctx.word("stops"), vol: 0.2 },
    ];
  },
};
