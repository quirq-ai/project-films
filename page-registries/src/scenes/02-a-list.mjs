// 02 · The map gets a list, not a picture. The plan of the real shore draws itself, with the two
// gates as bare dots. Then the list: every record on this sheet is one dot, and three of them come
// out as slips (real ones, 16 Dec 2026): a place, a label, and nothing about how to draw it.

import { gateCss } from "./_gate.mjs";
import { shoreCss } from "./_shore.mjs";
import { FAMOUS_AT, kitCss, ROAD_AT, S2, tag } from "./_kit.mjs";

const SLIPS = [
  { id: "13433825908", at: [683.3, 132.9], lat: "34.29750", lon: "132.31924", word: "tree", label: "natural=tree" },
  { id: "13403687047", at: [558.1, 506.7], lat: "34.29578", lon: "132.31854", word: "bench", label: "amenity=bench" },
  { id: "7816520388", at: [549.7, 578.8], lat: "34.29544", lon: "132.31850", word: "lamp", label: "man_made=lamp" },
];
const X = 1240, W = 570, H = 204, Y = (i) => 204 + i * 232;

export default {
  id: "02",
  css: `${shoreCss("#s02")}${gateCss("#s02")}${kitCss("#s02")}
#s02 .slip { position: absolute; left: ${X}px; width: ${W}px; height: ${H}px; background: var(--surface); border: 2px solid var(--ink); box-shadow: 0 22px 40px -28px rgba(28,27,24,.5); }
#s02 .slip div { position: absolute; white-space: nowrap; }
#s02 .no { left: 26px; top: 22px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); }
#s02 .k { left: 26px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 2.5px; color: var(--muted); }
#s02 .v { left: 122px; font: 500 22px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s02 .raw { font: 400 17px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s02 .hole { position: absolute; left: 404px; top: 25px; width: 142px; height: 150px; overflow: visible; fill: none; stroke: var(--muted); stroke-width: 2; }
#s02 .how { left: 404px; width: 142px; top: 62px; text-align: center; font: 500 16px/1.5 "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--link); white-space: normal !important; }
#s02 .pic { position: absolute; left: ${X}px; width: ${W}px; height: 320px; border: 2px solid var(--ink); background: var(--surface); }
#s02 .pic .g { position: absolute; left: 50%; top: 22px; transform: translateX(-50%); height: 236px; }
#s02 .pic .g svg { width: auto; height: 100%; }
#s02 .pic b { position: absolute; left: 0; right: 0; bottom: 22px; text-align: center; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 2.5px; color: var(--ink); }
#s02 .pic i { position: absolute; left: 0; right: 0; top: 108px; text-align: center; font: italic var(--serif-w) 44px/1.1 var(--serif); color: var(--link); }
#s02 .lead { stroke: var(--link); stroke-width: 2.2; }
#s02 .dot { fill: var(--link); } #s02 .gd { fill: var(--ink); } #s02 .gr { stroke: var(--link); stroke-width: 3; }
`,
  html(ctx) {
    const slip = (r, i) => {
      const y = Y(i);
      return `<div class="slip" id="s02-c${i}" style="top:${y}px"><div class="no">RECORD ${r.id}</div>
<div class="k" style="top:68px">PLACE</div><div class="v" id="s02-v${i}" style="top:65px" data-text="${r.lat}, ${r.lon}">${r.lat}, ${r.lon}</div>
<div class="k" style="top:132px">LABEL</div><svg class="hole" viewBox="0 0 142 150"><path d="${Array.from({ length: 11 }, (_, j) => `M${j * 13.4},0h8M${j * 13.4},150h8`).join("")}${Array.from({ length: 11 }, (_, j) => `M0,${j * 14.2}v8M142,${j * 14.2}v8`).join("")}"/></svg>
<div class="how" id="s02-h${i}">HOW TO<br>DRAW IT?</div></div>`;
    };
    const tags = SLIPS.map((r, i) => tag({ id: `s02-t${i}`, x: X + 120, y: Y(i) + 114, text: r.word, side: "l", size: 25, h: 48 }));
    return `${ctx.fig(1, "THE SHORE OF THE TWO GATES, FROM ABOVE")}
<div class="plan" id="s02-plan">${ctx.plate("shore")}</div>
<div class="sp" id="s02-n" style="left:150px;top:240px">792 RECORDS ON THIS SHEET</div>
<div class="sp" id="s02-w" style="left:150px;top:272px;color:var(--muted);line-height:26px">THE MAP'S OWN WORD<br>FOR A LABEL IS TAG</div>
<div class="pic" id="s02-p0" style="top:204px"><div class="g">${ctx.plate("gate-road")}</div><i>never seen</i><b>THE GATE ON THE ROAD</b></div>
<div class="pic" id="s02-p1" style="top:552px"><div class="g">${ctx.plate("gate-famous")}</div><i>never seen</i><b>THE FAMOUS GATE</b></div>
${SLIPS.map(slip).join("")}
<svg class="over" viewBox="0 0 1920 1080">
${[ROAD_AT, FAMOUS_AT].map(([x, y], i) => `<circle class="gd" id="s02-g${i}" cx="${x}" cy="${y}" r="7.5"/><circle class="gr dr" pathLength="100" id="s02-r${i}" cx="${x}" cy="${y}" r="20"/>`).join("")}
${SLIPS.map((r, i) => { const [x, y] = S2(r.at); return `<path class="lead dr" pathLength="100" id="s02-l${i}" d="M${X},${Y(i) + 77}L${x},${y}"/><circle class="dot" id="s02-d${i}" cx="${x}" cy="${y}" r="8"/>`; }).join("")}
${tags.map((t, i) => `${t.svg}<text class="rw" id="s02-raw${i}" x="${X + 120}" y="${Y(i) + 188}" font-size="17" style="fill:var(--muted);font-family:'JetBrains Mono',monospace">${SLIPS[i].label}</text>`).join("")}
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    for (const g of $$(".K-bld, .K-tree, .K-great")) g.classList.add("off");
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    k.drawPlate($("#s02-plan"), S, 2.6, { acc: false, lbl: 0.5, mainSpread: 0.2, detSpread: 0.5 });
    // never seen: two dots on a plan
    k.pop([$("#s02-g0"), $("#s02-g1")], S + 0.35, { stagger: 0.15 });
    k.draw($$(".K-names path"), S + 0.5, 0.4, 0.2);
    tl.fromTo($$(".K-names text"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, S + 0.5);
    // the badge is the film's answer: it comes in here, on "seen", and stays
    tl.fromTo("#hud-meter", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, w("seen") - 0.05);
    k.pulseMeter(w("seen") - 0.2, 2.2);
    // what we saw in 01, and what the map has of it: nothing
    k.fade([$("#s02-p0"), $("#s02-p1")], S, 0.3);
    tl.fromTo($$(".pic .g"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", stagger: 0.05 }, w("never") - 0.2);
    tl.fromTo($$(".pic i"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.05 }, w("never"));
    tl.fromTo([$("#s02-p0"), $("#s02-p1")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("list") - 0.25);
    k.draw([$("#s02-r0"), $("#s02-r1")], w("either") - 0.2, 0.5, 0.2);
    // it has a list
    tl.fromTo($$(".K-dots path"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.06 }, w("list") - 0.15);
    k.fade($("#s02-n"), w("list") + 0.1, 0.35);
    SL(0); SL(1); SL(2);
    function SL(i) { k.rise($("#s02-c" + i), w("list") - 0.1 + i * 0.16, { y: 26, dur: 0.55 }); }
    tl.fromTo($$(".hole path"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("records") + 0.2);
    // a place
    tl.fromTo($$(".K-dots"), { opacity: 1 }, { opacity: 0.3, duration: 0.5, ease: "none" }, w("gives") - 0.1);
    tl.fromTo($$(".k"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.02 }, w("records") + 0.3);
    [0, 1, 2].forEach((i) => {
      k.typeOn($("#s02-v" + i), w("place") - 0.35 + i * 0.1, 0.6);
      k.draw([$("#s02-l" + i)], w("place") - 0.1 + i * 0.12, 0.55, 0);
      tl.fromTo($("#s02-d" + i), { opacity: 0, scale: 0, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, w("place") + 0.35 + i * 0.12);
    });
    k.fade($("#s02-w"), w("label") + 0.1, 0.35);
    // and a label
    ["tree", "bench", "lamp"].forEach((x, i) => {
      k.rise($("#s02-t" + i), w(x) - 0.12, { y: 12, dur: 0.4 });
      k.fade($("#s02-raw" + i), w(x) + 0.1, 0.3);
    });
    // nothing about the drawing
    tl.fromTo([$("#s02-h0"), $("#s02-h1"), $("#s02-h2")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.1 }, w("how") - 0.3);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.16 }, { name: "page", at: ctx.word("list") - 0.05, vol: 0.2 }, { name: "keys", at: ctx.word("place") - 0.3, vol: 0.14 }, ...["tree", "bench", "lamp"].map((x) => ({ name: "tick", at: ctx.word(x), vol: 0.22 }))];
  },
};
