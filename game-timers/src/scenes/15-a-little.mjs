// One test, as 100 pennants twice. 19 go up, and 18: the difference is one pennant. Cookie Cats, public
// data: 8,502 of 44,700 new players back on day 7, against 8,279 of 45,489.
import { stageCss } from "./_stage.mjs";
import { kit } from "./_motion.mjs";

const XS = [120, 1012], CX = 40, CY = 68, Y0 = 536, POLE = 52;
const spot = (g, i) => [XS[g] + 8 + (i % 20) * CX, Y0 + Math.floor(i / 20) * CY];
const UP = [19, 18], TXT = [["EARLY: A WAIT AT LEVEL 30", "8,502 OF 44,700"], ["LATE: A WAIT AT LEVEL 40", "8,279 OF 45,489"]];
const group = (g) => {
  let poles = "", low = "";
  for (let i = 0; i < 100; i++) { const [x, y] = spot(g, i); poles += `M${x},${y}V${y - POLE}`; if (i >= UP[g]) low += `M${x},${y - 17}l5,15l7,1l-1,-5Z`; }
  return `<g id="s15-g${g}"><path stroke-width="2" d="${poles}"/><path class="low" stroke-width="1.3" d="${low}"/>${Array.from({ length: UP[g] }, (_, i) => { const [x, y] = spot(g, i); return `<path class="pn" data-x="${x}" data-y="${y}" stroke-width="1.5" d="M${x},${y - 17}l5,15l7,1l-1,-5Z"/>`; }).join("")}</g>`;
};
export default {
  id: "15",
  css: `${stageCss("#s15")}
#s15 .say { font-size: 80px; }
#s15 .say span { display: inline-block; }
#s15 .low { fill: color-mix(in oklab, var(--ink) 16%, var(--bg)); stroke: var(--ink2); }
#s15 .num { font-size: 150px; top: 336px; }
#s15 .two { position: absolute; font: 500 20px/1.55 "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--ink); white-space: nowrap; top: 388px; }
#s15 .two i { font-style: normal; color: var(--ink2); letter-spacing: 1.4px; }
#s15 .un { position: absolute; top: 328px; height: 3px; width: 790px; background: var(--ink); transform-origin: 0 50%; }`,
  html: (ctx) => `${ctx.fig(10, "ONE TEST WITH A FORCED WAIT")}
<div class="say" id="s15-q" style="left:118px;top:200px"><span id="s15-q0">Does it bring people back?</span>&nbsp; <span id="s15-q1" style="color:var(--link)">A little.</span></div>
${[0, 1].map((g) => `<div class="lab" id="s15-h${g}" style="left:${XS[g] + 2}px;top:300px">${TXT[g][0]}</div><div class="un" id="s15-u${g}" style="left:${XS[g]}px"></div><div class="num" id="s15-n${g}" style="left:${XS[g] - 4}px">${UP[g]}</div><div class="two" id="s15-t${g}" style="left:${XS[g] + 138}px">IN 100 CAME BACK AFTER A WEEK<br><i>${TXT[g][1]}</i></div>`).join("")}
<svg class="ov" viewBox="0 0 1600 1000">${group(0)}${group(1)}</svg>
<div class="nt" id="s15-na" style="left:${XS[0] + 2}px;top:826px">COOKIE CATS, 90,189 NEW PLAYERS,<br>TWO RANDOM GROUPS</div>
<div class="nt" id="s15-nb" style="left:${XS[1] + 2}px;top:826px">ONE GAME, ONE TEST, AND A GATE,<br>NOT A BUILDING TIMER</div>`,
  motion: kit(function (tl, S, T, k, seg, el) {
    X.whole([X.id("g0"), X.id("g1")]);
    X.note(X.id("q0"), S + 0.06, null, { y: 24, dur: 0.55 });
    X.note(X.id("q1"), w("little") - 0.14, null, { y: 24, dur: 0.5 });
    // two fields of poles, with the pennants down
    X.run((t) => [0, 1].forEach((g) => { const u = Math.max(0, Math.min(1, (t - S - 0.25 - g * 0.3) / 1.3)), q = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; X.id("g" + g).style.clipPath = "inset(-20px " + (101 - 103 * q).toFixed(1) + "% -20px -20px)"; X.id("g" + g).style.opacity = u > 0 ? "1" : "0"; }));
    X.note(X.id("na"), w("puzzle") - 0.05, null);
    X.note([X.id("h0")], w("forced") - 0.1, null);
    X.note([X.id("h1")], w("forced") + 0.2, null);
    k.strike(X.id("u0"), w("early") - 0.1, 0.5);
    k.strike(X.id("u1"), w("late") - 0.1, 0.5);
    // up go the ones that came back
    [["nineteen", 0], ["eighteen", 1]].forEach(([word, g]) => {
      const at = w(word) - 0.1, l = $$(".pn", X.id("g" + g)).map((e, i) => ({ e, i, x: +e.dataset.x, y: +e.dataset.y })), n = l.length, num = X.id("n" + g);
      X.note([num, X.id("t" + g)], at, null, { y: 16 });
      X.run((t) => {
        let up = 0;
        for (const f of l) {
          const u = Math.max(0, Math.min(1, (t - at - f.i * 0.05) / 0.5)), q = 1 - Math.pow(1 - u, 3), top = f.y - 17 - 34 * q, wv = Math.sin(t * 3.4 - f.i * 0.9) * 2.2 * q;
          if (t >= at + f.i * 0.05) up += 1;
          const x1 = f.x + 5 + 23 * q, y1 = top + 15 - 7 * q + wv, x2 = f.x + 12 - 12 * q, y2 = top + 16 + 1 * q;
          f.e.setAttribute("d", "M" + f.x + "," + top.toFixed(1) + "L" + x1.toFixed(1) + "," + y1.toFixed(1) + "L" + x2.toFixed(1) + "," + y2.toFixed(1) + "Z");
          f.e.style.fill = "color-mix(in oklab, var(--link) " + (100 * q).toFixed(0) + "%, color-mix(in oklab, var(--ink) 16%, var(--bg)))";
          f.e.style.stroke = q > 0.5 ? "var(--link)" : "var(--ink2)";
        }
        const s = String(t < at ? n : Math.max(1, up));
        if (num.textContent !== s) num.textContent = s;
      });
    });
    X.note(X.id("nb"), w("week") + 0.02, null);
  }),
  sfx: (ctx) => [{ name: "keys", at: ctx.word("nineteen") - 0.05, vol: 0.2 }, { name: "keys", at: ctx.word("eighteen") - 0.05, vol: 0.2 }],
};
