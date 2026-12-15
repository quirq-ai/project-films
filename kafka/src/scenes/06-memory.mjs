// 06 · The newest part is only in memory. Back to the whole machine: the list is a file (its real
// name, from kafka/the-log), and it has two ends. The new end lies on the lit desk. Then the crank
// turns by itself, "later", and the old end goes down into the chest while new messages keep
// landing under the stamp.

import { DESK, M, viewOf, crankD, nameAt } from "../../assets/plates/src/world.mjs";
import { worldCss, ov, cell, stamp, crank, midOf, on } from "./_world.mjs";

const p = viewOf(DESK), at = midOf(DESK, 5), c = crankD(DESK), n = nameAt(DESK);
const pts = (q) => q.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
// the paper on the desk (from the roller to the roll), and the strip that hangs into the chest
const FLAT = [p(M.rx - 6, M.T0 - 1, M.H), p(DESK.roll, M.T0 - 1, M.H), p(DESK.roll, M.T1 + 1, M.H), p(M.rx - 6, M.T1 + 1, M.H)];
const HANG = [p(M.rx - 16, M.T0, M.cH), p(M.rx - 16, M.T1, M.cH), p(M.rx - 16, M.T1, M.H - 16), p(M.rx - 16, M.T0, M.H - 16)];
const bars = [0, 1, 2].map((i) => `<path class="bar" id="s06-b${i}" d="M${HANG[3].map((v) => v.toFixed(1)).join(" ")}L${HANG[2].map((v) => v.toFixed(1)).join(" ")}"/>`).join("");
const [mx, my] = on(n.memory), [dx] = on(n.disk);

export default {
  id: "06",
  css: `${worldCss("#s06")}
#s06 .win { position: absolute; left: 46px; top: 176px; width: 1828px; height: 716px; overflow: hidden; -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 5%, #000 96%, transparent); mask-image: linear-gradient(to bottom, transparent 0, #000 5%, #000 96%, transparent); }
#s06 .win .pw { left: 194px; top: -62px; }
#s06 .bar { stroke: var(--ink); stroke-width: 2.4; }
#s06 .tag { left: 132px; top: 216px; width: 470px; height: 106px; }
#s06 .tag .v { font-size: 26px; }
#s06 .um { left: ${mx - 80}px; top: ${my + 17}px; width: 160px; }
#s06 .ud { left: ${dx - 50}px; top: ${on(n.disk)[1] + 15}px; width: 100px; }
#s06 .m1 { left: 850px; top: 700px; font-size: 48px; }
#s06 .m2 { left: 852px; top: 768px; }
#s06 .d1 { left: 132px; top: 420px; font-size: 44px; }
`,
  html(ctx) {
    const cells = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => cell(DESK, i, { id: "s06-c" + i, me: i === 0 })).join("");
    return `${ctx.fig(3, "ONE FILE, IN TWO PLACES")}
<div class="win"><div class="pw" id="s06-pw">${ctx.plate("desk")}
${ov(`<defs><clipPath id="s06-flat"><polygon points="${pts(FLAT)}"/></clipPath><clipPath id="s06-hang"><polygon points="${pts(HANG)}"/></clipPath></defs>
<g clip-path="url(#s06-flat)"><g id="s06-cells">${cells}</g></g><g clip-path="url(#s06-hang)">${bars}</g>
${crank(DESK, "s06-crank")}${stamp({ id: "s06-st", x: at[0], y: at[1] + 8, ns: [5, 6, 7, 8] })}`)}</div></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080"><path pathLength="100" id="s06-l" d="M602 268H690L760 418"/></svg>
<div class="card tag" id="s06-t"><div class="h">THE LIST IS A FILE</div><div class="v">00000000000000000000.log</div></div>
<div class="it d1 k" id="s06-d1">on disk, later</div>
<div class="rule k um" id="s06-um"></div><div class="rule k ud" id="s06-ud"></div>
<div class="it m1 k" id="s06-m1">the new part is only here</div><div class="lab m2" id="s06-m2">AS LONG AS THE LIGHT IS ON</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // from close by to the whole machine: the same paper, further away
    tl.fromTo($("#s06-pw"), { scale: 1.62, transformOrigin: "44% 47%" }, { scale: 1, duration: 1.5, ease: "power3.inOut" }, S + 0.02);
    k.rise($("#s06-t"), w("file") - 0.25, { y: 14, dur: 0.45 });
    k.draw([$("#s06-l")], w("file") - 0.05, 0.45, 0);
    // writing: one more lands, and it lands on the desk
    const hop = (h, shift, i) => {
      tl.fromTo($("#s06-st"), { y: -40 }, { y: 0, duration: 0.13, ease: "power3.in", immediateRender: false }, h - 0.13);
      tl.fromTo($("#s06-c" + (5 + i)), { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, h);
      tl.fromTo($("#s06-st"), { y: 0 }, { y: -40, duration: 0.2, ease: "power2.out", immediateRender: false }, h + 0.08);
      tl.fromTo($("#s06-st-n" + i), { opacity: 1 }, { opacity: 0, duration: 0.04, ease: "none", immediateRender: false }, h + 0.16);
      tl.fromTo($("#s06-st-n" + (i + 1)), { opacity: 0 }, { opacity: 1, duration: 0.04, ease: "none" }, h + 0.16);
    };
    tl.fromTo($("#s06-st"), { y: -40 }, { y: -40, duration: 0.01 }, S);
    hop(w("writes") + 0.05, 0, 0);
    // memory
    k.strike($("#s06-um"), w("memory") - 0.15, 0.45, 0);
    k.rise($("#s06-m1"), w("new") - 0.1, { y: 12, dur: 0.45 });
    k.rise($("#s06-m2"), w("memory") + 0.1, { y: 8, dur: 0.4 });
    // later, by itself: the crank turns, the old end goes down, the new end keeps growing
    const a = w("saves") - 0.1, d = 1.75;
    tl.fromTo($("#s06-crank"), { rotation: 0, svgOrigin: $("#s06-crank").dataset.o }, { rotation: 720, duration: d, ease: "power1.inOut" }, a);
    tl.fromTo($("#s06-cells"), { x: 0 }, { x: -224, duration: d, ease: "power1.inOut", immediateRender: false }, a);
    [0, 1, 2].forEach((i) => tl.fromTo($("#s06-b" + i), { y: -70 * i - 6, opacity: 1 }, { y: 224 - 70 * i, opacity: 1, duration: d, ease: "power1.inOut" }, a));
    // what has gone over the edge is the chest's: its number leaves the desk
    tl.fromTo($("#s06-c1-n"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, a + d - 0.42);
    hop(a + d * 0.5 + 0.05, 112, 1);
    hop(a + d + 0.02, 224, 2);
    k.strike($("#s06-ud"), w("disk") - 0.15, 0.4, 0);
    k.rise($("#s06-d1"), w("disk") - 0.1, { y: 12, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("writes") + 0.05, vol: 0.2 },
      { name: "tick", at: ctx.word("saves"), vol: 0.14 },
      { name: "tick", at: ctx.word("disk"), vol: 0.14 },
    ];
  },
};
