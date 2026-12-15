// 20 · Twenty inside, twenty-seven outside. The article's test on two lists at once (Figure 8, one
// run): seven results, a crash, then the work again from the start. Both lists took all 27 writes.
// Kafka hides the seven that never counted, a file cannot, and the two totals stand at the right.

import { T, cellT, pt } from "../../assets/plates/src/tally-geo.mjs";
import { worldCss, ov, on } from "./_world.mjs";

const P = { s: 1, x: 160, y: 60, w: 1600, h: 1000 };
const f = (n) => n.toFixed(1), list = (q) => q.map(([x, y]) => `${f(x)},${f(y)}`).join(" ");
const num = (i) => (i < 7 ? i : i - 7);
const cell = (row, i, cls = "", id = "") => {
  const { quad, mid } = cellT(row, i);
  return `<g class="cell ${cls}"${id ? ` id="${id}"` : ""}><polygon class="q" points="${list(quad)}"/><text x="${f(mid[0])}" y="${f(mid[1] + 9)}" text-anchor="middle" font-size="25">${num(i)}</text></g>`;
};
const row = (r) => Array.from({ length: T.n }, (_, i) => cell(r, i, "", `s20-${r}${i}`)).join("");
// the crash: one jagged cut through both, after the seventh
const X = 7 * T.cell, cut = (r) => { const [x, y] = pt(r, X, -30), [x2, y2] = pt(r, X, T.D + 32), n = 8; return "M" + Array.from({ length: n + 1 }, (_, i) => { const t = i / n, j = i === 0 || i === n ? 0 : i % 2 ? 11 : -11; return `${f(x + (x2 - x) * t + j)} ${f(y + (y2 - y) * t)}`; }).join("L"); };
const at = (r, x, y) => on(pt(r, x, y), P);
const top = (r) => at(r, 0, T.D)[1], low = (r) => at(r, 0, 0)[1];

export default {
  id: "20",
  css: `${worldCss("#s20", P)}
#s20 .cell .q { stroke-width: 2; }
#s20 .cell text { font-weight: 500; }
#s20 .gh .q { fill: var(--bg); stroke: var(--ink2); stroke-dasharray: 6 7; stroke-width: 1.8; }
#s20 .gh text { fill: var(--muted); }
#s20 .two .q { fill: color-mix(in oklab, var(--link) 20%, var(--surface)); stroke: var(--link); stroke-width: 3; }
#s20 .two text { fill: var(--link); font-weight: 700; }
#s20 .cut { stroke: var(--bg); stroke-width: 12; stroke-dasharray: 100 110; }
#s20 .cut + .cut { stroke: var(--link); stroke-width: 4.6; }
#s20 .t1 { left: 124px; top: 212px; font-size: 64px; }
#s20 .nm { left: 124px; font-size: 38px; color: var(--ink); }
#s20 .sub { left: 126px; font-size: 18px; letter-spacing: 1.4px; }
#s20 .cr { left: ${at("kafka", X, T.D)[0] + 26}px; top: ${top("kafka") - 47}px; font-size: 20px; }
#s20 .big { position: absolute; left: 1644px; width: 166px; text-align: center; font: var(--display-w) 176px/1 var(--display); color: var(--link); white-space: nowrap; }
#s20 .big.f { color: var(--ink); }
`,
  html(ctx) {
    const g = (r, from, to, cls) => Array.from({ length: to - from }, (_, i) => cell(r, from + i, cls)).join("");
    return `${ctx.fig(15, "MEASURED FOR THE ARTICLE, NOV 2026 · 20 MESSAGES, ONE RUN")}
<div class="ttl t1" id="s20-t">It only works inside Kafka.</div>
<div class="it nm" id="s20-n1" style="top:${top("kafka") - 60}px">results in Kafka</div><div class="it nm" id="s20-n2" style="top:${top("file") - 60}px">results in a plain file</div>
<div class="pw" id="s20-pw">${ctx.plate("tally")}
${ov(`${row("kafka")}${row("file")}<g id="s20-gh">${g("kafka", 0, 7, "gh")}</g><g id="s20-tw">${g("file", 0, 7, "two")}</g>
${["kafka", "file"].map((r, i) => `<path pathLength="100" class="cut" id="s20-x${i}" d="${cut(r)}"/><path pathLength="100" class="cut" id="s20-y${i}" d="${cut(r)}"/>`).join("")}`)}</div>
<div class="lab k cr" id="s20-c">CRASH, AFTER SEVEN. THEN ALL TWENTY AGAIN.</div>
<div class="lab sub" id="s20-s1" style="top:${low("kafka") + 26}px">THE FIRST SEVEN ARE THERE, AND HIDDEN FROM A READER THAT ASKS FOR FINISHED WORK.</div>
<div class="lab sub" id="s20-s2" style="top:${low("file") + 34}px">SEVEN RESULTS ARE IN IT TWICE. OUTSIDE KAFKA, SAVE YOUR PLACE TOGETHER WITH THE RESULT.</div>
<div class="big" id="s20-b1" style="top:${top("kafka") - 42}px">20</div><div class="big f" id="s20-b2" style="top:${top("file") - 42}px">27</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.drawPlate($(".plate-svg"), S, T, { mainSpread: 0.05, detSpread: 0.08 });
    k.rise($("#s20-t"), w("only") - 0.1, { y: 16, dur: 0.5 });
    k.rise($("#s20-n1"), w("Kafka") - 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s20-n2"), w("test") - 0.35, { y: 10, dur: 0.4 });
    // the same writes on both: seven, a crash, then all twenty
    const on = (i, at) => ["kafka", "file"].forEach((r) => tl.fromTo($(`#s20-${r}${i}`), { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.14, ease: "power2.in" }, at));
    const a = w("twenty") - 0.35, c = w("crash") - 0.05;
    for (let i = 0; i < 7; i++) on(i, a + (i * (c - a - 0.25)) / 7);
    [0, 1].forEach((i) => k.draw([$("#s20-x" + i), $("#s20-y" + i)], c + i * 0.1, 0.24, 0, "power3.in"));
    k.rise($("#s20-c"), w("after") - 0.1, { y: 8, dur: 0.35 });
    const b = w("seven") + 0.25, d = w("showed") + 0.1 - b;
    for (let i = 7; i < 27; i++) on(i, b + ((i - 7) * d) / 20);
    // what Kafka shows
    const t = w("twenty", 1) - 0.1;
    const seven = (r) => Array.from({ length: 7 }, (_, i) => $(`#s20-${r}${i}`));
    const turn = (id, r, at) => {
      tl.fromTo($(id), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, at);
      tl.fromTo(seven(r), { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, at + 0.2);
    };
    turn("#s20-gh", "kafka", t);
    k.pop($("#s20-b1"), t, { from: 0.6, dur: 0.5 });
    k.rise($("#s20-s1"), w("results") - 0.05, { y: 8, dur: 0.4 });
    // what the file holds
    turn("#s20-tw", "file", w("file") - 0.05);
    k.pop($("#s20-b2"), w("twenty-seven") - 0.1, { from: 0.6, dur: 0.5 });
    k.rise($("#s20-s2"), w("twenty-seven") + 0.1, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("twenty") - 0.3, vol: 0.16 },
      { name: "lock", at: ctx.word("crash"), vol: 0.34 },
      { name: "keys", at: ctx.word("seven") + 0.3, vol: 0.16 },
      { name: "tick", at: ctx.word("twenty", 1), vol: 0.22 },
      { name: "tick", at: ctx.word("twenty-seven"), vol: 0.22 },
    ];
  },
};
