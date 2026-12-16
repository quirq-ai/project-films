// 14 · The fewest that will do. Two dials at the left, the three machines at the right. The first
// dial lights the machines one by one, the second says how many are enough. Then two go dark and
// Kafka refuses (error 19, Errors.java:223 at 4.4.0). On "one" both dials go back to where Kafka
// ships them (ReplicationConfigs.java:42, ServerLogConfigs.java:155; FACTS.md 14).

import { DIALS, angleOf } from "../../assets/plates/src/dials-geo.mjs";
import { worldCss, ov, on, place } from "./_world.mjs";
import { trio, trioCss, c3, crank3 } from "./_three.mjs";

const Q = { s: 0.45, x: 1080, y: 112, w: 720, h: 450 };
const num = (d, n) => { const a = (angleOf(n) * Math.PI) / 180; return [DIALS[d].cx + 120 * Math.sin(a), DIALS[d].cy - 120 * Math.cos(a)]; };
const ring = (id, d, n) => { const [x, y] = num(d, n); return `<circle class="dr rg" pathLength="100" id="${id}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="29"/>`; };
const cx = (d) => on([DIALS[d].cx, 0])[0];

export default {
  id: "14",
  css: `${worldCss("#s14")}${trioCss("#s14")}
#s14 .pw.b { ${place(Q)}; }
#s14 .rg { stroke: var(--link); stroke-width: 4.4; }
#s14 .dn { position: absolute; top: 654px; width: 390px; margin-left: -195px; text-align: center; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s14 .ds { position: absolute; top: 716px; width: 390px; margin-left: -195px; text-align: center; font: 500 19px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s14 .say { left: 1092px; top: 528px; font: var(--display-w) 58px/1 var(--display); color: var(--ink); }
#s14 .say span { display: inline-block; }
#s14 .card { left: 1092px; top: 628px; width: 692px; height: 118px; }
#s14 .card .v { font-size: 33px; }
#s14 .note { position: absolute; font: 500 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); white-space: nowrap; }
#s14 .note b { font-weight: 700; color: var(--ink); }
#s14 .n1 { left: 1094px; top: 776px; }
#s14 .n2 { left: 1094px; top: 612px; }
#s14 .oob { left: 179px; top: 838px; width: 832px; text-align: center; letter-spacing: 5px; font-size: 22px; }
`,
  html(ctx) {
    return `${ctx.fig(10, "TWO SETTINGS, AND THE LEAST THEY ALLOW")}
<div class="pw" id="s14-d">${ctx.plate("dials")}${ov(`${ring("s14-r3", 0, 3)}${ring("s14-r2", 1, 2)}${ring("s14-ra", 0, 1)}${ring("s14-rb", 1, 1)}`)}</div>
<div class="dn" id="s14-n0" style="left:${cx(0)}px">copies to keep</div><div class="ds" id="s14-s0" style="left:${cx(0)}px">default.replication.factor</div>
<div class="dn" id="s14-n1" style="left:${cx(1)}px">the fewest that will do</div><div class="ds" id="s14-s1" style="left:${cx(1)}px">min.insync.replicas</div>
<div class="pw b" id="s14-t">${trio(ctx, "s14", Q)}${ov([0, 1, 2].map((i) => `<g id="s14-g${i}">${crank3("s14", i)}${c3(i, 0, { id: "s14-c" + i })}</g>`).join(""))}</div>
<div class="it say" id="s14-a"><span id="s14-a1">Three keep it,</span> <span id="s14-a2">two will do.</span></div><div class="it say" id="s14-b">One is fewer than two.</div><div class="it say" id="s14-e">One copy, and one will do.</div>
<div class="card k" id="s14-no"><div class="h">KAFKA ANSWERS</div><div class="v">error 19, NOT_ENOUGH_REPLICAS</div></div>
<div class="note n1" id="s14-k">IT REFUSES PROGRAMS THAT ASK FOR <b>acks=all</b>.<br>THE ONES THAT ASK FOR LESS ARE STILL LET IN.</div>
<div class="note n2" id="s14-h">A HOSTED KAFKA MAY SHIP WITH OTHER NUMBERS.</div>
<div class="lab k oob" id="s14-x">OUT OF THE BOX</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const gone = (e, at, d = 0.2) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.drawPlate($("#s14-d .plate-svg"), S - 0.15, T, { mainSpread: 0.04, detSpread: 0.05, lbl: 0.5, lblSpan: 0.3 });
    [0, 1, 2].forEach((i) => k.drawPlate($(`#s14-p${i}`), S + 0.1 + i * 0.22, T, { mainSpread: 0.02, detSpread: 0.03 }));
    k.fade([0, 1, 2].map((i) => $("#s14-k" + i)), S + 0.9, 0.3);
    const K = [$(".K-knob0"), $(".K-knob1")], O = ["160 396", "610 396"];
    k.fade(K, S + 0.35, 0.3);
    const turn = (d, from, to, at, dur, ease) => tl.fromTo(K[d], { rotation: from, svgOrigin: O[d] }, { rotation: to, duration: dur, ease, immediateRender: from === 0 }, at);
    // how many: the dial goes 1, 2, 3 and the machines light with it
    const a = w("many") - 0.15;
    turn(0, 0, 48, a, 0.3, "back.out(1.6)");
    turn(0, 48, 96, a + 0.42, 0.3, "back.out(1.6)");
    [0, 1, 2].forEach((i) => {
      const at = i === 0 ? S + 0.75 : a + 0.1 + (i - 1) * 0.42;
      tl.fromTo($(`#s14-p${i} .K-light`), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, at);
      k.fade($("#s14-c" + i), at, 0.2);
    });
    k.draw([$("#s14-r3")], w("copies") + 0.1, 0.4, 0);
    k.rise($("#s14-n0"), w("many") - 0.1, { y: 12, dur: 0.4 });
    k.rise($("#s14-s0"), w("keep") - 0.1, { y: 8, dur: 0.35 });
    // the fewest
    turn(1, 0, 48, w("fewest") - 0.15, 0.32, "back.out(1.6)");
    k.draw([$("#s14-r2")], w("fewest") + 0.2, 0.4, 0);
    k.rise($("#s14-n1"), w("fewest") - 0.1, { y: 12, dur: 0.4 });
    k.rise($("#s14-s1"), w("will") - 0.1, { y: 8, dur: 0.35 });
    k.rise($("#s14-a1"), w("copies") + 0.35, { y: 14, dur: 0.45 });
    k.rise($("#s14-a2"), w("fewest") + 0.1, { y: 14, dur: 0.45 });
    // fewer than that
    const f = w("fewer") - 0.1;
    [2, 1].forEach((i, j) => {
      tl.fromTo($(`#s14-p${i} .K-light`), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, f + j * 0.22);
      tl.fromTo([$("#s14-p" + i), $("#s14-g" + i)], { opacity: 1 }, { opacity: 0.26, duration: 0.25, ease: "none", immediateRender: false }, f + j * 0.22);
    });
    gone($("#s14-a"), f);
    k.rise($("#s14-b"), w("than") - 0.1, { y: 14, dur: 0.4 });
    k.rise($("#s14-no"), w("refuses") - 0.15, { y: 20, dur: 0.45 });
    k.rise($("#s14-k"), w("refuses") + 0.15, { y: 8, dur: 0.4 });
    k.counter(S, "COPIES", 3, 0.1);
    k.counter(w("one") - 0.05, "COPIES", 1, 0.3);
    // never decided: both go back to one
    const b = w("both") - 0.05, one = w("one") - 0.05;
    gone([$("#s14-b"), $("#s14-r3"), $("#s14-r2")], w("never") - 0.1);
    gone([$("#s14-no"), $("#s14-k")], one - 0.15);
    k.rise($("#s14-x"), w("decide", 1) - 0.1, { y: 8, dur: 0.4 });
    turn(0, 96, 0, b, one - b, "power2.inOut");
    turn(1, 48, 0, b + 0.2, one - b - 0.2, "power2.inOut");
    tl.fromTo([$("#s14-p1"), $("#s14-p2"), $("#s14-g1"), $("#s14-g2")], { opacity: 0.26 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, b);
    k.draw([$("#s14-ra"), $("#s14-rb")], one, 0.35, 0.15);
    k.rise($("#s14-e"), w("numbers") - 0.1, { y: 14, dur: 0.4 });
    k.rise($("#s14-h"), one + 0.25, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("many") - 0.1, vol: 0.24 },
      { name: "tick", at: ctx.word("many") + 0.32, vol: 0.24 },
      { name: "tick", at: ctx.word("fewest") - 0.1, vol: 0.24 },
      { name: "lock", at: ctx.word("refuses"), vol: 0.28 },
      { name: "tick", at: ctx.word("one") - 0.05, vol: 0.26 },
    ];
  },
};
