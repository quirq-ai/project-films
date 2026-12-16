// 04 · A label, and how to draw it. The map brings the drawings itself: they arrive first, then the
// table round them, its labels on the left and its drawings on the right. Where a label has a row,
// the thing appears on the plan. Then bench: one row, and all six benches on this shore at once.

import { keyCss, rowBox } from "./_key.mjs";
import { shoreCss } from "./_shore.mjs";
import { benches, FAMOUS_AT, kitCss, ROAD_AT, S2, string, tag, thingsCss } from "./_kit.mjs";
import { BENCH_SIGNS } from "../../assets/plates/src/shore-geo.mjs";
import { sign } from "../../assets/plates/src/signs.mjs";

const NEW = S2([176, 372]);

export default {
  id: "04",
  css: `${shoreCss("#s04")}${keyCss("#s04")}${kitCss("#s04")}${thingsCss("#s04")}
#s04 .gd { fill: var(--ink); }
#s04 .big { position: absolute; left: 148px; top: 232px; font: var(--display-w) 66px/1 var(--display); color: var(--ink); }
#s04 .fan { stroke: var(--link); stroke-width: 1.6; opacity: .75; }
#s04 .nl { left: 296px; top: 430px; font-size: 16px; letter-spacing: 1.2px; color: var(--link); }
`,
  html(ctx) {
    const row = (id, n) => { const [x, y, w, h] = rowBox(id); return `<div class="row" id="s04-r${n}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>`; };
    const [bx, by, , bh] = rowBox("bench"), src = [bx + 2, by + bh / 2];
    const t = tag({ id: "s04-nt", x: 150, y: 416, text: "bench", side: "r", size: 23, h: 44 });
    return `${ctx.fig(1, "THE SHORE OF THE TWO GATES, FROM ABOVE")}
<div class="plan" id="s04-plan">${ctx.plate("shore")}</div>
<div class="key" id="s04-key">${ctx.plate("key")}</div>
${row("tree", 0)}${row("building", 1)}${row("bench", 2)}
<div class="kfoot" id="s04-f1">MORE THAN 150 ROWS, CUT TO THESE</div>
<div class="kfoot" id="s04-f2"><span>THE STANDARD MAP IS DRAWN ON ITS SERVERS.</span><span>THE LOOKUP IS THE SAME.</span></div>
<div class="big" id="s04-big">3,497,389</div><div class="sp" id="s04-bl" data-layout-allow-overlap style="left:150px;top:304px">RECORDS SAY BENCH</div>
<svg class="over" viewBox="0 0 1920 1080">
${[ROAD_AT, FAMOUS_AT].map(([x, y], i) => `<circle class="gd" id="s04-g${i}" cx="${x}" cy="${y}" r="7.5"/>`).join("")}
${BENCH_SIGNS.map(([, s]) => `<path class="fan dr" pathLength="100" d="M${src}L${S2(s)}"/>`).join("")}
${benches("hot")}
<g id="s04-new"><circle class="clr" cx="${NEW[0]}" cy="${NEW[1]}" r="19"/>${sign("bench", NEW[0], NEW[1], 34, "hot")}</g><circle class="pt" id="s04-np" cx="${NEW[0]}" cy="${NEW[1]}" r="6" style="fill:var(--link)"/>
${t.svg}${string(t.hole, [NEW[0], NEW[1] - 12], 0, "s04-ns")}
</svg>
<div class="sp nl" id="s04-nl">EXAMPLE, ONE MINUTE OLD</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    for (const g of $$(".plate-shore .K-dots")) g.classList.add("off");
    for (const g of $$(".plate-key .K-l-cgate, .plate-key .K-d-cgate")) g.style.display = "none";
    k.fade([$(".fig"), $("#s04-plan"), $("#s04-g0"), $("#s04-g1")], S, 0.3);
    const key = $("#s04-key"), K = (s) => Array.from(key.querySelectorAll(s));
    // the frame of the table, then the drawings, then its lines and its words
    k.draw(K(".L-con > path:first-child, .L-main > path:first-child"), S + 0.1, 0.9, 0.2);
    k.draw(K(".bar path"), S + 0.3, 0.6, 0.4);
    ["tree", "bench", "toilets", "building", "fence"].forEach((id, i) => {
      const g = key.querySelector(".K-d-" + id);
      tl.fromTo(g, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" }, w("drawings") - 0.1 + i * 0.13);
      tl.fromTo(key.querySelector(".K-l-" + id), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }, w("label") - 0.05 + i * 0.1);
    });
    k.draw(K(".hl"), w("table") - 0.25, 0.7, 0.2);
    k.draw(K(".rl"), w("table") - 0.05, 0.6, 0.4);
    k.draw(K(".vl"), w("two") - 0.1, 0.6, 0);
    tl.fromTo(K(".K-wait path"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("columns") + 0.1);
    k.fade($("#s04-f1"), w("columns") + 0.1, 0.35);
    k.fade(key.querySelector(".h-l"), w("label") - 0.2, 0.3);
    k.fade(key.querySelector(".h-d"), w("how") - 0.15, 0.3);
    // a label with a row is drawn
    const lit = (n, on, off) => { k.fade($("#s04-r" + n), on, 0.15); if (off) tl.fromTo($("#s04-r" + n), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, off); };
    lit(0, w("draw") - 0.1, w("on", 1) + 0.15);
    k.draw($$(".plate-shore .K-tree path"), w("draw"), 0.45, 0.35, "power1.out");
    lit(1, w("on", 1) + 0.2, w("Bench") - 0.25);
    k.draw($$(".plate-shore .K-great path"), w("on", 1) + 0.25, 0.4, 0.1);
    tl.fromTo($("#s04-g1"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("on", 1) + 0.3);
    k.draw($$(".plate-shore .bo path"), w("on", 1) + 0.3, 0.45, 0.45, "power1.out");
    k.draw($$(".plate-shore .bh path"), w("on", 1) + 0.45, 0.45, 0.5, "power1.out");
    // one row, every bench
    lit(2, w("Bench") - 0.1);
    tl.fromTo($("#s04-f1"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("Bench") - 0.1);
    k.fade($("#s04-f2"), w("Bench") + 0.2, 0.35);
    k.draw($$(".fan"), w("draw", 1) - 0.45, 0.5, 0.1);
    k.pop($$(".th-bench"), w("draw", 1) + 0.02, { stagger: 0.04, from: 0.3 });
    tl.fromTo($$(".fan"), { opacity: 0.75 }, { opacity: 0.2, duration: 0.5, ease: "none" }, w("in") + 0.1);
    k.rise($("#s04-big"), w("any") + 0.05, { y: 14, dur: 0.5 });
    k.rise($("#s04-bl"), w("any") + 0.2, { y: 10, dur: 0.5 });
    // even a new one
    k.pop($("#s04-np"), w("one") - 0.05, { from: 0.2 });
    k.fade($("#s04-nt"), w("one") + 0.05, 0.3);
    k.draw([$("#s04-ns")], w("one") + 0.2, 0.4, 0);
    k.fade($("#s04-nl"), w("one") + 0.2, 0.3);
    tl.fromTo($("#s04-new"), { opacity: 0, scale: 0.3, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.8)" }, w("minute") - 0.1);
    tl.fromTo($("#s04-np"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("minute") - 0.1);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 }, { name: "tick", at: ctx.word("drawings"), vol: 0.22 }, { name: "page", at: ctx.word("table") - 0.1, vol: 0.18 }, { name: "seal", at: ctx.word("draw", 1), vol: 0.22 }, { name: "tick", at: ctx.word("minute") - 0.1, vol: 0.22 }];
  },
};
