// 05 · No row, no gate. The gate on the road has its label: "ceremonial gate". A copy of the tag goes
// down the key, row by row, and halts at a gate that is another thing, the one in a fence. No row has
// this label, the map doesn't guess, and the tag drops out at the bottom. The list goes on (toilets,
// fence gates), and the gate's place stays bare.

import { keyCss, rowBox } from "./_key.mjs";
import { shoreCss } from "./_shore.mjs";
import { benches, dashRing, fences, kitCss, ROAD_AT, roadTag, string, thingsCss, toilets } from "./_kit.mjs";

const [, Y0, , RH] = rowBox("tree");

export default {
  id: "05",
  css: `${shoreCss("#s05")}${keyCss("#s05")}${kitCss("#s05")}${thingsCss("#s05")}
#s05 .gd { fill: var(--ink); }
#s05 .cmp { position: absolute; left: ${rowBox("tree")[0]}px; top: ${Y0}px; width: ${rowBox("tree")[2]}px; height: ${RH}px; box-shadow: inset 0 0 0 3px var(--ink); }
#s05 .since { right: ${1920 - 870}px; text-align: right; font-size: 16px; letter-spacing: 1.3px; color: var(--muted); }
#s05 .run .tg { filter: none; }
`,
  html(ctx) {
    const t = roadTag("s05-t"), c = roadTag("s05-run");
    const row = (id, n) => { const [x, y, w, h] = rowBox(id); return `<div class="row" id="s05-r${n}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>`; };
    return `${ctx.fig(1, "THE SHORE OF THE TWO GATES, FROM ABOVE")}
<div class="plan" id="s05-plan">${ctx.plate("shore")}</div>
<div class="key" id="s05-key">${ctx.plate("key")}</div>
${row("toilets", 0)}${row("fence", 1)}
<div class="cmp" id="s05-cmp"></div>
<div class="kfoot" id="s05-f1"><span>barrier=gate IS NOT</span><span>man_made=ceremonial_gate</span></div>
<div class="kfoot" id="s05-f2">NO ROW, SO NOTHING IS DRAWN</div>
<div class="sp since" id="s05-s1" style="top:223px">LABEL TIED ON 2 SEP 2025</div>
<div class="sp since" id="s05-s2" style="top:245px">NO ROW UNTIL 11 SEP 2026</div>
<svg class="over" viewBox="0 0 1920 1080">
${benches()}
<g id="s05-wc">${toilets()}</g><g id="s05-fg">${fences()}</g>
<circle class="clr" id="s05-clr" cx="${ROAD_AT[0]}" cy="${ROAD_AT[1]}" r="31"/>
${dashRing(ROAD_AT, 27, "s05-ring", 14)}
<circle class="gd" id="s05-g" cx="${ROAD_AT[0]}" cy="${ROAD_AT[1]}" r="7.5"/>
${string(t.hole, [ROAD_AT[0] - 9, ROAD_AT[1] + 6], 8, "s05-str")}
${t.svg}<g id="s05-mv" class="acc">${c.svg}</g>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    for (const g of $$(".plate-shore .K-dots")) g.classList.add("off");
    for (const g of $$(".plate-key .K-l-cgate, .plate-key .K-d-cgate")) g.style.display = "none";
    const to = (e, a, b, at, dur, ease = "power2.inOut") => tl.fromTo(e, a, { ...b, duration: dur, ease, immediateRender: false }, at);
    // the place of the gate on the road
    tl.fromTo($("#s05-ring"), { opacity: 0, scale: 1.8, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }, w("gate") - 0.15);
    k.fade($("#s05-clr"), w("gate") - 0.15, 0.4);
    // its label
    k.rise($("#s05-t"), w("label") - 0.1, { y: 14, dur: 0.45 });
    k.draw([$("#s05-str")], w("label") + 0.15, 0.45, 0);
    k.fade($("#s05-s1"), w("says") + 0.1, 0.35);
    k.fade($("#s05-s2"), w("whole") - 0.05, 0.35);
    // a copy goes down the key, beside the rows
    const mv = $("#s05-mv"), cmp = $("#s05-cmp"), DX = 972 - 612, RH = 84;
    const y = (i) => 320 - 306 + i * RH;
    const stops = [w("that") + 0.1, w("had") + 0.02, w("no") + 0.22, w("row") + 0.3, w("gate", 2) - 0.25, w("guess") - 0.35];
    tl.fromTo(mv, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, stops[0] - 0.45);
    to(mv, { x: 0, y: 0 }, { x: DX, y: y(0) }, stops[0] - 0.45, 0.55, "power3.inOut");
    k.fade(cmp, stops[0] + 0.02, 0.15);
    for (let i = 1; i < 6; i++) {
      const d = i === 4 ? 0.5 : i === 5 ? 0.4 : 0.22;
      to(mv, { y: y(i - 1) }, { y: y(i) }, stops[i] - d * 0.6, d);
      to(cmp, { y: (i - 1) * RH }, { y: i * RH }, stops[i] - d * 0.6, d);
    }
    // it halts at the gate in a fence: near, but not the same label
    k.fade($("#s05-f1"), w("gate", 2) + 0.05, 0.3);
    to($("#s05-f1"), { opacity: 1 }, { opacity: 0 }, w("skipped") - 0.3, 0.2, "none");
    // skipped: the copy drops out, the dot goes, the place stays bare
    const sk = w("skipped");
    to(mv, { x: DX, y: y(5), rotation: 0, opacity: 1, transformOrigin: "80% 50%" }, { x: DX - 16, y: y(5) + 120, rotation: -14, opacity: 0 }, sk - 0.08, 0.7, "power2.in");
    to(cmp, { opacity: 1 }, { opacity: 0 }, sk - 0.05, 0.25, "none");
    k.fade($("#s05-f2"), sk + 0.1, 0.3);
    to($("#s05-g"), { opacity: 1 }, { opacity: 0 }, sk + 0.1, 0.35, "none");
    // and the list goes on
    k.fade($("#s05-r0"), w("went") - 0.1, 0.12); to($("#s05-r0"), { opacity: 1 }, { opacity: 0 }, w("with") + 0.1, 0.3, "none");
    k.pop($$(".th-toilets"), w("went"), { stagger: 0.08, from: 0.3 });
    k.fade($("#s05-r1"), w("with") + 0.1, 0.12); to($("#s05-r1"), { opacity: 1 }, { opacity: 0 }, w("list") + 0.45, 0.3, "none");
    k.pop($$(".th-fence"), w("with") + 0.15, { stagger: 0.05, from: 0.3 });
  },
  sfx(ctx) {
    const w = (x, n) => ctx.word(x, n);
    return [{ name: "page", at: w("label") - 0.1, vol: 0.16 }, ...[w("that") + 0.1, w("had") + 0.02, w("no") + 0.22, w("row") + 0.3, w("gate", 2) - 0.1].map((at) => ({ name: "tick", at, vol: 0.18 })), { name: "tick", at: w("went"), vol: 0.2 }];
  },
};
