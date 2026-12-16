// 10 · Why the order is strict. The three rooms, and arcs under the floor from the work that is used
// to the step that uses it: first the order as it is, then what Chrome once allowed, back from
// later steps, half finished work too. Then the camera goes into layout, where a drawn example of a
// real bug grows with every flip of one switch. The bug is from the Chrome team's own notes
// (LayoutNG, "Hysteresis"): Chrome 92 and earlier, fixed in 93. The sizes drawn here are ours.

import { act } from "./_act.mjs";
import { arcs, brass, emptyIn, inside, near, numbers, shopCss, span, world } from "./_shop.mjs";

const p = "s10";
const H0 = 62, STEP = 46, END = 14 + H0 + 5 * STEP;

/** The example, and the words under the arcs: frame 11 starts where this one ends. */
export const exampleCss = (sc) => `
${sc} .grow { position: absolute; left: 26px; top: 14px; width: 356px; height: ${H0 + 5 * STEP}px; box-sizing: border-box; border: 3px solid var(--ink); border-bottom: 0; background: color-mix(in oklab, var(--ink) 5%, var(--surface)); }
${sc} .gb { position: absolute; left: 26px; top: ${END - 3}px; width: 356px; height: 3px; background: var(--ink); }
${sc} .was { position: absolute; left: 34px; width: 340px; height: 0; border-top: 1.6px dashed var(--ink2); }
${sc} .lp { position: absolute; left: 0; top: 0; width: 692px; height: 372px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 3.4; stroke-linecap: round; stroke-linejoin: round; }
${sc} .lp path { stroke-dasharray: 100 110; }
${sc} .own { position: absolute; left: 478px; top: 128px; font: italic var(--serif-w) 44px/1.12 var(--serif); color: var(--ink); white-space: nowrap; }
${sc} .sw { position: absolute; left: 56px; top: 190px; width: 250px; }
${sc} .sw i { display: block; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
${sc} .trk { position: relative; width: 190px; height: 72px; margin-top: 14px; border: 2.6px solid var(--ink); border-radius: 36px; box-sizing: border-box; background: var(--surface); }
${sc} .trk b { position: absolute; top: 17px; font: 500 26px/34px "JetBrains Mono", monospace; color: var(--ink); }
${sc} .knob { position: absolute; left: 5px; top: 5px; width: 56px; height: 56px; border-radius: 50%; background: var(--ink); }
${sc} .tm { position: absolute; left: 56px; top: 304px; white-space: nowrap; color: var(--ink); display: flex; align-items: baseline; gap: 14px; }
${sc} .tm b { font: var(--display-w) 112px/1 var(--display); font-variant-numeric: tabular-nums; }
${sc} .tm i { font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); }
`;
export const example = (p, done = false) => `<div class="exw" id="${p}-exw"${done ? " data-layout-ignore" : ""}><div class="sw"><i>ONE SETTING</i><div class="trk"><b style="left:20px">A</b><b style="right:20px">B</b><div class="knob" id="${p}-knob"${done ? ' style="transform:translateX(119px)"' : ""}></div></div></div><div class="tm"><b id="${p}-n">${done ? 5 : 0}</b><i>switch<span id="${p}-es">es</span></i></div>`
  + inside(`${p}-ex`, `<div class="grow" id="${p}-box"></div>${[0, 1, 2, 3, 4].map((i) => `<div class="was" id="${p}-h${i}" style="top:${14 + H0 + i * STEP - 2}px"></div>`).join("")}<div class="gb" id="${p}-gb"></div>
<svg class="lp" id="${p}-lp"><path pathLength="100" d="M390 ${END - 30}H430Q456 ${END - 30} 456 ${END - 56}V64Q456 38 430 38H396"/><path pathLength="100" d="M412 24L394 38L412 52"/></svg><div class="own" id="${p}-own">its own<br>old answer</div>`)
  + brass(`${p}-br`, "AN EXAMPLE OF THE BUG · FIXED IN CHROME 93") + `</div>`;
export const legendCss = (sc) => `
${sc} .key { position: absolute; top: 806px; display: flex; align-items: center; gap: 18px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink); white-space: nowrap; }
${sc} .key svg { width: 90px; height: 12px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 3; stroke-linecap: round; }
${sc} .then { position: absolute; left: 120px; top: 778px; font: 500 20px/1.4 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
`;
export const legend = (p) => `<div class="key" id="${p}-k1" style="left:660px"><svg viewBox="0 0 90 12"><path d="M2 6H88"/></svg>finished work</div>
<div class="key" id="${p}-k2" style="left:1130px"><svg viewBox="0 0 90 12"><path stroke-dasharray="9 12" d="M4 6H88"/></svg>not finished yet</div>`;

