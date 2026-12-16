// 17 · The second limit: for advice no record can say if it was any good. So this way of counting is
// a proposal (the article's own status line says "Working proposal"), and the slip gets that stamp.
// Then the unit's name: a dollar's worth of checked work is a quirq. Three $4.00 jobs, all checks
// passed, are 12.00 quirqs; the price is the whitepaper's example. Plain type, no logo.

import { typeCss, inkCss, ink } from "./_shop.mjs";
import { slipCss, slipTop, slipEnd } from "./_slip.mjs";
import { withKit } from "./_motion.mjs";

const X = [742, 842, 942], Y = 606; // three slips, small, each with its checks
const small = (x) => (s) => {
  const w = 82, h = 106, r = [[x, Y], [x + w, Y], [x + w, Y + h], [x, Y + h]];
  s.face(r); s.stroke("a", r, true, 2.2);
  s.add("a", [[[x + 11, Y + 15], [x + 54, Y + 15]]], 2);
  for (const i of [0, 1, 2]) { const q = Y + 31 + i * 23; s.stroke("b", [[x + 11, q + 7], [x + 17, q + 13], [x + 27, q]], false, 3.4); s.add("a", [[[x + 37, q + 7], [x + 70 - i * 8, q + 7]]], 1.7); }
};

export default {
  id: "17",
  css: `${inkCss("#s17")}${typeCss("#s17")}${slipCss("#s17")}
#s17 .tick { stroke: var(--link); stroke-width: 5; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s17 .stamp { position: absolute; left: 356px; top: 586px; width: 352px; height: 100px; box-sizing: border-box; border: 5px solid var(--link); border-radius: 11px; display: grid; place-content: center; font: 700 51px/1 "JetBrains Mono", monospace; letter-spacing: 5px; padding-left: 5px; color: var(--link); background: var(--surface); }
#s17 .stamp::after { content: ""; position: absolute; inset: 5px; border: 2px solid var(--link); border-radius: 5px; }
#s17 .card { top: 206px; width: 520px; height: 308px; }
#s17 .li span { display: flex; align-items: center; gap: 14px; }
#s17 .card .who { position: absolute; left: 28px; top: 24px; }
#s17 .q1 { position: absolute; left: 28px; top: 58px; font: italic var(--serif-w) 43px/1.1 var(--serif); color: var(--ink); white-space: nowrap; }
#s17 .li { position: absolute; left: 28px; right: 28px; display: flex; justify-content: space-between; font: 500 25px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s17 .hd { font-size: 16.5px; color: var(--muted); }
#s17 .em { position: absolute; left: 28px; right: 28px; height: 0; border-top: 2px dashed var(--con); }
#s17 .an { position: absolute; left: 28px; bottom: 20px; font: italic var(--serif-w) 37px/1.1 var(--serif); white-space: nowrap; }
#s17 .rule { position: absolute; left: 732px; top: 552px; width: 1072px; height: 2px; background: var(--line); transform-origin: 0 50%; }
#s17 .sum { position: absolute; left: 1064px; top: 604px; display: flex; align-items: baseline; gap: 26px; font: var(--display-w) 106px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s17 .sum .qs { font: italic var(--serif-w) 50px/1 var(--serif); margin-left: -8px; }
#s17 .ex { left: 1070px; top: 726px; white-space: nowrap; }
#s17 .th { left: 742px; top: 726px; white-space: nowrap; }
#s17 .df { left: 740px; top: 782px; font-size: 43px; color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    const tk = `<svg width="30" height="26" viewBox="0 0 30 26"><path class="tick" d="M3,14L11,22L27,4"/></svg>`;
    return `${ctx.fig(13, "FROM THE ARTICLE “WHAT IS QUIRQ?”. ITS OWN STATUS LINE: WORKING PROPOSAL")}
<div class="slip" id="s17-slip">${slipEnd("s17")}${slipTop("s17")}</div>
<div class="stamp" id="s17-stamp" data-layout-allow-overlap>PROPOSAL</div>
<div class="card" id="s17-c1" style="left:732px"><div class="who">A RETURN</div><div class="q1">is it coming back?</div><div class="li hd" style="top:128px"><span>item</span><span>coming_back</span></div><div class="li" style="top:158px"><span>keyboard</span><span>1 ${tk}</span></div><div class="li" style="top:194px"><span>mouse</span><span>1 ${tk}</span></div><div class="an blue" style="color:var(--link)">the record can say</div></div>
<div class="card" id="s17-c2" style="left:1284px"><div class="who">ADVICE</div><div class="q1">“Should I quit gaming?”</div><div id="s17-em"><div class="em" style="top:146px"></div><div class="em" style="top:180px"></div><div class="em" style="top:214px"></div></div><div class="an" id="s17-an" style="color:var(--ink)">no record can say if it was good</div></div>
<div class="rule" id="s17-ru"></div>
<svg class="ink" viewBox="0 0 1920 1080">${X.map((x, i) => `<g id="s17-j${i}">${ink(small(x))}</g>`).join("")}</svg>
<div class="sm th" id="s17-th">THREE JOBS, CHECKED</div>
<div class="sum"><span id="s17-e1">× $4.00</span><span id="s17-e2">=</span><span id="s17-e3" style="color:var(--link)">12.00</span><span class="qs" id="s17-qs" style="color:var(--link)">quirqs</span></div>
<div class="sm ex" id="s17-ex">PRICE AN EXAMPLE</div>
<div class="note df" id="s17-df">a dollar's worth of checked work: one quirq</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.fade($(".fig"), S + 0.1, 0.5);
    k.fade($("#s17-slip"), S, 0.35);
    k.draw($$("#s17-g0 path, #s17-g1 path"), S, 0.1, 0);
    k.rise($("#s17-c1"), S + 0.2, { y: 18, dur: 0.5 });
    k.strike($("#s17-ru"), S + 0.5, 0.7);
    [0, 1, 2].forEach((i) => {
      k.draw($$("#s17-j" + i + " path"), S + 0.7 + i * 0.15, 0.4, 0.4);
      // the checks are the one blue part of the small slips
      tl.set($$("#s17-j" + i + " path").slice(-6).filter((e) => e.getAttribute("stroke-width") === "3.4"), { stroke: "var(--link)" }, S);
    });
    k.fade($("#s17-th"), S + 1.2, 0.4);
    // advice leaves no record
    k.rise($("#s17-c2"), w("like") - 0.15, { y: 18, dur: 0.5 });
    k.fade($("#s17-em"), w("no") - 0.1, 0.4);
    k.rise($("#s17-an"), w("record") + 0.15, { y: 10, dur: 0.45 });
    // counting this way: checked jobs, times what one is worth
    k.rise([$("#s17-e1"), $("#s17-ex")], w("counting") - 0.1, { y: 16, dur: 0.45 });
    // a proposal
    tl.fromTo($("#s17-stamp"), { opacity: 0, scale: 1.6, rotation: -15 }, { opacity: 1, scale: 1, rotation: -9, duration: 0.3, ease: "power3.in" }, w("proposal") - 0.18);
    // and its unit
    k.rise($("#s17-df"), w("quirq") + 0.05, { y: 12, dur: 0.5 });
    k.rise([$("#s17-e2"), $("#s17-e3")], w("checked") - 0.1, { y: 16, dur: 0.45 });
    k.rise($("#s17-qs"), w("quirq", 1) - 0.1, { y: 12, dur: 0.45 });
  }),
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("proposal") + 0.1, vol: 0.32 },
      { name: "tick", at: ctx.word("checked"), vol: 0.2 },
      { name: "bell", at: ctx.word("quirq", 1), vol: 0.14 },
    ];
  },
};
