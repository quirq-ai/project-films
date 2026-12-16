// 09 · What you can guess is cheap. Fig. 6. The whole night at once, drawn from the zip itself:
// what each of the 2,880 lines cost, and under the hours the notes, each a line back to what it
// copies. "Follow the notes" goes through the night once, and the folded strip opens with it.

import { DRAWN, paperCss, strip, ov, motion } from "./_paper.mjs";

const f = (n) => +n.toFixed(1);
const X0 = 124, X1 = 1292, M = (X1 - X0) / 960, K = 0.72, AX = 496, AY = 536, TOTAL = 43334, RX = 1336;
const mean = (a) => (a.reduce((p, v) => p + v, 0) / a.length).toFixed(1);
const rows = [["lamp", 222, "easy to guess"], ["wind", 342, "hard to guess"], ["door", 462, "easy to guess"]];
const sky = (c, y) => `M${X0} ${y}` + c.map((v, i) => `V${f(y - v * K)}H${f(X0 + (i + 1) * M)}`).join("") + `V${y}Z`;
const EACH = 4; // one note in four is drawn: all 3,277 would be one grey band
const arcs = DRAWN.notes.filter((_, i) => i % EACH === 0).map(([p, back]) => {
  const x = X0 + (p / TOTAL) * 960 * M, w = (back / TOTAL) * 960 * M;
  return w < 1 ? "" : `M${f(x)} ${AY}A${f(w / 2)} ${f(8.4 * Math.sqrt(w))} 0 0 1 ${f(x - w)} ${AY}`;
}).join("");
const dark = X0 + 613 * M, hour = (h) => X0 + h * 60 * M;

