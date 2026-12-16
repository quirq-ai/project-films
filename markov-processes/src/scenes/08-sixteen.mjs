// 08  Sixteen clicks, and the start is forgotten.  The same table in one place, multiplied by
// itself: 1, 2, 4, 8, 16 clicks ahead. The strip in each column runs from its shortest bar to its
// longest; it closes to a line as the rows grow alike. Beside it the widest gap falls. Below, one
// walk by the table's odds, whose first page fades once the start no longer counts.
import { CATS, DATA, cellX, head, kitCss, r1, rowY, table, tableRules } from "./_kit.mjs";
import { rand } from "../../assets/plates/src/lib.mjs";

const T = { x: 130, y: 300, rh: 93, cw: 190, hw: 112, px: 2.55, bh: 52, hs: 76, rs: 82, full: 60 };
const STEPS = [1, 2, 4, 8, 16], V = STEPS.map((n) => DATA.ahead[String(n)].table), GAP = STEPS.map((n) => DATA.ahead[String(n)].gap);
const X = 1286, CW = 70, CG = 38, BASE = 642, HPX = 2.62;
const MEN = ["49", "28", "8", "0.7", "0"];

// One walk of sixteen clicks from the tiger page, drawn by the table's odds (seeded, so it is the
// same walk in every render).
const walk = [0];
for (let i = 0; i < 16; i++) {
  let u = rand(i, 41) * 100;
  const row = V[0][walk[i]];
  walk.push(row.findIndex((p) => (u -= p) < 0));
}
const CX = (i) => r1(T.x + 27 + i * ((T.hw + 5 * T.cw - 60) / 16)), CY = 812;

