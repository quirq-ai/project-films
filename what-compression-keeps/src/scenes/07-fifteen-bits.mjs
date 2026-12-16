// 07 · Fifteen bits. Fig. 4. Four real codes out of this zip: what comes up often has a short one,
// what comes up once has a long one. Under them the same line again, and all its 120 bits in a
// row. They go out from the right until the fifteen are left that the line takes in the zip.

import { DRAWN, paperCss, cellsCss, cells, ov, motion } from "./_paper.mjs";

const C = DRAWN.codes, num = (n) => n.toLocaleString("en-US");
const X = -88, BX = 566, BW = 41, BH = 50, W = 58, LY = 490, RY = 724, N = 120, RW = 15;
// two letters, then two notes, so that like is held against like
const rows = [
  { id: "a", y: 126, what: `the letter 1`, c: C["common letter"], cls: "com" },
  { id: "c", y: 184, what: `the letter k`, c: C["rare letter"], cls: "rar" },
  { id: "b", y: 278, what: `go back 450, copy 14`, c: C["common note"], cls: "com" },
  { id: "d", y: 336, what: `go back ${num(C["rare note"].what)}, copy ${C["rare note"].letters}`, c: C["rare note"], cls: "rar" },
];
// what the line takes: its share of each note by letters, and the new letter whole
const parts = DRAWN.lines["02:12 lamp lit"].map((p) => { const a = Math.max(0, p.from), b = Math.min(15, p.from + p.letters); return { a, b, bits: (p.bits * (b - a)) / p.letters }; });