export default {
  id: "09",
  css: `${paperCss("#s09")}
#s09 .sky { fill: var(--ink); stroke: none; opacity: .86; }
#s09 .dk { fill: var(--link); stroke: none; }
#s09 .base { stroke: var(--ink2); stroke-width: 1.4; }
#s09 .tk { stroke: var(--ink2); stroke-width: 1.6; }
#s09 .ov text.hr { font-size: 19px; font-weight: 500; fill: var(--muted); }
#s09 .ov text.nm { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); font-size: 42px; fill: var(--ink); }
#s09 .ov text.gs { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); font-size: 40px; fill: var(--ink2); }
#s09 .ov text.bt { font-size: 22px; font-weight: 600; letter-spacing: 1px; }
#s09 .ov text.sm { font-size: 18px; font-weight: 500; letter-spacing: 1.5px; fill: var(--muted); }
#s09 .ov text.an { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); font-size: 33px; }
#s09 .ov text.an.k { fill: var(--link); }
#s09 .ld { stroke: var(--link); stroke-width: 2; }
#s09 .arcs { stroke: color-mix(in oklab, var(--ink2) 52%, var(--bg)); stroke-width: 1.1; }
#s09 .hit { stroke: var(--link); stroke-width: 1.7; opacity: .8; }
#s09 .front { stroke: var(--link); stroke-width: 3; }
#s09 .ov text.num { font-family: var(--display); font-weight: var(--display-w); font-size: 100px; fill: var(--link); font-variant-numeric: tabular-nums; }
`,
  html(ctx) {
    return `${ctx.fig(6, "WHAT EVERY LINE OF THE NIGHT COST IN THE ZIP")}
<div class="pw">${ov(`<defs><clipPath id="s09-cs"><rect id="s09-rs" x="${X0 - 4}" y="80" width="0" height="400"/></clipPath><clipPath id="s09-ca"><rect id="s09-ra" x="${X0 - 4}" y="${AY - 4}" width="0" height="330"/></clipPath><path id="s09-arcs" d="${arcs}"/></defs>
${rows.map(([id, y, g]) => `<text class="nm" id="s09-n-${id}" x="-88" y="${y}">the ${id}</text><path class="base" d="M${X0} ${y}H${X1}"/>`).join("")}
<g clip-path="url(#s09-cs)">${rows.map(([id, y]) => `<path class="sky" d="${sky(DRAWN.cost[id], y)}"/>`).join("")}</g>
<rect class="dk" id="s09-dk" x="${f(dark - 2.5)}" y="${f(222 - DRAWN.cost.lamp[613] * K)}" width="5" height="${f(DRAWN.cost.lamp[613] * K)}"/>
<path class="ld" id="s09-ld" d="M${f(dark + 10)} ${f(222 - DRAWN.cost.lamp[613] * K + 8)}h26"/>
<text class="an k" id="s09-ad" x="${f(dark + 46)}" y="${f(222 - DRAWN.cost.lamp[613] * K + 18)}">the lamp goes dark</text>
<text class="an" id="s09-af" x="${X0 + 20}" y="140">the first minute: nothing to copy yet</text>
<g id="s09-ax">${Array.from({ length: 17 }, (_, h) => `<path class="tk" d="M${f(hour(h))} ${AX - 12}v${h % 2 ? 7 : 12}"/>${h % 2 ? "" : `<text class="hr" x="${f(hour(h))}" y="${AX + 20}" text-anchor="middle">${String((16 + h) % 24).padStart(2, "0")}:00</text>`}`).join("")}</g>
${rows.map(([id, y, g]) => `<text class="gs" id="s09-g-${id}" x="${RX}" y="${y - 34}">${g}</text><text class="bt" id="s09-b-${id}" x="${RX}" y="${y}">${mean(DRAWN.cost[id])} BITS A LINE</text>`).join("")}
<g id="s09-nt"><text class="nm" x="-88" y="${AY + 40}">the notes</text><text class="sm" x="-88" y="${AY + 76}">ONE IN FOUR</text><text class="sm" x="-88" y="${AY + 102}">IS DRAWN</text></g>
<use class="arcs" id="s09-ua" href="#s09-arcs"/>
<g clip-path="url(#s09-ca)"><use class="hit" href="#s09-arcs"/></g>
<path class="front" id="s09-fr" d="M0 96V${AY + 300}"/>
${strip({ id: "s09-st", x: 1572, y: 528, s: 0.49, panels: Array(6).fill([null, null, null]), holes: false })}
<text class="num" id="s09-num" data-layout-allow-overlap x="${RX - 2}" y="${AY + 200}">0</text>
<text class="gs" id="s09-lb" x="${RX}" y="${AY + 248}">letters back</text>`)}</div>`;
  },
  motion: motion(function ($, w) {
    const at = (x, n) => w(x, n) - S;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.rise(["lamp", "wind", "door"].map((r) => $("#s09-n-" + r)), S + 0.05, { y: 10, dur: 0.4, stagger: 0.06 });
    k.fade([$("#s09-ax"), $("#s09-nt"), $("#s09-ua")], S + 0.25, 0.6);
    k.rise([$("#s09-st-m")], S + 0.2, { y: 20, dur: 0.5 });
    k.rise([$("#s09-af")], S + 0.7, { y: 8, dur: 0.4 });
    k.rise(["lamp", "wind", "door"].map((r) => $("#s09-g-" + r)), w("guessed") - 0.2, { y: 10, dur: 0.4, stagger: 0.1 });
    k.rise(["lamp", "wind", "door"].map((r) => $("#s09-b-" + r)), w("less") - 0.1, { y: 10, dur: 0.4, stagger: 0.1 });
    k.fade([$("#s09-dk"), $("#s09-ld")], w("costs") - 0.1, 0.25);
    k.rise([$("#s09-ad")], w("costs") - 0.1, { y: 8, dur: 0.4 });
    k.fade([$("#s09-num"), $("#s09-lb")], w("And") - 0.1, 0.4);
    const rs = $("#s09-rs"), ra = $("#s09-ra"), fr = $("#s09-fr"), num = $("#s09-num"), X0 = 124, L = 1168;
    const go = at("follow") - 0.05, end = at("back") + 0.15;
    clock((t) => {
      rs.setAttribute("width", (8 + L * out(t, 0.12, 1.7)).toFixed(1));
      const p = Math.max(0, Math.min(1, (t - go) / (end - go)));
      ra.setAttribute("width", (p ? 4 + L * p : 0).toFixed(1));
      fr.setAttribute("transform", "translate(" + (X0 + L * p).toFixed(1) + " 0)");
      fr.style.opacity = (ramp(t, go - 0.2, go) * (1 - ramp(t, end, end + 0.3)) * 0.8).toFixed(3);
      num.textContent = Math.round(43334 * p).toLocaleString("en-US");
      lay($("#s09-st"), 1 - p);
    });
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.15, vol: 0.14 },
      { name: "tick", at: ctx.word("costs"), vol: 0.16 },
      { name: "whoosh", at: ctx.word("follow"), vol: 0.12 },
      { name: "page", at: ctx.word("comes"), vol: 0.24 },
    ];
  },
};
