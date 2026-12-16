// 15 The old sentence comes first. Our own pair goes into the rack: the old one takes first
// place. Then the project's own test in the same form, ten racks in a row, one for each changed
// fact, with the old sentence in blue. Last, what the numbers can say and what they cannot.

import { css, house, homeLabel, card, mini, drawerFront, only } from "./_parts.mjs";
import { rack, pair, asked, like, rackCss, PLACE } from "./_rack.mjs";
import { drawer } from "../../assets/plates/src/house-geo.mjs";
import { WAIT, TEN, bay } from "../../assets/plates/src/rack-geo.mjs";

const D = [0, 40].map((i) => drawer(i));
// The ten facts of the project's test: the old sentence first in eight, the new one in two
// (lab/out.txt, part 8). Only their subjects are named.
const FACTS = ["launch date", "headquarters", "price", "supplier", "conference", "bug fix", "crypto library", "Q3 budget", "API version", "CEO"];
const from = (who, i) => ({ attr: `data-layout-allow-overlap data-from="${WAIT[who][0] - PLACE[i][0]} ${WAIT[who][1] - PLACE[i][1]}"` });
export default {
  id: "15",
  css: `
${css("#s15")}
${rackCss("#s15")}
#s15 .ten .n { position: absolute; left: 108px; width: 36px; text-align: center; font: var(--display-w) 54px/1 var(--display); color: var(--ink); }
#s15 .ten .of { position: absolute; top: 266px; width: ${TEN.w}px; text-align: center; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: -0.2px; color: var(--ink2); white-space: nowrap; }
#s15 .cnt { position: absolute; left: 152px; top: 528px; font: var(--display-w) 176px/1 var(--display); letter-spacing: -0.02em; color: var(--link); }
#s15 .out { position: absolute; left: 262px; top: 574px; font: var(--display-w) 120px/1 var(--display); letter-spacing: -0.01em; color: var(--ink); white-space: nowrap; }
#s15 .can { position: absolute; left: 1124px; font: italic var(--serif-w) 60px/1.1 var(--serif); color: var(--link); white-space: nowrap; }
#s15 .can.no { color: var(--ink2); }
#s15 .no-line { fill: none; stroke: var(--ink2); stroke-width: 2.6; stroke-dasharray: 9 8; }
`,
  html(ctx) {
    const mid = (i) => bay(i) + TEN.w / 2, h = 58;
    const cards = FACTS.map((_, i) => `<g id="s15-c${i}">${mini({ me: i < 8, x: mid(i), y: TEN.board[0] - h / 2, w: 112, h })}${mini({ me: i >= 8, x: mid(i), y: TEN.board[1] - h / 2, w: 112, h })}</g>`).join("\n");
    return `${ctx.fig(10, "FIRST PLACE, AND WHO GETS IT")}
<div id="s15-ours">${house(ctx, "s15", { on: ["cab", "row0", "row1", "row2", "row3", "row4"], hide: ["night", "light", "hands3"] })}
${homeLabel("s15")}
<svg class="ov" viewBox="0 0 1920 1080">${drawerFront({ id: "s15-d0", x: D[0][0], y: D[0][1], w: D[0][2], h: D[0][3] })}${drawerFront({ id: "s15-d40", me: false, x: D[1][0], y: D[1][1], w: D[1][2], h: D[1][3] })}</svg>
${rack(ctx, "s15")}
${asked("s15", "AGAIN:")}
${pair("s15", PLACE[0], PLACE[1], { oldX: from("old", 0), newX: from("new", 1) })}
${like("s15", "old", "0.918", 1, "LIKENESS, LOCAL RUN")}${like("s15", "new", "0.898", 2, "LIKENESS, LOCAL RUN")}</div>
<div class="ten" id="s15-ten"><div class="tag" id="s15-test" style="left:152px;top:212px">THE PROJECT'S OWN TEST, 17 JUNE 2026, COUNTED FROM ITS RAW ROWS</div>
<div class="sheet" id="s15-row">${only(ctx, "rack", ["ten"])}</div>
<div class="n" id="s15-n1" style="top:328px">1</div><div class="n" id="s15-n2" style="top:422px">2</div>
${FACTS.map((t, i) => `<div class="of" id="s15-of${i}" style="left:${bay(i)}px">${t}</div>`).join("")}
<svg class="ov" viewBox="0 0 1920 1080">${cards}</svg>
<div class="cnt" id="s15-cnt">0</div><div class="out" id="s15-out">of ten</div>
<div class="say" id="s15-what" style="left:156px;top:716px;font-size:34px">changed facts: the old sentence came first</div>
<div class="fine" id="s15-fine" style="left:156px;top:790px;font-size:17px">Both came back every time, with a warning.<br>The rule in the next frame is newer. No newer run is published.</div>
<div id="s15-key">${card({ id: "s15-ko", me: true, x: 1124, y: 556, w: 330, h: 64, lines: ["the old sentence"], size: 30 })}${card({ id: "s15-kn", x: 1124, y: 640, w: 330, h: 64, lines: ["the new one"], size: 30 })}</div>
<div class="tag" id="s15-say" style="left:1124px;top:548px">THE NUMBERS SAY</div>
<div class="can" id="s15-y" style="top:586px">what it's about</div>
<div class="tag" id="s15-not" style="left:1124px;top:706px">THEY CANNOT SAY</div>
<div class="can no" id="s15-x" style="top:744px">whether it's still true</div>
<svg class="ov" viewBox="0 0 1920 1080"><path class="hot" pathLength="100" id="s15-yl" d="M1124,662H1506"/><path class="no-line" id="s15-xl" d="M1124,820H1668"/></svg></div>`;
  },
  motion(tl, S, T, k, seg) {
    const { $, $$ } = k, w = (x, n) => k.word(seg, x, n), shapes = "path,line,circle,ellipse,rect";
    // our own pair: the old one takes first place
    const put = (el, at) => { const [x, y] = el.dataset.from.split(" ").map(Number); tl.fromTo(el, { x, y }, { x: 0, y: 0, duration: 0.6, ease: "power2.inOut" }, at); };
    const o = w("old") - 0.55;
    put($("#s15-old"), o);
    put($("#s15-new"), o + 0.3);
    k.fade($("#s15-lold"), o + 0.5, 0.25);
    k.fade($("#s15-lnew"), o + 0.8, 0.25);
    // the project's own test, in the same form
    const a = w("outdated") - 0.65;
    tl.fromTo($("#s15-ours"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none" }, a);
    k.fade($("#s15-test"), a + 0.3, 0.3);
    k.fade($("#s15-row .K-ten"), a + 0.2, 0.25);
    k.draw($$(shapes, $("#s15-row")), a + 0.2, 0.5, 0.4);
    k.fade([$("#s15-n1"), $("#s15-n2")], a + 0.5, 0.3);
    k.fade($$(".of", $("#s15-ten")), a + 0.45, 0.35);
    k.rise($("#s15-what"), a + 0.8, { y: 10 });
    k.rise([$("#s15-ko"), $("#s15-kn")], a + 0.4, { y: 10, stagger: 0.15 });
    tl.fromTo($("#s15-key"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, w("numbers") - 0.5);
    const e = w("eight"), c = $("#s15-cnt"), t0 = a + 0.8, n = { v: 0 };
    for (let i = 0; i < 10; i++) {
      const t = i < 8 ? t0 + ((e - 0.2 - t0) * i) / 7 : w("ten") - 0.75 + (i - 8) * 0.32;
      tl.fromTo($("#s15-c" + i), { y: -22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power2.in" }, t);
    }
    k.fade(c, t0 - 0.1, 0.2);
    tl.fromTo(n, { v: 0 }, { v: 8, duration: e - 0.2 - t0, ease: "none", onUpdate: () => (c.textContent = String(Math.min(8, Math.floor(n.v + 0.001)))) }, t0 + 0.28);
    k.rise($("#s15-out"), w("out") - 0.05, { y: 12 });
    k.fade($("#s15-fine"), t0 + 0.9, 0.5);
    // what the numbers say
    k.fade($("#s15-say"), w("numbers") - 0.1, 0.3);
    k.rise($("#s15-y"), w("what") - 0.1, { y: 16 });
    k.draw([$("#s15-yl")], w("about") - 0.1, 0.5, 0);
    k.fade($("#s15-not"), w("not") - 0.1, 0.3);
    k.rise($("#s15-x"), w("whether") - 0.1, { y: 16 });
    tl.fromTo($("#s15-xl"), { clipPath: "inset(-20px 100% -20px 0%)" }, { clipPath: "inset(-20px 0% -20px 0%)", duration: 0.6, ease: "power1.inOut" }, w("still"));
  },
  sfx(ctx) {
    const t = (x, o = 0) => ctx.word(x) + o;
    return [{ name: "page", at: t("old", -0.4), vol: 0.22 }, { name: "seal", at: t("old", 0.1), vol: 0.24 }, { name: "pencil", at: t("outdated", -0.4), vol: 0.2 }, { name: "tick", at: t("outdated", 0.5), vol: 0.18 }, { name: "tick", at: t("eight", -0.1), vol: 0.26 }, { name: "tick", at: t("ten", -0.5), vol: 0.22 }, { name: "pencil", at: t("about", -0.1), vol: 0.18 }];
  },
};