export default {
  id: "07",
  css: `${paperCss("#s07")}${cellsCss("#s07")}
#s07 .ov text.what { font-family: var(--serif); font-style: italic; font-size: 42px; font-weight: var(--serif-w); }
#s07 .ov text.use { font-size: 21px; font-weight: 500; letter-spacing: 1px; fill: var(--muted); }
#s07 .ov text.grp { font-size: 20px; font-weight: 600; letter-spacing: 5px; fill: var(--muted); }
#s07 .bit rect { fill: var(--surface); stroke: var(--ink2); stroke-width: 1.4; }
#s07 .bit text { font-size: 28px; font-weight: 600; }
#s07 .com .bit rect { fill: color-mix(in oklab, var(--link) 16%, var(--surface)); stroke: var(--link); stroke-width: 2; }
#s07 .com .bit text { fill: var(--link); }
#s07 .slot { stroke: var(--line); stroke-width: 2; }
#s07 .cut { stroke: var(--line); stroke-width: 2; }
#s07 .brk { stroke: var(--link); stroke-width: 2.6; stroke-dasharray: 100 110; }
#s07 .ov text.sh { font-size: 23px; font-weight: 600; fill: var(--link); }
#s07 .ov text.sm { font-size: 20px; letter-spacing: 1px; fill: var(--muted); }
#s07 .one { fill: var(--ink); stroke: none; } #s07 .kept { fill: var(--link); stroke: none; }
#s07 .void { stroke: var(--ink2); stroke-width: 1; opacity: .5; }
#s07 .big { position: absolute; left: 1038px; top: 538px; display: flex; align-items: baseline; white-space: nowrap; font: var(--display-w) 190px/0.8 var(--display); color: var(--link); }
#s07 .big i { font: italic var(--serif-w) 60px/1 var(--serif); color: var(--ink2); margin-left: 22px; }
#s07 .old { position: absolute; left: 1500px; top: 596px; font: var(--display-w) 118px/0.8 var(--display); color: var(--muted); }
#s07 .old u { position: absolute; left: -8px; right: -10px; top: 44%; height: 5px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    const table = rows.map((r) => `<g class="${r.cls}"><g id="s07-l${r.id}"><text class="what" x="${X}" y="${r.y + 37}">${r.what}</text><text class="use" x="${BX - 34}" y="${r.y + 33}" text-anchor="end">${r.c.used === 1 ? "ONCE" : num(r.c.used) + " TIMES"}</text></g>${[...r.c.code].map((b, i) => `<g class="bit ${r.id}"><rect x="${BX + i * BW}" y="${r.y}" width="${BW}" height="${BH}"/><text x="${BX + i * BW + BW / 2}" y="${r.y + 34.5}" text-anchor="middle">${b}</text></g>`).join("")}</g>`).join("");
    const strokes = Array.from({ length: N }, (_, i) => `<rect class="void" x="${(X + i * RW).toFixed(1)}" y="${RY}" width="${RW - 3.6}" height="54"/>`).join("") + Array.from({ length: N }, (_, i) => `<rect class="one" id="s07-o${i}" x="${(X + i * RW).toFixed(1)}" y="${RY}" width="${RW - 3.6}" height="54"/>`).join("") + Array.from({ length: 15 }, (_, i) => `<rect class="kept" id="s07-e${i}" x="${(X + i * RW).toFixed(1)}" y="${RY}" width="${RW - 3.6}" height="54"/>`).join("");
    const brk = parts.map((p, i) => { const a = X + p.a * W + 5, b = X + p.b * W - 5; return `<path class="brk" id="s07-b${i}" pathLength="100" d="M${a} ${LY + W + 12}v10H${b}v-10"/><text class="sh" id="s07-s${i}" x="${(a + b) / 2}" y="${LY + W + 52}" text-anchor="middle">${p.bits.toFixed(1)}</text>`; }).join("");
    return `${ctx.fig(4, "FOUR CODES FROM THIS ZIP, AND ONE LINE")}
<div class="pw">${ov(`${table}
<path class="cut" id="s07-cut" d="M${X} ${LY - 50}H1712"/>
${cells({ id: "s07", x: X, y: LY, text: "02:12 lamp lit\n", w: W, z: 37 })}
${brk}
<text class="sm" id="s07-sm" x="${X}" y="${LY + W + 112}">A NOTE THAT SERVES TWO LINES IS SHARED BY LETTERS</text>
${strokes}`)}</div>
<div class="big" id="s07-big">15<i>bits</i></div>
<div class="old" id="s07-old">120<u id="s07-st"></u></div>`;
  },
  motion: motion(function ($, w) {
    const at = (x, n) => w(x, n) - S;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.rise(["a", "c", "b", "d"].map((r) => $("#s07-l" + r)), S + 0.05, { y: 12, dur: 0.45, stagger: 0.08 });
    k.rise([$("#s07-cells")], S + 0.15, { y: 18, dur: 0.5 });
    k.fade([$("#s07-cut")], S + 0.2, 0.5);
    k.fade([$("#s07-old")], S + 0.4, 0.4);
    const type = (r, t, each) => tl.fromTo(Array.from(el.querySelectorAll(".bit." + r)), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out", stagger: each }, t);
    type("a", w("short") - 0.1, 0.06);
    type("b", w("common") - 0.15, 0.04);
    type("c", w("long") - 0.1, 0.05);
    type("d", w("rare") - 0.4, 0.045);
    const ones = Array.from(el.querySelectorAll(".one")), kept = Array.from(el.querySelectorAll(".kept"));
    const a = at("takes") - 0.1, b = at("bits") + 0.1;
    clock((t) => {
      const show = ramp(t, 0.15, 0.6), gone = 120 - 105 * out(t, a, b);
      ones.forEach((e, i) => (e.style.opacity = (i < gone ? show * 0.82 : 0).toFixed(3)));
      kept.forEach((e) => (e.style.opacity = ramp(t, b - 0.25, b).toFixed(3)));
    });
    [0, 1, 2].forEach((i) => {
      k.draw([$("#s07-b" + i)], w("line") - 0.1 + i * 0.1, 0.35, 0);
      k.rise([$("#s07-s" + i)], w("line") + 0.1 + i * 0.1, { y: 8, dur: 0.35 });
    });
    k.fade([$("#s07-sm")], w("So") - 0.1, 0.35);
    k.rise($("#s07-big"), w("fifteen") - 0.12, { y: 24, dur: 0.5 });
    k.strike($("#s07-st"), w("not") - 0.05, 0.5, 0);
  }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("short"), vol: 0.12 },
      { name: "keys", at: ctx.word("rare") - 0.3, vol: 0.14 },
      { name: "whoosh", at: ctx.word("takes"), vol: 0.12 },
      { name: "seal", at: ctx.word("fifteen"), vol: 0.22 },
    ];
  },
};
