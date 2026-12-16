// 15 · An if in one word. The 403 dots of P versus NP land in the bay (FIG. 12). Beside it, six
// of those papers say the same four words, and the rows close into one: NP-hard. Then the word is
// opened again, with one task it is said of (lab step 4b), and counted: 9,616 abstracts, drawn as
// discs of 403 so that they can be held against the one on the left.
import { offset } from "../../assets/plates/src/map-geo.mjs";
import { MARKS, mapCss, mapHtml, view, withMap } from "./_map.mjs";
import { typeCss } from "./_type.mjs";

const X = 800;
// titles and wording as on arXiv, read 16 Dec 2026 (all six are in lab/ifs.tsv)
const PAPERS = [["1001.4420", "The Complexity of Flood Filling Games"], ["1205.3982", "Computing Socially-Efficient Cake Divisions"], ["1904.02991", "Automating Resolution is NP-Hard"], ["2012.05002", "Persuading Voters in District-based Elections"], ["2206.10660", "Welfare-Maximizing Pooled Testing"], ["2312.14721", "Gerrymandering Planar Graphs"]];
// lab/round_trip.py: the towns and the shortest trip through them
const TOWNS = [[14, 96], [46, 30], [70, 122], [98, 70], [118, 14], [140, 138], [158, 88], [186, 34], [206, 112], [232, 66], [262, 24], [268, 130]];
const TRIP = [0, 1, 3, 4, 7, 10, 9, 11, 8, 6, 5, 2];
const BIG = 1.9, tour = (z) => `M${TRIP.map((i) => TOWNS[i].map((n) => +(n * z).toFixed(1)).join(" ")).join("L")}Z`, towns = (z, r) => TOWNS.map(([a, b]) => `<circle class="town" cx="${+(a * z).toFixed(1)}" cy="${+(b * z).toFixed(1)}" r="${r}"/>`).join("");
const ONE = 403, ALL = 9616, N = Math.ceil(ALL / ONE), S = 0.282;
const disc = (n) => Array.from({ length: n }, (_, i) => offset(i, 0.4)).map(([x, y]) => `M${(x * S).toFixed(1)} ${(y * S).toFixed(1)}h0`).join("");
export default {
  id: "15",
  css: `${mapCss("#s15", { left: [112, 150], right: [768, 792], bottom: [757, 771] })}${typeCss("#s15")}
#s15 .four { left: 168px; top: 790px; font-size: 92px; }
#s15 .fw { left: 322px; top: 800px; font-size: 29px; line-height: 1.26; }
#s15 .row { position: absolute; left: ${X}px; width: 1010px; height: 50px; display: flex; align-items: baseline; white-space: nowrap; }
#s15 .row u { width: 150px; font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); text-decoration: none; }
#s15 .row i { flex: 1; font: italic var(--serif-w) 31px/1 var(--serif); color: var(--ink); }
#s15 .row b { font: normal var(--display-w) 43px/1 var(--display); color: var(--link); }
#s15 .src { left: ${X}px; top: 566px; }
#s15 .hard { left: ${X - 6}px; top: 198px; font-size: 200px; transform-origin: 0 60%; }
#s15 .un { left: ${X - 2}px; top: 420px; font-size: 78px; }
#s15 .un span { display: inline-block; }
#s15 .def { left: ${X}px; top: 508px; font-size: 29px; }
#s15 .def b { font-weight: 500; color: var(--ink); }
#s15 .ul { left: ${X}px; width: 664px; top: 398px; height: 4px; background: var(--link); }
#s15 .ex { left: 1518px; top: 352px; letter-spacing: 1px; text-align: left; }
#s15 .ex0 { left: 1430px; top: 690px; letter-spacing: 1.4px; }
#s15 .tour { stroke: var(--link); stroke-width: 3; }
#s15 .town { fill: var(--bg); stroke: var(--ink); stroke-width: 2.4; stroke-dasharray: none !important; }
#s15 .all { left: ${X - 3}px; top: 572px; font-size: 104px; }
#s15 .aw { left: ${X + 244}px; top: 594px; }
#s15 .ds path { stroke: var(--ink2); stroke-width: 2.1; stroke-dasharray: none !important; }
`,
  html(ctx) {
    const { x, y } = MARKS.pnp, views = { a: view(x, y, 440, 468, 1.38), b: view(x, y, 440, 468, 1.45) };
    return `${mapHtml(ctx, "15", { views, dots: ["langlands", "ym", "pnp"] })}
${ctx.fig(12, "AN IF THAT BECAME ONE WORD")}
<div class="dis four" id="s15-403">403</div>
<div class="it fw" id="s15-fw">results that hold<br><span class="ac">unless P = NP</span></div>
<div id="s15-rows">${PAPERS.map(([id, t], i) => `<div class="row" style="top:${216 + i * 57}px"><u>${id}</u><i>${t}</i><b>unless P = NP</b></div>`).join("")}</div>
<div class="lab sm src" id="s15-src">SIX OF THE 403, WITH THEIR ARXIV NUMBERS</div>
<div class="dis hard" id="s15-hard">NP-hard</div>
<div class="rule ul" id="s15-ul"></div>
<svg class="ov" viewBox="0 0 1920 1080"><g id="s15-large"><g transform="translate(840 592)"><path class="tour" id="s15-tour" pathLength="100" d="${tour(BIG)}"/>${towns(BIG, 9)}</g></g>
<g id="s15-small"><g transform="translate(1520 200)"><path class="tour" pathLength="100" d="${tour(1)}"/>${towns(1, 6)}</g></g>
<defs><path id="s15-d1" d="${disc(ONE)}"/><path id="s15-d2" d="${disc(ALL - (N - 1) * ONE)}"/></defs>
<g class="ds">${Array.from({ length: N }, (_, i) => `<g class="dk" transform="translate(${X + 40 + (i % 12) * 84.4} ${732 + Math.floor(i / 12) * 88})"><use href="#s15-d${i === N - 1 ? 2 : 1}"/></g>`).join("")}</g></svg>
<div class="lab ex0" id="s15-ex0">EXAMPLE TASK: 12 TOWNS,<br>THE SHORTEST ROUND TRIP</div>
<div class="lab sm ex" id="s15-ex">EXAMPLE TASK: 12 TOWNS,<br>THE SHORTEST ROUND TRIP</div>
<div class="dis un" id="s15-un"><span id="s15-u1">no fast method,</span> <span class="ac" id="s15-u2">unless P = NP</span></div>
<div class="it def" id="s15-def"><b>fast:</b> the time grows as a fixed power of the size of the task</div>
<div class="dis all" id="s15-all">0</div>
<div class="lab sm aw" id="s15-aw">ARXIV ABSTRACTS WITH NP-HARD OR NP-HARDNESS,<br>16 DEC 2026. ONE DISC = 403</div>`;
  },
  motion: withMap(function (tl, S, T, k, seg, el, M) {
    const { $, $$, v } = M, w = (x, n) => k.word(seg, x, n);
    const pop = (els, at, dur = 0.35) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    M.show(S, 0.35);
    M.view(v.a, v.b, S + 0.02, 3.2, "power2.out");
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // the same four words, again and again
    const rows = $$(".row"), z = w("often") + 0.1;
    tl.fromTo(rows, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.07 }, S + 0.1);
    M.land("pnp", w("needed") - 0.1, z - w("needed") + 0.1);
    k.counter(w("needed") - 0.1, "IFS COUNTED", 1405, z - w("needed") + 0.1);
    pop($("#s15-403"), w("needed") - 0.1, 0.2);
    k.countUp("#s15-403", w("needed") - 0.1, z - w("needed") + 0.1, 1, 403);
    pop($("#s15-fw"), w("needed") + 0.2);
    pop($("#s15-src"), S + 0.15);
    // they close into one
    const o = w("became");
    rows.forEach((r, i) => {
      tl.fromTo(r, { y: 0, scaleY: 1 }, { y: 300 - (216 + i * 57 + 25), scaleY: 0.12, duration: 0.5, ease: "power3.in", immediateRender: false }, o - 0.05);
      tl.fromTo(r, { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, o + 0.35);
    });
    tl.fromTo($("#s15-src"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, o);
    tl.fromTo($("#s15-hard"), { opacity: 0, scaleY: 0.05 }, { opacity: 1, scaleY: 1, duration: 0.45, ease: "back.out(1.5)" }, o + 0.38);
    // one task it is said of
    const c = w("Call");
    pop($$("#s15-large .town"), c - 0.1, 0.25);
    k.draw([$("#s15-tour")], c + 0.1, w("NP-hard,") - c + 0.1, 0, "none");
    pop($("#s15-ex0"), w("task") - 0.1);
    k.strike($("#s15-ul"), w("NP-hard,"), 0.45);
    // what the word says
    k.rise($("#s15-u1"), w("no") - 0.05, { y: 16, dur: 0.4 });
    pop($("#s15-def"), w("method,") + 0.05);
    k.rise($("#s15-u2"), w("unless") - 0.05, { y: 16, dur: 0.4 });
    M.beat("pnp", w("P"), 1.9);
    // and how often
    tl.fromTo([$("#s15-large"), $("#s15-ex0")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("Nearly") - 0.4);
    pop([$("#s15-small"), $("#s15-ex")], w("Nearly") - 0.3, 0.3);
    const n = w("Nearly") - 0.05, e = w("papers") + 0.35, d = $$(".dk");
    pop($("#s15-all"), n, 0.15);
    k.countUp("#s15-all", n, e - n, 403, 9616);
    tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none", stagger: (i) => (e - n - 0.16) * (1 - Math.cbrt(1 - i / (d.length - 1))) }, n);
    pop($("#s15-aw"), n - 0.05);
    tl.fromTo($("#s15-hard"), { scale: 1 }, { scale: 1.06, duration: 0.2, ease: "power2.out", immediateRender: false }, w("word.", 1) - 0.05);
    tl.fromTo($("#s15-hard"), { scale: 1.06 }, { scale: 1, duration: 0.4, ease: "power2.inOut", immediateRender: false }, w("word.", 1) + 0.15);
  }),
  sfx(ctx) {
    const a = ctx.word("needed"), o = ctx.word("became"), n = ctx.word("Nearly");
    return [...Array.from({ length: 10 }, (_, i) => ({ name: "tick", at: a + i * 0.14, vol: 0.045 })), { name: "whoosh", at: o, vol: 0.12 }, { name: "seal", at: o + 0.5, vol: 0.2 }, { name: "pencil", at: ctx.word("Call"), vol: 0.14 }, ...Array.from({ length: 12 }, (_, i) => ({ name: "tick", at: n + i * 0.14, vol: 0.05 }))];
  },
};
