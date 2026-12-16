// 07 · Thirty-two thousand sales, gone. The run on this Mac, drawn to scale: 50,000 sales from left to
// right. What Redis answered the shop for each one is the paper strip on top; what each listener got
// is below it. The hatched part is what was answered 3 and never reached the report. The report's
// hand takes the bill.

import { base, pathOf } from "./_mount.mjs";
import { billBox, billCss, billHtml } from "./_bill.mjs";
import { hatch, rect } from "../../assets/plates/src/ink.mjs";
import { kettleArt } from "../../assets/plates/src/kettle-art.mjs";

const X0 = 330, X1 = 1370, x = (sale) => +(X0 + ((X1 - X0) * sale) / 50000).toFixed(1);
const GOT = 2702, CUT = 34988, KETTLE = 5000;
const ROW = [["RECEIPT", 420], ["BOX", 480], ["REPORT", 540]], H = 42;
const CELL = 26, N = (X1 - X0) / CELL;

export default {
  id: "07",
  css: `${base("#s07")}${billCss("#s07")}
#s07 .run { left: 120px; top: 206px; }
#s07 .row { position: absolute; left: 120px; font: 600 20px/42px "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); white-space: nowrap; }
#s07 .full { fill: color-mix(in oklab, var(--ink) 78%, var(--bg)); stroke: none; }
#s07 .d { position: absolute; top: 318px; width: ${CELL}px; height: 46px; text-align: center; font: 600 22px/46px "JetBrains Mono", monospace; color: var(--ink); }
#s07 .d.two { color: var(--muted); }
#s07 .d i { position: absolute; left: 0; right: 0; top: 0; text-align: center; font-style: normal; color: var(--link); }
#s07 .tick { position: absolute; top: 592px; width: 120px; text-align: center; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); white-space: nowrap; }
#s07 .say { left: 486px; top: 256px; font-size: 20px; color: var(--ink); }
#s07 .big { left: ${x(GOT) - 6}px; top: 676px; font-size: 132px; color: var(--link); width: 380px; }
#s07 .never { left: 776px; top: 694px; font-size: 32px; width: 560px; }
#s07 .err { left: 778px; top: 796px; }
`,
  html(ctx) {
    const gap = rect(x(GOT), ROW[2][1], x(CUT) - x(GOT), H);
    const digits = Array.from({ length: N }, (_, i) => {
      const three = X0 + i * CELL + CELL / 2 < x(CUT);
      return `<div class="d ${three ? "three" : "two"}" style="left:${X0 + i * CELL}px">${three ? "3<i>3</i>" : "2"}</div>`;
    }).join("");
    const tick = (sale, text, id = "") => `<div class="tick" ${id && `id="${id}"`} style="left:${x(sale) - 60}px">${text}</div>`;
    return `<div class="cam" id="s07-cam"><div class="lab run" id="s07-run">LOCAL RUN, REDIS 7.4, 50,000 SALES</div>
<svg class="over" viewBox="0 0 1920 1080">
<path class="sf" id="s07-tape" d="M${X0 - 8} 318H${X1 + 8}L${X1 + 2} 326L${X1 + 8} 334L${X1 + 2} 342L${X1 + 8} 350L${X1 + 2} 358L${X1 + 8} 364H${X0 - 8}L${X0 - 2} 356L${X0 - 8} 348L${X0 - 2} 340L${X0 - 8} 332L${X0 - 2} 325Z" stroke-width="2"/>
<rect class="full bar" id="s07-r0" x="${X0}" y="${ROW[0][1]}" width="${X1 - X0}" height="${H}"/><rect class="full bar" id="s07-r1" x="${X0}" y="${ROW[1][1]}" width="${X1 - X0}" height="${H}"/><rect class="full bar" id="s07-r2" x="${X0}" y="${ROW[2][1]}" width="${x(GOT) - X0}" height="${H}"/>
<g id="s07-gap"><path class="bf" d="${pathOf(gap)}" stroke="none"/><path class="a" stroke-width="1.8" d="${pathOf(hatch(gap, 9, -62))}"/><path class="a" d="${pathOf(gap)}" stroke-width="2.6"/></g>
<path class="d2 dr" id="s07-none" pathLength="100" d="M${x(CUT) + 8} ${ROW[2][1] + H / 2}H${X1}" stroke-width="2"/>
<path class="a dr" id="s07-br" pathLength="100" d="M${x(GOT)} 630V644H${x(CUT)}V630" stroke-width="2.6"/>
<path class="a dr" id="s07-kl" pathLength="100" d="M${x(KETTLE)} 306V${ROW[2][1] + H + 4}" stroke-width="3"/>
<g id="s07-k">${kettleArt(x(KETTLE) - 4, 304, 0.42, { w: 2.4, dw: 1 })}</g>
<g class="got" id="s07-g0"><circle class="kt" cx="${x(KETTLE)}" cy="${ROW[0][1] + H / 2}" r="12"/></g><g class="got" id="s07-g1"><circle class="kt" cx="${x(KETTLE)}" cy="${ROW[1][1] + H / 2}" r="12"/></g>
<g id="s07-g2"><circle class="bf a" cx="${x(KETTLE)}" cy="${ROW[2][1] + H / 2}" r="14"/><path class="a" stroke-width="3.2" d="M${x(KETTLE) - 6} ${ROW[2][1] + H / 2 - 6}l12 12m0 -12l-12 12"/></g></svg>
<div class="row" id="s07-l3" style="top:320px">IT ANSWERED</div>${ROW.map(([t, y], i) => `<div class="row" id="s07-l${i}" style="top:${y}px">${t}</div>`).join("")}
${digits}
<div class="code say" id="s07-say">PUBLISH sales '{"sale":5000,"item":"kettle", ...}'</div>
${tick(0, "1")}${tick(KETTLE, "5,000", "s07-t5")}${tick(CUT, "34,988")}<div class="tick" style="left:${X1 - 120}px;text-align:right">50,000</div>
<div class="big" id="s07-num">32,286</div>
<div class="note never" id="s07-never">answered 3: sent to all three.<br>The report never got them.</div>
<div class="lab err" id="s07-err">ERRORS THE SHOP SAW: 0</div></div>
${billBox(billHtml("s07", { held: [["Redis", "in memory"]], paid: ["the report"], amounts: ["32,286 sales, gone"], hands: { r: "plain" }, ask: [false, true] }))}
${ctx.fig(5, "WHAT THE SHOP WAS TOLD, AND WHO GOT IT")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.counter(S, "HELD FOR THE REPORT", 0, 0.1);
    k.fade($(".fig"), S, 0.4);
    k.fade($("#s07-run"), S + 0.15, 0.5);
    k.camera($("#s07-cam"), S, T, { from: { scale: 1, x: 0, y: 14 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1.012, x: 4, y: -3 }, settle: 0.9 });
    // the strip runs out of the till, and the bars grow with it
    const run = (sel, t, d) => tl.fromTo($(sel), { clipPath: "inset(-4% 100% -4% -1%)" }, { clipPath: "inset(-4% -1% -4% -1%)", duration: d, ease: "power1.inOut" }, t);
    k.fade([$("#s07-l3"), $("#s07-l0"), $("#s07-l1"), $("#s07-l2")], S + 0.05, 0.4);
    const a = S + 0.2, d = 1.5;
    run("#s07-tape", a, d);
    $$(".d").forEach((c, i) => tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, a + 0.12 + (d - 0.2) * (i / 40)));
    run("#s07-r0", a + 0.1, d);
    run("#s07-r1", a + 0.2, d);
    run("#s07-r2", a + 0.3, 0.3);
    k.fade($$(".tick"), a + 0.5, 0.5);
    // thirty-two thousand sales
    const n = w("thirty-two");
    run("#s07-gap", n - 0.15, 1.0);
    k.draw([$("#s07-none")], n + 0.7, 0.4, 0);
    k.draw([$("#s07-br")], n + 0.3, 0.6, 0);
    tl.fromTo($("#s07-num"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, n - 0.05);
    k.countUp($("#s07-num"), n, 1.1, 0, 32286, (v) => Math.round(v).toLocaleString("en-US"));
    // the report pays: its hand takes the slip
    const p = w("sales") + 0.12, bill = $("#s07-bill");
    tl.fromTo($("#s07-b2"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none" }, p - 0.2);
    k.rise([$("#s07-p0"), $("#s07-a0")], p, { y: 12, dur: 0.45, stagger: 0.12 });
    tl.fromTo($$(".hd-r"), { x: 380 }, { x: 0, duration: 0.55, ease: "power3.out" }, p - 0.15);
    tl.fromTo(bill, { rotation: 0 }, { rotation: -3.4, duration: 0.24, ease: "power2.out" }, p + 0.28);
    tl.fromTo(bill, { rotation: -3.4 }, { rotation: -1.2, duration: 1.1, ease: "elastic.out(1,0.45)", immediateRender: false }, p + 0.52);
    // the kettle among them
    const t = w("kettle");
    // it pops up where it stands: from above it would pass across the fig line
    tl.fromTo($("#s07-k"), { scale: 0.4, transformOrigin: "50% 100%" }, { scale: 1, duration: 0.35, ease: "back.out(1.5)" }, t - 0.14);
    tl.fromTo($("#s07-k"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, t - 0.14);
    k.draw([$("#s07-kl")], t + 0.12, 0.5, 0, "none");
    k.pop($("#s07-g0"), t + 0.25, { from: 0.2 });
    k.pop($("#s07-g1"), t + 0.38, { from: 0.2 });
    k.pop($("#s07-g2"), w("them") - 0.12, { from: 0.2 });
    k.rise($("#s07-never"), w("each") - 0.1, { y: 10, dur: 0.5 });
    // what it had told the shop: 3, for every one of them
    k.fade($("#s07-say"), w("Redis") - 0.1, 0.35);
    const u = w("told") - 0.05, v = w("three") + 0.1, threes = $$(".d.three i");
    threes.forEach((c, i) => tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, u + (v - u) * (i / threes.length)));
    k.pulseMeter(v - 0.2, 1.4);
    k.fade($("#s07-err"), w("to") - 0.1, 0.35);
  },
  sfx(ctx) {
    const w = ctx.word, s = ctx.seg.start;
    return [
      { name: "page", at: s + 0.25, vol: 0.22 }, { name: "page", at: w("sales") + 0.3, vol: 0.34 }, { name: "tick", at: w("kettle") + 0.12, vol: 0.28 },
      { name: "keys", at: w("told") - 0.05, vol: 0.2 },
    ];
  },
};
