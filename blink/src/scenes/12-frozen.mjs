// 12 · What the lock buys when the page scrolls. The camera goes to the list, locked and already
// written, and on through the hatch. There the lab's run 7 is played at real speed: the page
// scrolls 2,400 pixels at 600 a second, and its code stands still for two of those seconds (from
// 225 pixels down to 1,425). The watch turns once in two seconds; the counter is the new pictures
// made while the code stood still, 120 in the film's two seconds, as in each of the nine runs.

import { act } from "./_act.mjs";
import { X, farIn, layoutIn, near, paintIn, roll, shopCss, styleIn, world } from "./_shop.mjs";
import { KEPT, kept, keptCss } from "./11-locked.mjs";

const p = "s12";
const C = 138, Y = 158, R = 84; // the watch on the far room's wall
const tick = (a, r0) => { const t = (a * Math.PI) / 180; return `M${(C + r0 * Math.sin(t)).toFixed(1)} ${(Y - r0 * Math.cos(t)).toFixed(1)}L${(C + (R - 7) * Math.sin(t)).toFixed(1)} ${(Y - (R - 7) * Math.cos(t)).toFixed(1)}`; };
export default {
  id: "12",
  css: `${shopCss("#s12")}${keptCss("#s12")}
#s12 .wt { position: absolute; left: 0; top: 0; width: 400px; height: 330px; overflow: visible; fill: none; stroke: var(--ink); stroke-linecap: round; stroke-linejoin: round; }
#s12 .wt .face { fill: var(--surface); stroke-width: 3; }
#s12 .wt .pie { stroke: color-mix(in oklab, var(--ink) 20%, transparent); stroke-width: 60; stroke-linecap: butt; stroke-dasharray: 100 110; }
#s12 .wt .hand { stroke-width: 4.5; }
#s12 .wt .hub { fill: var(--ink); stroke: none; }
#s12 .dl { position: absolute; width: 40px; margin: -10px 0 0 -20px; text-align: center; font: 500 16px/20px "JetBrains Mono", monospace; color: var(--ink); }
#s12 .wl { position: absolute; left: 54px; top: 22px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s12 .sta { position: absolute; left: 250px; top: 62px; font: italic var(--serif-w) 44px/1.1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s12 .sta.on { color: var(--ink); font-size: 38px; top: 72px; }
#s12 .sec { position: absolute; left: 250px; top: 120px; font: var(--display-w) 82px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s12 .secl { position: absolute; left: 253px; top: 202px; font: italic var(--serif-w) 30px/1 var(--serif); color: var(--ink2); }
#s12 .np { position: absolute; left: 414px; top: 10px; width: 190px; font: var(--display-w) 136px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; text-align: right; }
#s12 .npl { position: absolute; left: 626px; top: 22px; font: italic var(--serif-w) 37px/1.16 var(--serif); color: var(--ink); white-space: nowrap; }
#s12 .nps { position: absolute; left: 628px; top: 114px; font: 400 16px/1.4 "JetBrains Mono", monospace; letter-spacing: -0.2px; color: var(--ink2); white-space: nowrap; }
#s12 .wheel { position: absolute; left: 4562px; top: 40px; width: 250px; font: 400 17px/1.5 "JetBrains Mono", monospace; color: var(--ink2); }
#s12 .plq { position: absolute; left: 4845px; top: 462px; width: 110px; height: 32px; box-sizing: border-box; border: 1.6px solid var(--ink); border-radius: 5px; background: var(--surface); font: 500 16px/29px "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink); text-align: center; white-space: nowrap; }
#s12 .tape { position: absolute; left: 258px; top: 420px; width: 136px; height: 24px; background: radial-gradient(circle, var(--ink2) 2.3px, transparent 2.9px) 0 0/8px 8px; }
#s12 .gls { color: var(--ink); }
`,
  html(ctx) {
    const watch = `<div class="wl">THE PAGE'S CODE</div>
<svg class="wt" viewBox="0 0 400 330"><circle class="face" cx="${C}" cy="${Y}" r="${R}"/><circle class="pie" id="s12-pie" cx="${C}" cy="${Y}" r="30" pathLength="100" transform="rotate(-90 ${C} ${Y})"/><path stroke-width="2.6" d="${[0, 90, 180, 270].map((a) => tick(a, R - 20)).join("")}"/><path stroke-width="1.4" d="${Array.from({ length: 40 }, (_, i) => i * 9).filter((a) => a % 90).map((a) => tick(a, R - 13)).join("")}"/><path stroke-width="3" d="M${C - 9} ${Y - R - 2}V${Y - R - 14}H${C + 9}V${Y - R - 2}M${C + 58} ${Y - R + 18}L${C + 68} ${Y - R + 8}"/><g id="s12-hand"><path class="hand" d="M${C} ${Y + 14}V${Y - 36}"/></g><circle class="hub" cx="${C}" cy="${Y}" r="6.5"/></svg>
${[["2", 0, -48], ["0.5", 46, 0], ["1", 0, 50], ["1.5", -46, 0]].map(([t, x, y]) => `<div class="dl" style="left:${C + x}px;top:${Y + y}px" data-layout-allow-overlap>${t}</div>`).join("")}
<div class="sta" id="s12-run0" data-layout-allow-overlap>running</div><div id="s12-frz"><div class="sta on" data-layout-allow-overlap>frozen for</div><div class="sec" id="s12-sec" data-layout-allow-overlap>0.00</div><div class="secl" data-layout-allow-overlap>seconds</div></div>`;
    const count = `<div class="np" id="s12-np">0</div><div class="npl" id="s12-npl">new pictures, made while<br>the page's code stood still</div><div class="nps" id="s12-nps">120 in each of nine runs. On a busy Mac: 53 at worst.</div>`;
    const rooms = {
      style: styleIn(ctx, p, { hid: true }),
      layout: layoutIn(ctx, p, { side: kept(p), seals: true, plate: KEPT }),
      paint: `<div class="gls" id="s12-skip">Steps can be skipped, never swapped.</div>` + paintIn(ctx, p, { plate: "WHILE SCROLLING: STYLE 0, LAYOUT 0, PAINT 0" }),
      far: `<div id="s12-watch">${watch}</div><div id="s12-cnt">${count}</div><div class="tape" id="s12-tape"></div>` + farIn(ctx, p, { img: "tall.png", plate: "SHOWN AT REAL SPEED" }),
    };
    const over = `<div class="wheel" id="s12-wh">If a page's own code<br>handles the wheel,<br>scrolling waits for it.</div>${roll("s12-roll", X.wall + 12)}<div class="plq" id="s12-plq">THE LIST</div>`;
    return `${ctx.fig(7, "MEASURED: TWO SECONDS WITH THE PAGE'S CODE FROZEN")}
${world(ctx, p, { rooms, views: { from: near("layout"), list: near("paint"), far: near("far", 150) }, at: "from", names: ["layout", "paint"], bare: true, read: ["paint", "far"], dark: { style: 0.7, paint: 0.7, far: 0.7 }, glass: ["style", "paint"], over })}`;
  },
  motion: act(({ S, k, w, $, tw, go, veil, turn, clock }) => {
    const hold = (s, a) => tw(s, a, a, S, 0.05, "none");
    ["r4u", "why", "a", "tf", "ts", "pull"].forEach((q) => hold("#s12-" + q, { opacity: 0 }));
    tw($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0 }, S + 0.9, 0.6);
    // the list, already written
    go("list", S + 0.1, 1.5, "power2.inOut");
    veil("layout", 0, 0.7, S + 0.4, 0.8);
    veil("paint", 0.7, 0, S + 0.6, 0.8);
    tw($("#s12-n-paint"), { opacity: 0 }, { opacity: 1 }, S + 0.8, 0.5, "none");
    k.rise($("#s12-skip"), w("no") - 0.2, { y: 14, dur: 0.6 });
    tw("#s12-pt-br span", { opacity: 0 }, { opacity: 1 }, w("run") - 0.25, 0.35, "none");
    tw("#s12-list .li", { x: 0 }, { x: 8 }, w("already") - 0.1, 0.16, "power2.out", { stagger: 0.03 });
    tw("#s12-list .li", { x: 8 }, { x: 0 }, w("already") + 0.1, 0.3, "power1.inOut", { stagger: 0.03 });
    // on through the hatch
    const g = w("froze") - 0.55;
    go("far", g, 1.45, "power2.inOut");
    tw($("#s12-skip"), { opacity: 1 }, { opacity: 0 }, g + 0.15, 0.35, "none", { immediateRender: false });
    veil("paint", 0, 0.5, g + 0.4, 0.8);
    veil("far", 0.7, 0, g + 0.4, 0.8);
    hold("#s12-frz", { opacity: 0 });
    hold("#s12-cnt", { opacity: 0 });
    hold("#s12-tape", { opacity: 0 });
    // the run, at the speed it had: 600 pixels of the page a second, 0.865 units to a pixel here
    const f = w("two") - 0.1, t0 = f - 0.375, px = 692 / 800;
    tw($("#s12-pic"), { y: 0 }, { y: -2400 * px }, t0, 4, "none");
    turn(".K-ra", [0], [-960], 194, 392, t0, 4, "none");
    turn(".K-rb", [0], [960], 194, 488, t0, 4, "none");
    tw($("#s12-tape"), { opacity: 0 }, { opacity: 1 }, t0, 0.15, "none");
    tw($("#s12-tape"), { backgroundPosition: "0px 0px" }, { backgroundPosition: "480px 0px" }, t0, 4, "none");
    tw($("#s12-tape"), { opacity: 1 }, { opacity: 0 }, t0 + 4, 0.2, "none");
    tw($("#s12-run0"), { opacity: 1 }, { opacity: 0 }, f - 0.06, 0.06, "none");
    tw($("#s12-frz"), { opacity: 0 }, { opacity: 1 }, f, 0.06, "none");
    tw($("#s12-cnt"), { opacity: 0 }, { opacity: 1 }, f - 0.15, 0.15, "none");
    turn("#s12-hand", [0], [360], 138, 158, f, 2, "none");
    tw($("#s12-pie"), { strokeDashoffset: 100 }, { strokeDashoffset: 0 }, f, 2, "none");
    clock($("#s12-sec"), f, 2, 2);
    clock($("#s12-np"), f, 2, 120, (v) => String(Math.round(v)));
    k.rise($("#s12-wh"), w("page") + 0.1, { y: 10, dur: 0.45 });
    // all from the old list
    tw($("#s12-roll"), { scale: 1 }, { scale: 1.14 }, w("old") - 0.1, 0.25, "power2.out", { transformOrigin: "50% 100%" });
    tw($("#s12-roll"), { scale: 1.14 }, { scale: 1 }, w("list", 1) + 0.1, 0.4, "power1.inOut", { transformOrigin: "50% 100%" });
  }),
  sfx(ctx) {
    const f = ctx.word("two") - 0.1;
    return [
      { name: "whoosh", at: ctx.seg.start + 0.3, vol: 0.1 },
      { name: "tick", at: ctx.word("already"), vol: 0.16 },
      { name: "lock", at: f, vol: 0.2 },
      ...[0.5, 1, 1.5].map((d) => ({ name: "tick", at: f + d, vol: 0.2 })),
      { name: "bell", at: f + 2, vol: 0.16 },
      { name: "page", at: ctx.word("old"), vol: 0.14 },
    ];
  },
};
