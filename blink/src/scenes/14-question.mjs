// 14 · Night. The first three rooms, with their finished work still locked, and under them the two
// ends of one question: the line of code that asks, and the finished answer it would like to have.
// The code is the lab's (lab/run.mjs, part 6): it opens the card, stops, and reads offsetHeight.
// The finished answer, 64, is from before the change, so it is struck out and its place stays empty
// until style and layout have run on the spot.

import { act } from "./_act.mjs";
import { layoutIn, pageIn, shopCss, span, styleIn, world } from "./_shop.mjs";

const p = "s14";
/** The rooms and the two cards under them; frame 15 starts where this one ends. */
export const ASK = span(0, 3480);
export const askRooms = (ctx, p) => ({
  page: pageIn(ctx, p),
  style: styleIn(ctx, p, { hid: true }),
  layout: layoutIn(ctx, p, { side: `<div class="tall" style="top:196px"><div class="was" id="${p}-was" data-layout-allow-overlap>64</div><b class="blue" id="${p}-tn" data-layout-allow-overlap>164</b><i>PIXELS TALL</i></div>` }),
});
export const askCss = (sc) => `${shopCss(sc, { scale: 0.48 })}
${sc} .was { position: absolute; left: 0; top: 6px; font: var(--display-w) 128px/1 var(--display); color: var(--ink); }
${sc} .cc { position: absolute; left: 120px; top: 600px; width: 800px; height: 168px; box-sizing: border-box; border: 2px solid var(--ink2); border-radius: 8px; background: var(--surface); }
${sc} .cc h4 { margin: 0; position: absolute; left: 30px; top: 20px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); }
${sc} .ln { position: absolute; left: 66px; font: 400 25px/40px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
${sc} .mk { position: absolute; left: 30px; top: 65px; width: 20px; height: 22px; fill: var(--ink); }
${sc} .how { position: absolute; left: 372px; top: 101px; font: italic var(--serif-w) 38px/1.1 var(--serif); color: var(--ink); white-space: nowrap; }
${sc} .an { position: absolute; left: 1240px; top: 600px; width: 566px; height: 168px; box-sizing: border-box; border: 2px solid var(--ink2); border-radius: 8px; background: var(--surface); }
${sc} .an.gone { border-style: dashed; background: none; }
${sc} .an h4 { margin: 0; position: absolute; left: 30px; top: 20px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
${sc} .num { position: absolute; left: 30px; top: 46px; display: flex; align-items: baseline; gap: 18px; white-space: nowrap; }
${sc} .num b { font: var(--display-w) 112px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
${sc} .num.new b { color: var(--link); }
${sc} .num i { font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); }
${sc} .num u { position: absolute; left: -8px; top: 60px; width: 108px; height: 5px; border-radius: 3px; background: var(--ink); transform-origin: 0 50%; }
${sc} .ar { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 3.4; stroke-linecap: round; stroke-linejoin: round; }
${sc} .ar path { stroke-dasharray: 100 110; }
${sc} .fine { position: absolute; top: 788px; font: 400 17px/1.5 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
`;
export const askCards = (p) => `<div id="${p}-low"><div class="cc" id="${p}-cc"><h4>THE PAGE'S CODE</h4><svg class="mk" id="${p}-mk" viewBox="0 0 20 22"><path d="M2 1L19 11L2 21Z"/></svg><div class="ln" style="top:56px" id="${p}-l1">first.className = "card open";</div><div class="ln" style="top:102px" id="${p}-l2">first.offsetHeight</div><div class="how" id="${p}-how">how tall is this card now?</div></div>
<div class="an" id="${p}-an"><h4>THE FINISHED ANSWER</h4><div class="num" id="${p}-old" data-layout-allow-overlap><b>64</b><i>pixels, before the change</i><u id="${p}-x"></u></div></div>
<div class="an" id="${p}-fin"></div><div class="an gone" id="${p}-no"><h4 data-layout-allow-overlap>THE FINISHED ANSWER</h4><div class="num new" id="${p}-new" data-layout-allow-overlap><b data-layout-allow-overlap>164</b><i>pixels</i></div></div>
<svg class="ar"><path pathLength="100" id="${p}-q1" d="M938 684H1222"/><path pathLength="100" id="${p}-q2" d="M1206 672L1222 684L1206 696"/><path pathLength="100" id="${p}-u1" d="M397 594V556"/><path pathLength="100" id="${p}-u2" d="M384 570L397 555L410 570"/><path pathLength="100" id="${p}-d1" d="M1523 552V590"/><path pathLength="100" id="${p}-d2" d="M1510 577L1523 592L1536 577"/></svg></div>`;