export default {
  id: "10",
  css: `${shopCss("#s10", { scale: 0.46 })}${exampleCss("#s10")}${legendCss("#s10")}`,
  html(ctx) {
    const rooms = { style: emptyIn(p, "style"), layout: numbers() + example(p), paint: emptyIn(p, "paint") };
    return `<div id="s10-f1">${ctx.fig(5, "WHICH STEP MAY USE WHOSE WORK")}</div><div id="s10-f2">${ctx.fig(5, "EXAMPLE · CHROME 92 AND EARLIER, FROM THE CHROME TEAM'S NOTES")}</div>
${world(ctx, p, { rooms, views: { three: span(1160, 4840), here: near("layout") }, at: "three", names: ["style", "layout", "paint"], bare: true, read: ["layout"], over: arcs(p) })}
<div class="then" id="s10-then">CHROME, SOME<br>YEARS AGO</div>
${legend(p)}`;
  },
  motion: act(({ S, k, w, $, $$, tw, go, veil, clock }) => {
    tw($(".world"), { opacity: 0 }, { opacity: 1 }, S, 0.35, "none");
    tw($("#s10-f1"), { opacity: 0 }, { opacity: 1 }, S + 0.3, 0.5, "none");
    tw($("#s10-f2"), { opacity: 0 }, { opacity: 0 }, S, 0.05, "none");
    tw($("#s10-exw"), { opacity: 0 }, { opacity: 0 }, S, 0.05, "none");
    // the order, as it is
    ["f12", "f23", "f13"].forEach((a, i) => {
      k.draw($$("#s10-" + a + " .cv"), w("Why") - 0.1 + i * 0.3, 0.5, 0);
      k.draw($$("#s10-" + a + " .hd"), w("Why") + 0.35 + i * 0.3, 0.2, 0);
    });
    // and as it was
    k.rise($("#s10-then"), w("Chrome") - 0.1, { y: 12, dur: 0.5 });
    const back = (a, at) => tw($("#s10-" + a), { clipPath: "inset(-40px -40px -40px 100%)" }, { clipPath: "inset(-40px -40px -40px -40px)" }, at, 0.6, "power1.inOut");
    back("w22", w("look") - 0.1);
    tw($("#s10-k1"), { opacity: 0 }, { opacity: 1 }, w("look") - 0.1, 0.35, "none");
    back("w21", w("anything") + 0.05);
    back("w32", w("anything") + 0.35);
    back("w31", w("finished") + 0.1);
    tw($("#s10-k2"), { opacity: 0 }, { opacity: 1 }, w("anything") - 0.15, 0.3, "none");
    // the example
    const a = w("So", 1) - 0.35;
    tw(".world .arc, #s10-then, #s10-k1, #s10-k2", { opacity: 1 }, { opacity: 0 }, a - 0.1, 0.35, "none", { immediateRender: false });
    go("here", a, 1.15);
    ["style", "paint"].forEach((q) => veil(q, 0, 0.7, a + 0.3, 0.6));
    tw($("#s10-f1"), { opacity: 1 }, { opacity: 0 }, a + 0.2, 0.3, "none");
    tw($("#s10-f2"), { opacity: 0 }, { opacity: 1 }, a + 0.6, 0.4, "none");
    tw("#s10-n-style, #s10-n-paint", { opacity: 1 }, { opacity: 0 }, a, 0.5, "none");
    tw($("#s10-exw"), { opacity: 0 }, { opacity: 1 }, a + 0.3, 0.5, "none");
    const h = (n) => ({ clipPath: "inset(0 0 " + (5 - n) * 46 + "px 0)" }), y = (n) => ({ y: -(5 - n) * 46 });
    tw($("#s10-box"), h(0), h(0), S, 0.05, "none");
    tw($("#s10-gb"), y(0), y(0), S, 0.05, "none");
    [0, 1, 2, 3, 4].forEach((i) => tw($("#s10-h" + i), { opacity: 0 }, { opacity: 0 }, S, 0.05, "none"));
    const flips = [w("grow") - 0.05, w("every") + 0.2, w("switched") - 0.05, w("one") - 0.1, w("setting") + 0.2];
    flips.forEach((t, i) => {
      tw($("#s10-knob"), { x: i % 2 ? 119 : 0 }, { x: i % 2 ? 0 : 119 }, t, 0.16, "power2.inOut");
      tw($("#s10-box"), h(i), h(i + 1), t + 0.12, 0.26, "power2.out");
      tw($("#s10-gb"), y(i), y(i + 1), t + 0.12, 0.26, "power2.out");
      tw($("#s10-h" + i), { opacity: 0 }, { opacity: 1 }, t + 0.2, 0.2, "none");
    });
    tw($("#s10-es"), { opacity: 1 }, { opacity: 0 }, flips[0] + 0.02, 0.03, "none");
    tw($("#s10-es"), { opacity: 0 }, { opacity: 1 }, flips[1] + 0.02, 0.03, "none");
    const long = flips[4] - flips[0] + 0.1;
    clock($("#s10-n"), flips[0], long, long, (v) => String(flips.filter((f) => flips[0] + v > f + 0.02).length));
    // why: it read its own old answer
    k.draw($$("#s10-lp path"), w("read") - 0.2, 0.7, 0.5);
    tw($("#s10-own"), { opacity: 0, x: -14 }, { opacity: 1, x: 0 }, w("own") - 0.15, 0.45);
  }),
  sfx(ctx) {
    const w = (x, n) => ctx.word(x, n);
    return [
      { name: "pencil", at: w("Why") - 0.05, vol: 0.16 },
      { name: "pencil", at: w("anything"), vol: 0.16 },
      ...[w("grow") - 0.05, w("every") + 0.2, w("switched") - 0.05, w("one") - 0.1, w("setting") + 0.2].map((at) => ({ name: "tick", at, vol: 0.28 })),
      { name: "pencil", at: w("read") - 0.2, vol: 0.16 },
    ];
  },
};
