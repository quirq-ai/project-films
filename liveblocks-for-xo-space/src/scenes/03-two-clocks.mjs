// 03 · Why two answers. On the left the two screens, each with a clock of its own that goes round in thirty
// seconds, in real time: the grey part of the dial is how old the copy is. On the right our ten tries, on
// one line of thirty seconds, at their true places (lab/out.txt, 2).
import { ME, at, p, raw, ring } from "../../assets/plates/src/kit.mjs";
import { book, clock, laptop, mark, markAt, phone, rows } from "../../assets/plates/src/parts.mjs";
import { sheet } from "./_board.mjs";
import { withKit } from "./_motion.mjs";
import { fig, sheetCss } from "./_sheet.mjs";

// seconds after the poster was done: when Nina's screen showed it, and when Tom's did
const TRIES = [[11.0, 24.7], [3.8, 11.5], [20.1, 27.2], [21.0, 14.2], [29.1, 17.9], [1.9, 17.3], [9.4, 22.5], [5.0, 13.4], [20.4, 25.7], [3.5, 16.5]];
const GAPS = ["13.7", "7.7", "7.1", "6.8", "11.2", "15.4", "13.1", "8.3", "5.3", "13.0"];
const X0 = 930, PX = 26, Y0 = 372, DY = 36.6, AX = 734, sec = (t) => X0 + t * PX;
const DIAL = { r: 84, nina: [214, 468], tom: [214, 720] }, BK = [724, 648];
const ASK = { nina: "M604 450C664 450 706 470 718 506", tom: "M526 720C574 720 588 650 620 632" };
const K = (id, v) => `<g class="K" id="${id}">${v.flat(9).join("")}</g>`;