export default {
  id: "08",
  css: `${kitCss("#s08")}
#s08 .st { fill: color-mix(in oklab, var(--ink) 7%, transparent); }
#s08 .se { stroke: var(--con); stroke-width: 1.6; }
#s08 .wide .st { fill: color-mix(in oklab, var(--link) 12%, transparent); }
#s08 .wide .se { stroke: var(--link); stroke-width: 2.6; }
#s08-hit { position: absolute; left: ${T.x - 8}px; top: ${T.y + 4}px; width: ${T.hw + 5 * T.cw + 4}px; height: ${T.rh - 8}px; border: 3.2px solid var(--link); border-radius: 11px; }
#s08-l1 { left: ${X}px; top: 216px; }
#s08-n { left: ${X - 6}px; top: 238px; font-size: 184px; color: var(--link); letter-spacing: -0.01em; }
#s08-l2 { left: ${X}px; top: 434px; }
#s08 .vb { fill: color-mix(in oklab, var(--link) 26%, var(--bg)); stroke: var(--link); stroke-width: 2.4; }
#s08 .ax { stroke: var(--ink); stroke-width: 2.4; }
#s08 .vl { position: absolute; width: ${CW + 30}px; text-align: center; font: 500 27px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s08 .vx { position: absolute; width: ${CW + 30}px; text-align: center; top: ${BASE + 12}px; font: 500 21px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s08-mc { left: ${X - 3}px; top: 694px; font-size: 84px; color: var(--link); }
#s08-mk { left: ${X}px; top: 775px; }
#s08-wl { left: ${T.x}px; top: 851px; font-size: 17px; }
#s08-src { left: ${X}px; top: 810px; width: 524px; }
#s08 .lk { stroke: var(--ink2); stroke-width: 2.2; }
`,
  html: (ctx) => `${ctx.fig(4, "THE TABLE TIMES ITSELF, AGAIN AND AGAIN")}
<svg class="ov">${tableRules(T)}${CATS.map((k, c) => `<g class="${k === "leopard" ? "wide" : ""}" id="s08-g${c}"><rect class="st" id="s08-st${c}" x="${cellX(T, c)}" y="${T.y + 8}" width="10" height="${5 * T.rh - 16}"/><path class="se" id="s08-e${c}" d="M0,0"/></g>`).join("")}
<path class="ax dr" id="s08-ax" pathLength="100" d="M${X - 8},${BASE}H${X + 5 * CW + 4 * CG + 8}"/>${GAP.map((g, i) => `<rect class="vb" id="s08-vb${i}"${g < 0.1 ? ' visibility="hidden"' : ""} x="${X + i * (CW + CG)}" y="${r1(BASE - Math.max(2, g * HPX))}" width="${CW}" height="${r1(Math.max(2, g * HPX))}"/>`).join("")}
<g id="s08-lks">${walk.slice(1).map((_, i) => `<path class="lk" d="M${r1(CX(i) + 22)},${CY}H${r1(CX(i + 1) - 22)}"/>`).join("")}</g></svg>
${table("s08", T, { values: V[0], fs: 26 })}<div id="s08-hit"></div>
${walk.map((c, i) => head({ id: `s08-w${i}`, k: CATS[c], x: CX(i), y: CY, size: 50 })).join("")}
<div class="lab" id="s08-l1" data-layout-allow-overlap>CLICKS AHEAD</div><div class="dis" id="s08-n" data-layout-allow-overlap>1</div>
<div class="lab" id="s08-l2">WIDEST GAP BETWEEN TWO ROWS</div>
${GAP.map((g, i) => `<div class="vl" id="s08-vl${i}" style="left:${X + i * (CW + CG) - 15}px;top:${r1(BASE - Math.max(2, g * HPX) - 36)}px">${MEN[i]}</div><div class="vx" id="s08-vx${i}" style="left:${X + i * (CW + CG) - 15}px">${STEPS[i]}</div>`).join("")}
<div class="lab" id="s08-wl">ONE WALK OF SIXTEEN CLICKS, BY THE TABLE'S ODDS</div>
<div class="dis" id="s08-mc" data-layout-allow-overlap>a Markov chain</div><div class="lab" id="s08-mk" data-layout-allow-overlap>A. A. MARKOV, 1906</div>
<div class="src" id="s08-src">Every page here leads to every other, so the rows meet. The walk is imaginary.</div><div id="s08-data" hidden data-v="${JSON.stringify(V)}"></div>`,
  motion(tl, S, T, k, seg, el) {
    const w = (x, n) => k.word(seg, x, n), $ = (q) => el.querySelector(q), $$ = (q) => [...el.querySelectorAll(q)];
    const V = JSON.parse($("#s08-data").dataset.v), B = { x: 130, y: 300, rh: 93, cw: 190, hw: 112, px: 2.55, full: 60 };
    const clamp = (v) => Math.max(0, Math.min(1, v)), ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
    // the first picture: the table the last chapter built
    k.fade($$("#s08-ch-0, #s08-ch-1, #s08-ch-2, #s08-ch-3, #s08-ch-4"), S, 0.3);
    k.fade($$("#s08-l1, #s08-n"), S + 0.1, 0.4);
    k.fade($("#s08-l2"), S + 0.25, 0.4);
    k.draw([$("#s08-ax")], S + 0.1, 0.6, 0);
    k.fade($$(".vx"), S + 0.3, 0.4);
    k.fade($$("#s08-g0, #s08-g1, #s08-g2, #s08-g3, #s08-g4"), S + 0.4, 0.5);
    // every pair: the one from the last frame first, then all of them
    const pair = w("pair") - 0.15, two = w("multiplied");
    const at = [two, w("four"), w("eight"), w("sixteen")];
    const from = [null, w("again", 0) - 0.05, w("again", 1) - 0.05, w("again", 2) - 0.05];
    const order = (r, c) => (r === 0 && c === 4 ? 0 : 0.45 + ((r * 5 + c) / 24) * 0.75);
    const cells = [];
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) cells.push({ r, c, bar: $(`#s08-b-${r}-${c}`), num: $(`#s08-n-${r}-${c}`) });
    const strip = [0, 1, 2, 3, 4].map((c) => ({ box: $("#s08-st" + c), end: $("#s08-e" + c) }));
    const value = (r, c, t) => {
      let v = V[0][r][c];
      const a = pair + order(r, c);
      v += (V[1][r][c] - v) * ease(clamp((t - a) / 0.6));
      for (let i = 1; i < 4; i++) v += (V[i + 1][r][c] - v) * ease(clamp((t - from[i]) / (at[i] - from[i] + 0.12)));
      return v;
    };
    const render = (t) => {
      const lo = [99, 99, 99, 99, 99], hi = [0, 0, 0, 0, 0], inn = clamp((t - S) / 0.7), g = 1 - Math.pow(1 - inn, 3);
      for (const { r, c, bar, num } of cells) {
        const v = value(r, c, t) * g;
        lo[c] = Math.min(lo[c], v); hi[c] = Math.max(hi[c], v);
        bar.style.transform = `translateX(${(-(B.full - v) * B.px).toFixed(2)}px)`;
        num.style.transform = `translateX(${(v * B.px).toFixed(2)}px)`;
        num.textContent = String(Math.round(v));
        num.classList.toggle("nil", v < 0.5);
      }
      strip.forEach((s, c) => {
        const x0 = B.x + B.hw + c * B.cw + lo[c] * B.px, x1 = B.x + B.hw + c * B.cw + hi[c] * B.px;
        s.box.setAttribute("x", x0.toFixed(2)); s.box.setAttribute("width", Math.max(0.01, x1 - x0).toFixed(2));
        s.end.setAttribute("d", `M${x0.toFixed(2)},${B.y + 8}V${B.y + 5 * B.rh - 8}M${x1.toFixed(2)},${B.y + 8}V${B.y + 5 * B.rh - 8}`);
      });
    };
    tl.fromTo({ v: 0 }, { v: 0 }, { v: 1, duration: T, ease: "none", onUpdate: () => render(tl.time()) }, S);
    render(S);
    // how far ahead, and how far apart
    const num = $("#s08-n");
    [["1", S], ["2", two], ["4", at[1]], ["8", at[2]], ["16", at[3]]].forEach(([txt, t], i) => {
      tl.set(num, { textContent: txt }, t);
      if (i) tl.fromTo(num, { scale: 1.12, transformOrigin: "0% 60%" }, { scale: 1, duration: 0.35, ease: "power3.out", immediateRender: false }, t);
      const b = $("#s08-vb" + i), q = i ? t - 0.05 : S + 0.35;
      tl.fromTo(b, { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.45, ease: "power3.out" }, q);
      k.fade($("#s08-vl" + i), q + 0.15, 0.3);
    });
    // you can't tell the rows apart: one frame steps down the five, and nothing in it changes
    const hit = $("#s08-hit"), a = w("can't") - 0.1;
    k.fade(hit, a, 0.15);
    [1, 2, 3, 4].forEach((i) => tl.fromTo(hit, { y: (i - 1) * 93 }, { y: i * 93, duration: 0.16, ease: "power2.inOut", immediateRender: false }, a + 0.14 + i * 0.27));
    tl.fromTo(hit, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, a + 1.75);
    // this walk
    const b = w("This") - 0.15, heads = Array.from({ length: 17 }, (_, i) => $("#s08-w" + i));
    tl.fromTo(heads, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(1.7)", stagger: 0.07 }, b);
    tl.fromTo($$(".lk"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", stagger: 0.07 }, b + 0.12);
    k.fade($("#s08-wl"), b + 0.4, 0.4);
    k.rise($("#s08-mc"), w("Markov") - 0.1, { y: 16, dur: 0.5 });
    k.fade($("#s08-mk"), w("chain") + 0.1, 0.4);
    k.fade($("#s08-src"), w("apart") + 0.1, 0.5);
    // has forgotten where it began
    const f = w("forgotten") - 0.05;
    [0, 1, 2, 3, 4].forEach((r) => tl.fromTo($("#s08-rh-" + r), { opacity: 1 }, { opacity: 0.13, duration: 0.5, ease: "none", immediateRender: false }, f + r * 0.08));
    heads.slice(0, 6).forEach((h, i) => tl.fromTo(h, { opacity: 1 }, { opacity: 0.1 + i * 0.15, duration: 0.6, ease: "none", immediateRender: false }, f + 0.1));
    k.fade($$("#s08-rh-0, #s08-rh-1, #s08-rh-2, #s08-rh-3, #s08-rh-4"), S, 0.3);
  },
  sfx: (ctx) => [
    { name: "pencil", at: ctx.word("pair"), vol: 0.16 },
    { name: "tick", at: ctx.word("multiplied"), vol: 0.22 },
    { name: "tick", at: ctx.word("four"), vol: 0.22 },
    { name: "tick", at: ctx.word("eight"), vol: 0.22 },
    { name: "tick", at: ctx.word("sixteen"), vol: 0.24 },
    { name: "seal", at: ctx.word("Markov"), vol: 0.22 },
  ],
};
