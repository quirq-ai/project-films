// 08 · The lamp goes dark. Fig. 5. The lamp room from close by, and the next minute's line. The
// light goes out as "dark" is spelled out, and the bits of d, a, r and k run down from them: zip has
// no earlier "dark" to point back to. Then three real costs on one scale: the night's first line,
// this one, and an ordinary one.

import { DRAWN, paperCss, cellsCss, cells, ov, motion } from "./_paper.mjs";
import { LENS } from "../../assets/plates/src/tower-geo.mjs";

const W = 78, X = 452, Y = 128, DY = Y + W + 42, STEP = 29;
const piece = DRAWN.lines["02:13 lamp dark"], spelled = piece.filter((p) => p.kind === "new");
const cost = { first: DRAWN.cost.lamp[0], dark: DRAWN.cost.lamp[613], usual: DRAWN.cost.lamp[612] };
const BX = 700, PX = 6.5, bars = [["first", "16:00 lamp lit", cost.first, 678], ["dark", "02:13 lamp dark", cost.dark, 744], ["usual", "02:12 lamp lit", cost.usual, 810]];
const rays = [-1, 1].flatMap((d) => [-3, -2, -1, 0, 1, 2, 3].map((i) => {
  const a = i * 0.17, r0 = 150, r1 = i % 2 ? 250 : 300, f = (r, g) => `${(LENS[0] + d * r * Math.cos(a)).toFixed(1)} ${(LENS[1] + r * Math.sin(a)).toFixed(1)}`;
  return `M${f(r0)}L${f(r1)}`;
})).join("");

