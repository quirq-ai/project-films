// 03 · The workshop. The text and the old picture of frame 02 fly to the two ends of a building,
// and the building is drawn between them: three rooms that are Blink's, and the rest of Chrome.
// Then the camera goes to the first door, where the steps wait: the page's code is a barrel organ,
// and the signal on the roof drops when its crank stops.

import { act } from "./_act.mjs";
import { pageCss, picture, sheets } from "./_page.mjs";
import { X, emptyIn, farIn, pageIn, shopCss, strip, world } from "./_shop.mjs";

const p = "s03";
const num = (k, n) => `<div class="big" id="s03-no-${k}" style="left:${X[k] + 182}px">${n}</div>`;
export default {
  id: "03",
  css: `${pageCss("#s03")}${shopCss("#s03", { scale: 0.27 })}
#s03 .world .ov { position: absolute; left: 0; top: 0; width: 6120px; height: 640px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
#s03 .ov path { stroke-dasharray: 100 110; }
#s03 .sign { position: absolute; left: 1160px; width: 3680px; top: -890px; display: flex; justify-content: center; align-items: baseline; gap: 110px; white-space: nowrap; }
#s03 .sign b { font: var(--display-w) 600px/1 var(--display); color: var(--ink); }
#s03 .sign i { font: italic var(--serif-w) 200px/1 var(--serif); color: var(--ink2); }
#s03 .big { position: absolute; top: 186px; width: 1160px; text-align: center; font: var(--display-w) 400px/1 var(--display); color: var(--ink); }
#s03 .wl { position: absolute; text-align: center; font: 500 70px/1 "JetBrains Mono", monospace; letter-spacing: 12px; color: var(--ink2); white-space: nowrap; }
#s03 .wl span { background: var(--bg); padding: 0 50px; }
#s03 .state { position: absolute; left: 260px; width: 540px; top: 198px; text-align: right; font: italic var(--serif-w) 48px/1.1 var(--serif); color: var(--ink); white-space: nowrap; }
`,
  html(ctx) {
    const rooms = {
      page: pageIn(ctx, p), style: emptyIn(p, "style"), layout: emptyIn(p, "layout"), paint: emptyIn(p, "paint"),
      far: farIn(ctx, p, { img: "closed.png", plate: "THE OLD PICTURE" }),
    };
    const over = `<svg class="ov" id="s03-rail"><path pathLength="100" d="M1700 -300H4320"/>${[1780, 2400, 3020, 3640, 4260].map((x) => `<path pathLength="100" d="M${x} -300V-148"/>`).join("")}</svg>
<div class="sign"><b id="s03-sb">Blink</b><i id="s03-sc">a part of Chrome</i></div>
<svg class="ov" id="s03-br"><path pathLength="100" d="M8 704V740H1137V704"/><path pathLength="100" d="M1183 704V740H4832V704"/></svg>
<svg class="ov" id="s03-bc"><path pathLength="100" d="M1183 820V856H6112V700"/></svg>
<div class="wl" id="s03-l1" style="left:0;width:1145px;top:705px"><span>THE PAGE</span></div>
<div class="wl" id="s03-l2" style="left:1175px;width:3665px;top:705px"><span>BLINK</span></div>
<div class="wl" id="s03-l3" style="left:1175px;width:4945px;top:821px"><span>CHROME</span></div>
${num("style", 1)}${num("layout", 2)}${num("paint", 3)}
<svg class="ov" id="s03-way"><path pathLength="100" d="M1480 760H4760"/><path pathLength="100" d="M4710 724L4766 760L4710 796"/>${["style", "layout", "paint"].map((k) => `<circle pathLength="100" cx="${X[k] + 762}" cy="760" r="20" style="fill:var(--ink)"/>`).join("")}</svg>
<div class="wl" id="s03-l4" style="left:1290px;width:3665px;top:860px">ALWAYS IN THIS ORDER</div>`;
    return `${world(ctx, p, { rooms, views: { all: strip(490), door: [0.728, 115, 380] }, at: "all", dark: { style: 0.72, layout: 0.72, paint: 0.72, far: 0.45 }, roof: true, over })}
<div class="state" id="s03-st">waiting for the page's code</div>
${sheets(ctx, p)}${picture(ctx, p)}`;
  },
  motion: act(({ S, k, w, $, tw, go, veil, turn, el }) => {
    // the two things from frame 02 take their places at the ends
    tw($("#s03-low"), { y: 0 }, { y: 0 }, S, 0.05, "none");
    tw("#s03-pf path", { strokeDashoffset: 0 }, { strokeDashoffset: 0 }, S, 0.05, "none");
    const at = S + 0.1;
    tw($("#s03-shot"), { x: 1096, y: 300, scale: 688 / 960, clipPath: "inset(-32px -32px -32px -32px)" }, { x: 1589.8, y: 541.7, scale: 0.1962, clipPath: "inset(0px 0px 204px 0px)" }, at, 1.1, "power3.inOut");
    tw($("#s03-words"), { x: 0, y: 0, scale: 1 }, { x: 119.7, y: 241.7, scale: 0.2298 }, at, 1.1, "power3.inOut");
    tw($("#s03-rules"), { x: 0, y: 0, scale: 1 }, { x: 119.7, y: 0, scale: 0.2298 }, at, 1.1, "power3.inOut");
    tw("#s03-words, #s03-rules", { opacity: 1 }, { opacity: 0 }, at + 0.75, 0.35, "none");
    tw($("#s03-shot"), { opacity: 1 }, { opacity: 0 }, at + 1.1, 0.25, "none");
    tw("#s03-pg, #s03-fr", { opacity: 0 }, { opacity: 1 }, at + 0.85, 0.3, "none");
    // the building between them
    tw(".world .bg", { opacity: 0 }, { opacity: 1 }, S + 0.5, 0.7, "none");
    tw(".world .veil", { opacity: 0 }, { opacity: (i) => [0, 0.72, 0.72, 0.72, 0.45][i] }, S + 0.1, 0.6, "none");
    tw(".world .K", { opacity: 0 }, { opacity: 1 }, S + 1.5, 0.5, "none");
    tw(".world .brs, .world .ltr, .world .rul", { opacity: 0 }, { opacity: 1 }, S + 1.3, 0.5, "none");
    k.drawPlate($("#s03-shell"), S + 0.15, 2.4);
    k.drawPlate($("#s03-roof"), S + 0.7, 2.0);
    ["page", "style", "layout", "paint", "far"].forEach((r, i) => k.drawPlate($("#s03-" + r), S + 0.3 + i * 0.1, 2.0));
    // Blink, a part of Chrome
    const b = w("Blink");
    k.draw(Array.from(el.querySelectorAll("#s03-rail path")), b - 0.3, 0.45, 0.2);
    tw($("#s03-sb"), { opacity: 0, y: 70 }, { opacity: 1, y: 0 }, b - 0.12, 0.55, "power3.out");
    k.draw(Array.from(el.querySelectorAll("#s03-br path")), b - 0.1, 0.5, 0.1);
    tw("#s03-l1, #s03-l2", { opacity: 0 }, { opacity: 1 }, b - 0.05, 0.3, "none");
    tw($("#s03-sc"), { opacity: 0, x: -50 }, { opacity: 1, x: 0 }, w("part") - 0.15, 0.5, "power3.out");
    k.draw(Array.from(el.querySelectorAll("#s03-bc path")), b + 0.1, 0.6, 0);
    tw($("#s03-l3"), { opacity: 0 }, { opacity: 1 }, b + 0.15, 0.3, "none");
    tw(".world .big", { opacity: 0 }, { opacity: 0.5 }, S + 1.6, 0.6, "none", { stagger: 0.12 });
    // the first door
    tw("#s03-br, #s03-bc, #s03-l1, #s03-l2, #s03-l3, #s03-rail, #s03-sb, #s03-sc", { opacity: 1 }, { opacity: 0 }, w("It") - 0.2, 0.3, "none", { immediateRender: false });
    go("door", w("It") - 0.15, 1.0);
    turn(".K-crank", [0], [900], 340, 402, w("It") + 0.1, w("finish") - w("It"), "none");
    tw($("#s03-st"), { opacity: 0 }, { opacity: 1 }, w("It") - 0.05, 0.25, "none");
    const f = w("finish") + 0.1;
    turn(".K-arm", [0], [-46], 1084, -214, f, 0.45, "back.out(2.2)");
    // three main steps, always in the same order
    go("all", w("then") + 0.1, 0.95);
    tw($("#s03-st"), { opacity: 1 }, { opacity: 0 }, f + 0.4, 0.3, "none");
    tw("#s03-rail, #s03-sb, #s03-sc", { opacity: 0 }, { opacity: 1 }, w("then") + 0.65, 0.4, "none");
    [["style", w("three")], ["layout", w("main")], ["paint", w("steps")]].forEach(([r, t]) => {
      veil(r, 0.72, 0, t - 0.1, 0.35);
      tw($("#s03-no-" + r), { opacity: 0.5 }, { opacity: 1 }, t - 0.1, 0.25, "none");
    });
    const way = Array.from(el.querySelectorAll("#s03-way path"));
    k.draw([way[0]], w("always") - 0.1, 0.8, 0);
    k.draw([way[1]], w("always") + 0.6, 0.2, 0);
    tw("#s03-way circle", { opacity: 0 }, { opacity: 1 }, w("always"), 0.3, "none", { stagger: 0.25 });
    tw($("#s03-l4"), { opacity: 0 }, { opacity: 1 }, w("always") + 0.1, 0.35, "none");
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.3, vol: 0.18 },
      { name: "seal", at: ctx.word("Blink") - 0.05, vol: 0.2 },
      { name: "lock", at: ctx.word("finish") + 0.12, vol: 0.3 },
      { name: "tick", at: ctx.word("three"), vol: 0.2 },
      { name: "tick", at: ctx.word("main"), vol: 0.2 },
      { name: "tick", at: ctx.word("steps"), vol: 0.2 },
    ];
  },
};