export default {
  id: "14",
  css: askCss("#s14"),
  html(ctx) {
    return `${ctx.fig(8, "A QUESTION IN THE MIDDLE OF THE CODE · MEASURED IN CHROME 159")}
${world(ctx, p, { rooms: askRooms(ctx, p), views: { ask: ASK }, at: "ask", names: ["style", "layout"], bare: true, dark: { style: 0.62, layout: 0.62 }, glass: ["style", "layout"] })}
${askCards(p)}
<div class="fine" style="left:120px" id="s14-f1">Code that watches sizes (ResizeObserver) can send<br>the page round again, before paint.</div>
<div class="fine" style="left:1240px" id="s14-f2">If nothing has changed, the finished<br>answer comes straight back.</div>`;
  },
  motion: act(({ S, k, w, $, tw, veil, turn, seg }) => {
    const hold = (s, a) => tw(s, a, a, S, 0.05, "none");
    tw($(".world"), { opacity: 0 }, { opacity: 1 }, S, 0.4, "none");
    tw($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0 }, S + 0.4, 0.6);
    k.rise($("#s14-cc"), S + 0.35, { y: 16, dur: 0.6 });
    k.rise($("#s14-an"), S + 0.6, { y: 16, dur: 0.6 });
    hold("#s14-no, #s14-fin", { opacity: 0 });
    hold("#s14-op", { opacity: 0, marginRight: -63 });
    ["r4u", "why", "a", "tf", "ts", "pull", "a2", "tint"].forEach((q) => hold("#s14-" + q, { opacity: 0 }));
    hold(".plus, .two30", { opacity: 0 });
    hold(".brs span", { opacity: 0 });
    hold("#s14-tn", { opacity: 0 });
    hold("#s14-c1", { clipPath: "inset(0 0 100px 0)" });
    hold("#s14-edge, #s14-below", { y: -100 });
    // the code runs, and stops halfway
    turn(".K-crank", [0], [1260], 340, 402, S + 0.3, w("halfway") - S - 0.3, "none");
    tw($("#s14-l1"), { opacity: 0.45 }, { opacity: 1 }, w("code") - 0.15, 0.25, "none");
    tw($("#s14-op"), { marginRight: -63 }, { marginRight: 0 }, w("code"), 0.2, "power2.out");
    tw($("#s14-op"), { opacity: 0 }, { opacity: 1 }, w("code") + 0.12, 0.2, "none");
    tw($("#s14-mk"), { y: 0 }, { y: 46 }, w("halfway") - 0.15, 0.3, "power3.out");
    tw($("#s14-l2"), { opacity: 0.45 }, { opacity: 1 }, w("ask") - 0.15, 0.25, "none");
    k.rise($("#s14-f1"), w("halfway") + 0.2, { y: 10, dur: 0.45 });
    k.draw([$("#s14-q1")], w("ask") + 0.05, 0.5, 0);
    k.draw([$("#s14-q2")], w("ask") + 0.45, 0.15, 0);
    tw($("#s14-how"), { opacity: 0, clipPath: "inset(0 100% -20% 0)" }, { opacity: 1, clipPath: "inset(0 -2% -20% 0)" }, w("how") - 0.1, w("now") - w("how") + 0.3, "none");
    // the finished answer is from before the change
    tw($("#s14-x"), { scaleX: 0 }, { scaleX: 1 }, w("changed") - 0.05, 0.3, "power3.inOut");
    k.rise($("#s14-f2"), w("nothing") - 0.15, { y: 10, dur: 0.45 });
    tw($("#s14-an"), { opacity: 1 }, { opacity: 0 }, w("answer") - 0.25, 0.4, "none", { immediateRender: false });
    tw($("#s14-no"), { opacity: 0 }, { opacity: 1 }, w("answer") - 0.2, 0.4, "none");
    hold("#s14-new", { opacity: 0 });
    tw("#s14-q1, #s14-q2", { opacity: 1 }, { opacity: 0 }, w("answer") - 0.1, 0.35, "none");
    // so the two steps run on the spot
    const a = w("Style") - 0.15, b = w("layout") - 0.15;
    k.draw([$("#s14-u1")], a - 0.35, 0.3, 0);
    k.draw([$("#s14-u2")], a - 0.1, 0.15, 0);
    tw($("#s14-g-style"), { opacity: 1 }, { opacity: 0 }, a, 0.25, "none");
    veil("style", 0.62, 0, a, 0.25);
    tw($("#s14-hid"), { opacity: 1 }, { opacity: 0 }, a + 0.1, 0.15, "none");
    tw("#s14-r4u, #s14-why, #s14-a, #s14-tf, #s14-ts, #s14-pull", { opacity: 0 }, { opacity: 1 }, a + 0.15, 0.25, "none");
    k.counter(a + 0.1, "STEPS RUN", 4, 0.3);
    tw($("#s14-g-layout"), { opacity: 1 }, { opacity: 0 }, b, 0.25, "none");
    veil("layout", 0.62, 0, b, 0.25);
    tw($("#s14-c1"), { clipPath: "inset(0 0 100px 0)" }, { clipPath: "inset(0 0 0px 0)" }, b + 0.15, 0.55, "power2.inOut");
    tw("#s14-edge, #s14-below", { y: -100 }, { y: 0 }, b + 0.15, 0.55, "power2.inOut");
    tw("#s14-a2, #s14-tint, .plus, .two30", { opacity: 0 }, { opacity: 1 }, b + 0.4, 0.3, "none");
    tw($("#s14-was"), { opacity: 1 }, { opacity: 0 }, b + 0.3, 0.1, "none");
    tw($("#s14-tn"), { opacity: 0 }, { opacity: 1 }, b + 0.3, 0.1, "none");
    k.counter(b + 0.1, "STEPS RUN", 5, 0.3);
    k.draw([$("#s14-d1")], w("run") - 0.05, 0.3, 0);
    k.draw([$("#s14-d2")], w("run") + 0.2, 0.15, 0);
    k.pop($("#s14-new"), w("once") - 0.2, { from: 0.85, dur: 0.45 });
    tw($("#s14-fin"), { opacity: 0 }, { opacity: 1 }, w("once") - 0.1, 0.3, "none");
    tw("#s14-f1, #s14-f2", { opacity: 1 }, { opacity: 0 }, S + seg.dur - 0.45, 0.4, "none", { immediateRender: false });
  }),
  sfx(ctx) {
    const w = (x, n) => ctx.word(x, n);
    return [
      { name: "keys", at: w("code") - 0.1, vol: 0.14 },
      { name: "tick", at: w("halfway"), vol: 0.24 },
      { name: "pencil", at: w("changed") - 0.05, vol: 0.18 },
      { name: "lock", at: w("Style") - 0.1, vol: 0.16 },
      { name: "lock", at: w("layout") - 0.1, vol: 0.16 },
      { name: "seal", at: w("once") - 0.15, vol: 0.24 },
    ];
  },
};