export default {
  id: "03",
  css: `${sheetCss("#s03")}
#s03 .age { fill: color-mix(in oklab, var(--ink) 15%, transparent); stroke: none; }
#s03 .hd { stroke-width: 4; }
#s03 .ask { stroke: var(--ink2); stroke-width: 1.6; }
#s03 .dot { fill: var(--ink); stroke: none; }
#s03 .slip { fill: var(--surface); stroke: var(--ink); stroke-width: 1.6; stroke-dasharray: none; }
#s03 .gl { stroke: var(--con); stroke-width: 1; }
#s03 .bar { stroke-width: 6; stroke-linecap: butt; stroke: color-mix(in oklab, var(--ink) 30%, var(--bg)); }
#s03 .n { font-size: 18px; }
#s03 .avg { position: absolute; left: ${sec(10.2) + 22}px; top: 782px; font: var(--display-w) 48px/1 var(--display); color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    const lap = at(470, 466, 1.3), tel = at(470, 720, 1.35), B = at(...BK, 0.9);
    const dial = (who) => { const [x, y] = DIAL[who]; return `<g class="K" id="s03-c-${who}">${clock(at(x, y), DIAL.r).join("")}</g><path class="age" id="s03-a-${who}" d="M${x} ${y}Z"/><path class="K hd" id="s03-h-${who}" d="M${x} ${y}L${x} ${y - 62}"/>`; };
    const tries = TRIES.map(([n, t], i) => { const y = Y0 + i * DY, a = Math.min(n, t), b = Math.max(n, t); return `<g id="s03-q${i}"><path class="bar" d="M${sec(a)} ${y}L${sec(b)} ${y}"/></g><g class="K" id="s03-p${i}">${ring(ME, sec(n), y, 8, 8, 2.2, "pa")}${ring(ME, sec(t), y, 8, 8, 1.6, "k")}<text class="mono n" x="1800" y="${y + 6}" text-anchor="end">${GAPS[i]}</text></g>`; }).join("");
    const grid = `<g id="s03-grid">${raw(TRIES.map((_, i) => `M${X0} ${Y0 + i * DY}L${sec(30)} ${Y0 + i * DY}`).join(""), 1, "gl")}${raw([0, 5, 10, 15, 20, 25, 30].map((t) => `M${sec(t)} ${AX}L${sec(t)} ${AX + (t % 10 ? 6 : 11)}`).join("") + `M${X0} ${AX}L${sec(30)} ${AX}`, 1.8)}${[0, 10, 20, 30].map((t) => `<text class="mono n" x="${sec(t)}" y="${AX + 31}" text-anchor="middle">${t}</text>`).join("")}</g>`;
    return `${fig(ctx, 2, "TWO CLOCKS", false)}
<div class="ttl" id="s03-t1">A screen shows a copy</div>
<div class="ttl" id="s03-t2">Every 30 seconds, by its own clock</div>
<div class="say" id="s03-nn" style="left:120px;top:330px">Nina's screen</div><div class="say" id="s03-nt" style="left:120px;top:584px">Tom's screen</div>
${sheet("s03-sh", `<g class="K" id="s03-scr">${laptop(lap, "pppddd").join("")}${phone(tel, "dppddd").join("")}</g>
${K("s03-bk", [book(B), rows(B), ..."dppddd".split("").map((c, i) => mark(B, ...markAt(i), 4.4, c))])}
${dial("nina")}${dial("tom")}<path class="ask" id="s03-an" d="${ASK.nina}"/><path class="ask" id="s03-at" d="${ASK.tom}"/>
<g id="s03-dot" opacity="0"><path class="dot" d="M-7 0A7 7 0 1 1 7 0A7 7 0 1 1 -7 0Z"/></g><g id="s03-slip" opacity="0"><path class="slip" d="M-10 -12L10 -12L10 12L-10 12Z"/><path class="slip" d="M-5 -5L5 -5M-5 0L5 0M-5 5L2 5"/></g>
${grid}${tries}<path id="s03-mean" d="M${sec(0)} 808L${sec(10.2)} 808M${sec(0)} 798L${sec(0)} 818M${sec(10.2)} 798L${sec(10.2)} 818" stroke-width="3.4"/>`)}
<div class="say" id="s03-bn" style="left:664px;width:120px;text-align:center;top:668px">the file</div>
<div class="say" id="s03-c1" style="left:366px;width:208px;text-align:center;top:546px;font-size:27px">a copy</div><div class="say" id="s03-c2" style="left:366px;width:208px;text-align:center;top:808px;font-size:27px">a copy</div>
<div class="sm" id="s03-h1" style="left:${X0}px;top:290px">TEN TRIES: SECONDS AFTER THE POSTER WAS DONE</div>
<div class="sm" id="s03-h2" style="left:${X0}px;top:320px"><svg width="20" height="20" viewBox="0 0 20 20" style="vertical-align:-4px"><circle cx="10" cy="10" r="7.6" fill="none" stroke="currentColor" stroke-width="2.2"/></svg> NINA'S SCREEN SAYS DONE&nbsp;&nbsp;&nbsp;<svg width="20" height="20" viewBox="0 0 20 20" style="vertical-align:-4px"><circle cx="10" cy="10" r="8" fill="currentColor"/></svg> TOM'S DOES</div>
<div class="sm" id="s03-h3" style="left:1600px;width:200px;text-align:right;top:320px">APART</div>
<div class="say" id="s03-two" style="left:${sec(17.3) + 26}px;top:${Y0 + 5 * DY - 18}px;padding:0 10px;margin-left:-10px;background:color-mix(in oklab, var(--bg) 92%, transparent)">in between: two answers</div>
<div class="avg" id="s03-avg">10 seconds, on average</div>
<div class="sm" id="s03-max" style="left:1600px;width:200px;text-align:right;top:796px">15.4 AT MOST</div>
<div class="sm" id="s03-fine" style="left:120px;top:850px;font-size:17px">THIS PAGE. OTHERS HAVE CLOCKS OF THEIR OWN. A REFRESH BUTTON ASKS AT ONCE.</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const go = w("asks") + 0.1;
    H.on(["#s03-scr"], 0.02, 0.6, 0.4);
    H.on(["#s03-bk"], 0.15, 0.6, 0.4);
    H.on(["#s03-c-nina", "#s03-c-tom"], 0.3, 0.6, 0.2);
    k.fade([$("#s03-h-nina"), $("#s03-h-tom")], S + 0.7, 0.3);
    H.say("#s03-nn", 0.5);
    H.say("#s03-nt", 0.65);
    H.say("#s03-bn", 0.8);
    k.fade($("#s03-grid"), S + 0.9, 0.6);
    H.say("#s03-h1", 1.1);
    H.say("#s03-t1", w("screen") - 0.05);
    H.say("#s03-c1", w("copy") - 0.1);
    H.say("#s03-c2", w("copy") + 0.05);
    k.draw([$("#s03-an"), $("#s03-at")], S + w("last") - 0.1, 0.6, 0.15);
    // each one by its own clock, in real time
    H.dim($("#s03-t1"), 1, 0, w("Each") - 0.25, 0.25);
    H.say("#s03-t2", w("Each") + 0.05);
    const pt = $("#s03-at"), dot = $("#s03-dot"), slip = $("#s03-slip");
    const age = (who, secs, on) => {
      const [x, y] = G.DIAL[who], a = (((secs % 30) + 30) % 30) * 12, r = G.DIAL.r - 1, e = (a * Math.PI) / 180;
      H.hand($("#s03-h-" + who), x, y, secs);
      const p = $("#s03-a-" + who);
      p.setAttribute("d", "M" + x + " " + y + "L" + x + " " + (y - r) + "A" + r + " " + r + " 0 " + (a > 180 ? 1 : 0) + " 1 " + (x + r * Math.sin(e)).toFixed(1) + " " + (y - r * Math.cos(e)).toFixed(1) + "Z");
      p.setAttribute("opacity", on.toFixed(2));
    };
    H.run((t) => {
      const on = H.l01(t, w("last") - 0.1, w("last") + 0.35);
      age("tom", t - go, on);
      age("nina", t - go + 18.8, on); // in this try her clock was 11.2 seconds behind his
      const a = H.s01(t, go, go + 0.5), b = H.s01(t, go + 0.62, go + 1.2), p = H.alongPath(pt, a), q = H.alongPath(pt, 1 - b);
      dot.setAttribute("transform", "translate(" + p[0].toFixed(1) + " " + p[1].toFixed(1) + ")");
      dot.setAttribute("opacity", (H.l01(t, go, go + 0.08) * (1 - H.l01(t, go + 0.5, go + 0.6))).toFixed(2));
      slip.setAttribute("transform", "translate(" + q[0].toFixed(1) + " " + q[1].toFixed(1) + ")");
      slip.setAttribute("opacity", (H.l01(t, go + 0.58, go + 0.66) * (1 - H.l01(t, go + 1.2, go + 1.3))).toFixed(2));
    });
    H.say("#s03-fine", w("clock") - 0.1);
    // ten tries
    const at0 = w("So") - 0.1;
    H.say("#s03-h2", at0 + 0.15);
    H.say("#s03-h3", at0 + 0.25);
    for (let i = 0; i < 10; i++) {
      k.draw([$("#s03-q" + i + " path")], S + at0 + 0.35 + i * 0.15, 0.4, 0, "power1.inOut");
      k.fade($("#s03-p" + i), S + at0 + 0.3 + i * 0.15, 0.25);
    }
    k.draw([$("#s03-mean")], S + w("ten") - 0.1, 0.6, 0);
    H.say("#s03-avg", w("ten") + 0.1);
    H.say("#s03-max", w("average") + 0.1);
    H.say("#s03-two", w("two") - 0.1);
  }, { DIAL }),
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("asks") + 0.1, vol: 0.2 }, { name: "pencil", at: ctx.word("So") + 0.2, vol: 0.16 }];
  },
};
