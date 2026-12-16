// 11 · The same three rooms now. On "only" the arcs that went backwards, and round to the same step,
// are gone; on "locked" each step's finished work is shut behind glass, and the lock on the HUD's
// badge clicks too. Then what the lock is good for: the click again in layout, where every card
// that only moved keeps its old height, 64, under a lock of its own (lab/out.txt, part 2 and 3:
// 999 cards moved, 8 of 3,006 boxes were worked out again, and none of them in those cards).

import { act } from "./_act.mjs";
import { arcs, layoutIn, near, paintIn, shopCss, span, styleIn, world } from "./_shop.mjs";
import { example, exampleCss, legend, legendCss } from "./10-grow.mjs";

const p = "s11";
/** The wall of layout at the end of this frame, which is how the next one starts. */
export const keptCss = (sc) => `
${sc} .kp { position: absolute; left: 54px; width: 268px; color: var(--ink); }
${sc} .kp b { display: block; font: var(--display-w) 92px/0.9 var(--display); font-variant-numeric: tabular-nums; }
${sc} .kp i { display: block; margin-top: 3px; font: italic var(--serif-w) 31px/1.1 var(--serif); color: var(--ink2); white-space: nowrap; }
`;
export const kept = (p) => `<div class="kp" id="${p}-mv" style="top:180px"><b data-layout-allow-overlap>999</b><i data-layout-allow-overlap>cards moved down</i></div><div class="kp" id="${p}-ma" style="top:308px"><b data-layout-allow-overlap>0</b><i data-layout-allow-overlap>measured again</i></div>`;
export const KEPT = "BOXES KEPT AS THEY WERE: 2,998 OF 3,006";
export default {
  id: "11",
  css: `${shopCss("#s11")}${exampleCss("#s11")}${legendCss("#s11")}${keptCss("#s11")}
#s11 .now { position: absolute; left: 120px; top: 812px; font: 400 18px/1.45 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    const rooms = {
      style: styleIn(ctx, p, { hid: true }),
      layout: layoutIn(ctx, p, { side: kept(p), seals: true, plate: KEPT }) + example(p, true),
      paint: paintIn(ctx, p, { closed: true }),
    };
    return `${ctx.fig(6, "FINISHED WORK, LOCKED · COUNTED IN CHROME 159")}
${world(ctx, p, { rooms, views: { from: near("layout"), three: span(1160, 4840), here: near("layout") }, at: "from", names: ["style", "layout", "paint"], bare: true, read: ["layout"], dark: { style: 0.7, paint: 0.7 }, glass: ["style", "layout", "paint"], over: arcs(p) })}
<div class="then" id="s11-then">CHROME TODAY</div><div class="now" id="s11-now">Its test builds stop at once<br>if a step runs out of turn.</div>
${legend(p)}`;
  },
  motion: act(({ S, k, w, $, $$, tw, go, veil }) => {
    const none = (s) => tw(s, { opacity: 0 }, { opacity: 0 }, S, 0.05, "none");
    tw($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0 }, S + 0.9, 0.6);
    // back out of the example, to the three steps
    tw($("#s11-exw"), { opacity: 1 }, { opacity: 0 }, S + 0.05, 0.45, "none");
    go("three", S + 0.1, 1.15);
    ["style", "paint"].forEach((q) => veil(q, 0.7, 0, S + 0.4, 0.6));
    tw("#s11-n-style, #s11-n-paint", { opacity: 0 }, { opacity: 1 }, S + 0.6, 0.5, "none");
    tw(".world .arc", { opacity: 0 }, { opacity: 1 }, S + 0.85, 0.35, "none");
    tw("#s11-k1, #s11-k2", { opacity: 0 }, { opacity: 1 }, S + 0.85, 0.35, "none");
    // only finished work
    tw("#s11-w22, #s11-w21, #s11-w32, #s11-w31", { clipPath: "inset(-40px -40px -40px -40px)" }, { clipPath: "inset(-40px -40px -40px 102%)" }, w("only") - 0.05, 0.45, "power2.in", { stagger: 0.06 });
    tw($("#s11-k2"), { opacity: 1 }, { opacity: 0 }, w("only") + 0.1, 0.35, "none");
    ["r4u", "why", "a", "tf", "ts", "pull"].forEach((q) => none("#s11-" + q));
    tw("#s11-st, #s11-ly, #s11-pt, #s11-none", { opacity: 0 }, { opacity: 1 }, w("finished") - 0.1, 0.5, "none");
    tw("#s11-st-br span, #s11-pt-br span", { opacity: 0 }, { opacity: 0 }, S, 0.05, "none");
    tw(".world .arc.f", { strokeWidth: 6 }, { strokeWidth: 11 }, w("steps") - 0.1, 0.3);
    tw(".world .arc.f", { strokeWidth: 11 }, { strokeWidth: 6 }, w("it") + 0.2, 0.5, "power1.inOut");
    k.rise($("#s11-then"), w("steps") + 0.1, { y: 10, dur: 0.45 });
    k.rise($("#s11-now"), w("before") - 0.1, { y: 10, dur: 0.45 });
    // and finished work is locked
    ["style", "layout", "paint"].forEach((q, i) => {
      const g = "#s11-g-" + q, t = w("finished", 1) - 0.1 + i * 0.16, c = w("locked") + i * 0.13;
      tw($(g), { opacity: 0 }, { opacity: 1 }, t, 0.3, "none");
      tw($$(g + " .K-pane, " + g + " .K-shine"), { y: -70 }, { y: 0 }, t, 0.5, "power3.out");
      tw($$(g + " .K-shackle"), { y: -17 }, { y: 0 }, c, 0.14, "power3.in");
    });
    k.lockHud(w("locked") + 0.42);
    k.pulseMeter(w("locked") + 0.42, 2.2);
    // what it is good for
    const a = w("keep") - 0.1;
    go("here", a, 1.1);
    tw(".world .arc.f, #s11-then, #s11-now, #s11-k1", { opacity: 1 }, { opacity: 0 }, a, 0.3, "none", { immediateRender: false });
    ["style", "paint"].forEach((q) => veil(q, 0, 0.7, a + 0.3, 0.6));
    tw("#s11-n-style, #s11-n-paint", { opacity: 1 }, { opacity: 0 }, a, 0.5, "none");
    tw($("#s11-g-layout"), { opacity: 1 }, { opacity: 0 }, a + 0.45, 0.4, "none");
    tw(".sl", { opacity: 0 }, { opacity: 1 }, a + 0.75, 0.35, "none"); // one lock becomes a lock for each card
    tw($("#s11-c1"), { clipPath: "inset(0 0 100px 0)" }, { clipPath: "inset(0 0 100px 0)" }, S, 0.05, "none");
    tw($("#s11-edge"), { y: -100 }, { y: -100 }, S, 0.05, "none");
    tw($("#s11-below"), { y: -100 }, { y: -100 }, S, 0.05, "none");
    none("#s11-a2");
    none("#s11-tint");
    none(".plus");
    none(".two30");
    tw("#s11-ly-br span", { opacity: 0 }, { opacity: 0 }, S, 0.05, "none");
    k.rise($("#s11-mv"), w("ninety-nine") - 0.1, { y: 14, dur: 0.5 });
    const m = w("moved") - 0.15;
    tw($("#s11-c1"), { clipPath: "inset(0 0 100px 0)" }, { clipPath: "inset(0 0 0px 0)" }, m, 0.9, "power2.inOut");
    tw($("#s11-edge"), { y: -100 }, { y: 0 }, m, 0.9, "power2.inOut");
    tw($("#s11-below"), { y: -100 }, { y: 0 }, m, 0.9, "power2.inOut");
    tw("#s11-a2, #s11-tint, .plus", { opacity: 0 }, { opacity: 1 }, m + 0.45, 0.45, "none");
    k.rise($("#s11-ma"), w("not") - 0.05, { y: 14, dur: 0.5 });
    tw(".sl", { scale: 1 }, { scale: 1.22 }, w("one") - 0.05, 0.2, "power2.out", { transformOrigin: "100% 50%", stagger: 0.08 });
    tw(".sl", { scale: 1.22 }, { scale: 1 }, w("one") + 0.35, 0.35, "power1.inOut", { transformOrigin: "100% 50%", stagger: 0.08 });
    tw("#s11-ly-br span", { opacity: 0 }, { opacity: 1 }, w("not") + 0.15, 0.3, "none");
  }),
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("only") - 0.05, vol: 0.1 },
      { name: "page", at: ctx.word("finished", 1) - 0.05, vol: 0.16 },
      { name: "lock", at: ctx.word("locked"), vol: 0.3 },
      { name: "page", at: ctx.word("moved") - 0.1, vol: 0.22 },
      { name: "tick", at: ctx.word("one"), vol: 0.18 },
    ];
  },
};