export default {
  id: "08",
  css: `${paperCss("#s08")}${cellsCss("#s08")}
#s08 .veil { position: absolute; left: -120px; top: 60px; width: 1000px; height: 1000px; background: radial-gradient(ellipse 50% 50% at 50% 50%, var(--ink) 0%, color-mix(in oklab, var(--ink) 82%, transparent) 34%, color-mix(in oklab, var(--ink) 34%, transparent) 70%, transparent 100%); }
#s08 .glow { stroke: none; }
#s08 .rays { stroke: var(--link); stroke-width: 3; }
#s08 .core { fill: var(--link); stroke: none; }
#s08 .cell.cp rect { fill: color-mix(in oklab, var(--link) 7%, var(--surface)); }
#s08 .hot rect { fill: var(--link); stroke: var(--link); } #s08 .hot text { fill: var(--surface); }
#s08 .ov text.bit { font-size: 26px; font-weight: 600; fill: var(--link); }
#s08 .brk { stroke: var(--ink2); stroke-width: 2.2; stroke-dasharray: 100 110; } #s08 .brk.k { stroke: var(--link); }
#s08 .ov text.it { font-size: 37px; }
#s08 .ov text.n { font-size: 22px; font-weight: 600; } #s08 .ov text.n.k { fill: var(--link); }
#s08 .ov text.lab { font-size: 23px; font-weight: 500; }
#s08 .ov text.hd { font-size: 20px; font-weight: 500; letter-spacing: 4px; fill: var(--muted); }
#s08 .track { stroke: var(--line); stroke-width: 2; }
#s08 .bar { stroke: none; } #s08 .bar.first { fill: color-mix(in oklab, var(--ink) 26%, var(--bg)); } #s08 .bar.dark { fill: var(--link); } #s08 .bar.usual { fill: var(--ink); }
#s08 .ov text.x4 { font-family: var(--display); font-weight: var(--display-w); font-size: 78px; fill: var(--link); }
#s08 .ring { stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; }
`,
  html(ctx) {
    const at = (i) => X + i * W;
    const codes = spelled.map((p, j) => [...p.code].map((b, i) => `<text class="bit" id="s08-d${j}-${i}" x="${at(p.from) + W / 2}" y="${DY + 24 + i * STEP}" text-anchor="middle">${b}</text>`).join("")).join("");
    return `${ctx.fig(5, "ONE MINUTE LATER, 02:13")}
<div class="pw" id="s08-pw">${ov(`<defs><radialGradient id="s08-rg"><stop offset="0" stop-color="var(--link)" stop-opacity="0.42"/><stop offset="0.4" stop-color="var(--link)" stop-opacity="0.14"/><stop offset="1" stop-color="var(--link)" stop-opacity="0"/></radialGradient></defs><circle class="glow" id="s08-glow" cx="${LENS[0]}" cy="${LENS[1]}" r="300" fill="url(#s08-rg)"/>`)}${ctx.plate("lantern")}
${ov(`<g id="s08-lit"><path class="rays" d="${rays}"/><circle class="core" cx="${LENS[0]}" cy="${LENS[1]}" r="20"/></g>
${cells({ id: "s08", x: X, y: Y, text: "02:13 lamp dark\n", w: W, z: 50, cls: (i) => (i < 11 || i > 14 ? "cp" : "nw") })}
<g id="s08-hot">${cells({ id: "s08h", x: at(11), y: Y, text: "dark", w: W, z: 50, cls: () => "hot", over: true })}</g>
<path class="brk" id="s08-b1" pathLength="100" d="M${at(0) + 5} ${Y + W + 12}v10H${at(11) - 5}v-10"/>
<text class="it" id="s08-n1" x="${at(0) + 4}" y="${Y + W + 66}">copied, as before</text>
<text class="it k" id="s08-n2" x="${at(0) + 4}" y="${Y + W + 190}">no earlier “dark” to point back to,</text>
<text class="it k" id="s08-n3" x="${at(0) + 4}" y="${Y + W + 236}">so its letters are spelled out</text>
<path class="brk k" id="s08-b2" pathLength="100" d="M${at(0) + 512} ${Y + W + 180}C${at(0) + 640} ${Y + W + 180} ${at(0) + 740} ${Y + W + 160} ${at(11) - 14} ${Y + W + 104}"/>
${codes}
<text class="hd" id="s08-hd" x="${X}" y="628">WHAT A LINE COST IN THE ZIP, IN BITS</text>
${bars.map(([id, text, v, y]) => `<g id="s08-l-${id}"><text class="lab${id === "dark" ? " k" : ""}" x="${X}" y="${y + 9}">${text}</text><path class="track" d="M${BX} ${y - 22}v44"/></g><rect class="bar ${id}" id="s08-r-${id}" x="${BX}" y="${y - 16}" width="${(v * PX).toFixed(1)}" height="32"/><text class="n${id === "dark" ? " k" : ""}" id="s08-v-${id}" x="${(BX + v * PX + 18).toFixed(1)}" y="${y + 8}">${v.toFixed(1)}</text>`).join("")}
<text class="x4" id="s08-x" x="${BX + cost.dark * PX + 116}" y="798">4.4 times</text>
<path class="ring" id="s08-ring" pathLength="100" d="M${X - 14} 786H${BX + cost.usual * PX + 84}V832H${X - 14}Z"/>`)}</div>
<div class="veil" id="s08-veil"></div>`;
  },
  motion: motion(function ($, w) {
    const at = (x, n) => w(x, n) - S;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.drawPlate($(".plate-svg"), S - 0.3, 2.2, { mainSpread: 0.3, detSpread: 0.3 });
    k.fade([$("#s08-cells")], S + 0.1, 0.4);
    k.fade([$("#s08-hd"), ...["first", "dark", "usual"].map((b) => $("#s08-l-" + b))], S + 0.35, 0.4);
    // the line, as it is said
    const say = [...[0, 1, 2, 3, 4].map((i) => w("minute") + i * 0.07), w("later") + 0.2, ...[0, 1, 2, 3].map((i) => w("lamp") - 0.08 + i * 0.07), w("goes"), ...[0, 1, 2, 3].map((i) => w("dark") - 0.06 + i * 0.07), w("dark") + 0.4];
    say.forEach((t, i) => tl.fromTo($("#s08-t" + i + ".lt"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.24, ease: "power3.out" }, t - 0.05));
    // the lamp: it burns, stutters and is gone
    const off = at("dark") - 0.05, lit = $("#s08-lit"), glow = $("#s08-glow"), veil = $("#s08-veil");
    clock((t) => {
      const on = ramp(t, 0.1, 0.6) * (t < off ? 1 : t < off + 0.09 ? 0.2 : t < off + 0.17 ? 0.85 : t < off + 0.24 ? 0.3 : t < off + 0.3 ? 0.55 : 0);
      lit.style.opacity = on.toFixed(3);
      glow.style.opacity = on.toFixed(3);
      veil.style.opacity = (0.17 * ramp(t, off + 0.2, off + 0.7)).toFixed(3);
    });
    k.draw([$("#s08-b1")], w("That's") - 0.1, 0.45, 0);
    k.rise([$("#s08-n1")], w("That's"), { y: 8, dur: 0.4 });
    k.fade([$("#s08-hot")], w("new") - 0.08, 0.2);
    k.rise([$("#s08-n2")], w("so") - 0.1, { y: 10, dur: 0.45 });
    k.draw([$("#s08-b2")], w("zip") - 0.05, 0.5, 0);
    k.rise([$("#s08-n3")], w("has") - 0.05, { y: 10, dur: 0.45 });
    [0, 1, 2, 3].forEach((j) => tl.fromTo(Array.from(el.querySelectorAll('[id^="s08-d' + j + '-"]')), { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out", stagger: 0.05 }, w("spell") - 0.15 + j * 0.16));
    // the three costs
    const bar = (id, t, d) => {
      tl.fromTo($("#s08-r-" + id), { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: d, ease: "power3.out" }, t);
      k.fade([$("#s08-v-" + id)], t + d * 0.6, 0.25);
    };
    bar("first", w("first") - 0.1, 0.8);
    bar("dark", w("line") - 0.1, 0.8);
    bar("usual", w("much") - 0.05, 0.4);
    k.rise([$("#s08-x")], w("four") - 0.1, { y: 14, dur: 0.45 });
    k.draw([$("#s08-ring")], w("ordinary") - 0.1, 0.6, 0);
  }),
  sfx(ctx) {
    return [
      { name: "lock", at: ctx.word("dark") + 0.05, vol: 0.3 },
      { name: "keys", at: ctx.word("spell") - 0.1, vol: 0.16 },
      { name: "tick", at: ctx.word("first"), vol: 0.14 },
      { name: "seal", at: ctx.word("four"), vol: 0.22 },
    ];
  },
};
