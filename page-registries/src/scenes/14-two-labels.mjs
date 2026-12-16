// 14 · It looked up two labels. Day again: the plan, the key and both gates as they were all along.
// Two tags, two rows. Then our own copy of the map, a second sheet on the first: the gate label comes
// back up out of the sea, and this time there is a sign. The two gates of the opening return with it,
// each with the same label and the same drawing, and the film's last two sentences between them.

import { closeCss, closeHtml } from "./_close.mjs";
import { gateCss } from "./_gate.mjs";
import { keyCss, rowBox } from "./_key.mjs";
import { over, PLAN, shoreCss, without } from "./_shore.mjs";
import { benches, famousTag, FAMOUS_AT, fences, gateSign, kitCss, ROAD_AT, roadTag, string, tag, thingsCss, toilets } from "./_kit.mjs";
import { GATE } from "../../assets/plates/src/gates-geo.mjs";
import { sign } from "../../assets/plates/src/signs.mjs";

// the two gates at the end: the middle of each, the ground they stand on, and how large they are
const END = { famous: { x: 372, s: 0.86 }, road: { x: 1548, s: 1.2 } }, GROUND = 554;
const stand = (id) => { const { x, s } = END[id], g = GATE[id]; return `left:${(x - g.cx * s).toFixed(1)}px;top:${(GROUND - g.base * s).toFixed(1)}px;width:${(g.w * s).toFixed(1)}px;height:${(g.h * s).toFixed(1)}px`; };
// the sea round the famous gate's feet: [left, right, height], from the middle of the gate and the ground
const water = (x) => [[-262, -176, 0], [-70, 70, -6], [176, 262, 0], [-232, -170, 12], [-60, 52, 8], [170, 226, 12], [-132, -86, 14], [84, 134, 14], [-206, -150, 24], [128, 200, 24]].map(([a, b, y]) => `<path class="gl wv dr" pathLength="100" d="M${x + a},${GROUND + y}H${x + b}"/>`).join("");
const ring = ([x, y], r, id) => `<path class="rr dr" pathLength="100" id="${id}" d="M${x - r},${y}A${r},${r} 0 1 1 ${x + r},${y}A${r},${r} 0 1 1 ${x - r},${y}"/>`;
const box = (id) => { const [x, y, w, h] = rowBox(id); return `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; };

export default {
  id: "14",
  css: `${shoreCss("#s14")}${keyCss("#s14")}${kitCss("#s14")}${thingsCss("#s14")}${gateCss("#s14")}
#s14 .part { position: absolute; inset: 0; }
#s14 .back { position: absolute; left: ${PLAN.x}px; top: ${PLAN.y}px; width: ${PLAN.w}px; height: ${PLAN.h}px; box-sizing: border-box; }
#s14 #s14-un { background: var(--surface); border: 2px solid var(--ink); box-shadow: 0 26px 50px -30px rgba(28,27,24,.7); }
#s14 #s14-bg { background: var(--bg); }
#s14 .rr { stroke: var(--link); stroke-width: 3.2; }
#s14 .big { position: absolute; left: 148px; top: 232px; font: var(--display-w) 62px/1 var(--display); color: var(--link); white-space: nowrap; }
#s14 .g { position: absolute; } #s14 .g svg { width: 100%; height: 100%; overflow: visible; }
#s14 .gl { stroke: var(--ink); stroke-width: 1.8; stroke-linecap: round; }
#s14 .wv { stroke-width: 1.4; opacity: .75; }
#s14 .say { position: absolute; left: 640px; width: 680px; text-align: center; white-space: nowrap; font-family: var(--display); font-weight: var(--display-w); }
#s14 .say.a { top: 286px; font-size: 52px; line-height: 1; color: var(--ink2); }
#s14 .say.b { font-size: 78px; line-height: 1; color: var(--ink); }
#s14 .cp { position: absolute; width: 300px; text-align: center; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
${closeCss("#s14")}`,
  html(ctx) {
    const r = roadTag("s14-tr"), f = famousTag("s14-tf"), fa = famousTag("s14-tfa");
    const g = tag({ id: "s14-tg", x: 287, y: f.hole[1] + 30, text: "ceremonial gate", size: 22, h: 44 });
    const F = [FAMOUS_AT[0] - 15, FAMOUS_AT[1] + 12];
    const under = (id, x) => { const t = tag({ id: `s14-e${id}`, x: x - 166, y: GROUND + 38, text: "ceremonial gate", size: 22, h: 44 }); return `${t.svg}<g id="s14-s${id}">${sign("cgate", x + 138, GROUND + 60, 52, "hot")}</g>`; };
    const fx = END.famous.x, rx = END.road.x;
    return `<div class="part" id="s14-a">${ctx.fig(1, "THE SHORE OF THE TWO GATES, FROM ABOVE")}
<div class="back" id="s14-un"></div><div class="back" id="s14-bg"></div>
<div class="plan" id="s14-plan">${without(ctx.plate("shore"), "dots")}</div>
<div class="big" id="s14-o">Our own copy</div><div class="sp" id="s14-on" style="left:150px;top:310px">NOTHING ON THE PUBLIC MAP WAS CHANGED</div>
<svg class="over" viewBox="0 0 1920 1080">${benches()}${toilets()}${fences()}${gateSign(ROAD_AT, "s14-sg", "hot", 42)}
${string(r.hole, [ROAD_AT[0] - 20, ROAD_AT[1] + 12], 8, "s14-sr")}${string(f.hole, F, 8, "s14-sf")}${string(g.hole, [F[0] + 4, F[1] + 5], 22, "s14-ss")}
${gateSign(FAMOUS_AT, "s14-sn", "hot", 46)}
${r.svg}${f.svg}<g class="acc" id="s14-fa">${over(fa.svg)}</g><g class="acc">${g.svg}</g>
${ring(ROAD_AT, 36, "s14-r1")}${ring(FAMOUS_AT, 36, "s14-r2")}</svg>
<div class="key" id="s14-key">${ctx.plate("key")}</div>
<div class="row" id="s14-ra" style="${box("cgate")}"></div><div class="row" id="s14-rb" style="${box("building")}"></div></div>
<div class="part" id="s14-z">
<div class="g" id="s14-g1" style="${stand("famous")}">${ctx.plate("gate-famous")}</div><div class="g" id="s14-g2" style="${stand("road")}">${ctx.plate("gate-road")}</div>
<svg class="over" viewBox="0 0 1920 1080">${water(fx)}<path class="gl dr" pathLength="100" d="M${rx - 262},${GROUND}H${rx + 262}"/>
${under("1", fx)}${under("2", rx)}</svg>
<div class="cp" id="s14-cp" style="left:${fx - 150}px;top:${GROUND + 97}px">ON OUR OWN COPY</div>
<div class="say a" id="s14-w1">Anyone may write a label.</div>
<div class="say b" id="s14-w2" style="top:372px">The page only draws</div><div class="say b" id="s14-w3" style="top:456px">what its table has.</div>
${closeHtml("s14")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const to = (e, a, b, at, dur, ease = "none") => tl.fromTo(e, a, { ...b, duration: dur, ease, immediateRender: false }, at);
    $(".plate-key .K-wait").style.display = "none";
    tl.fromTo($("#s14-a"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S);
    tl.fromTo($("#s14-z"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, w("Anyone") - 0.25);
    // it never saw two gates
    k.pulseMeter(w("saw") - 0.1, 1.8);
    k.draw([$("#s14-r1"), $("#s14-r2")], w("two") - 0.05, 0.55, 0.25);
    // it looked up two labels
    const rings = [$("#s14-r1"), $("#s14-r2")], hang = (t, s, at) => { tl.fromTo(t, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, at); k.draw([s], at + 0.1, 0.3, 0); };
    to(rings, { opacity: 1 }, { opacity: 0 }, w("looked") - 0.15, 0.3);
    hang($("#s14-tr"), $("#s14-sr"), w("looked") - 0.05);
    hang($("#s14-tf"), $("#s14-sf"), w("two", 1) - 0.05);
    tl.fromTo($("#s14-ra"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, w("up"));
    to($("#s14-ra"), { opacity: 1 }, { opacity: 0 }, w("one") - 0.05, 0.3);
    // and one of them said building
    tl.fromTo($("#s14-fa"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, w("building") - 0.1);
    tl.fromTo($("#s14-rb"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, w("building") - 0.05);
    const own = w("On") - 0.2;
    to([$("#s14-rb"), $("#s14-fa")], { opacity: 1 }, { opacity: 0 }, own, 0.3);
    to([$("#s14-tr"), $("#s14-sr")], { opacity: 1 }, { opacity: 0 }, own, 0.3);
    // our own copy: a second sheet on the first
    tl.fromTo($("#s14-un"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, w("our") - 0.05);
    tl.fromTo($("#s14-un"), { x: 0, y: 0 }, { x: 13, y: 13, duration: 0.6, ease: "power3.out" }, w("our") - 0.05);
    k.rise($("#s14-o"), w("our") - 0.05, { y: 14, dur: 0.5 });
    k.fade($("#s14-on"), w("own") + 0.05, 0.35);
    // the gate label, back up out of the sea
    const g = $("#s14-tg"), up = w("put") - 0.1;
    tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, up);
    tl.fromTo(g, { y: 150, rotation: -13, transformOrigin: "90% 50%" }, { y: 0, rotation: 0, duration: 0.8, ease: "power3.out" }, up);
    k.draw([$("#s14-ss")], w("label") - 0.05, 0.4, 0);
    // and this time it drew a gate
    const drew = w("drew") - 0.05;
    tl.fromTo($("#s14-ra"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", immediateRender: false }, w("time") - 0.05);
    tl.fromTo($("#s14-sn"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, drew);
    tl.fromTo($("#s14-sn"), { scale: 2, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.5, ease: "back.out(1.5)" }, drew);
    k.counter(drew, "DRAWN AS A GATE, OF 2", 2, 0.6);
    // the two gates of the opening, and the last two sentences
    const last = w("Anyone") - 0.3;
    to($("#s14-a"), { opacity: 1 }, { opacity: 0 }, last, 0.35);
    for (const [id, t] of [["#s14-g1", last + 0.15], ["#s14-g2", last + 0.3]]) {
      k.draw($$(`${id} .L-main path`), t, 0.7, 0.8);
      k.draw($$(`${id} .L-det path`), t + 0.5, 0.6, 1.0, "power1.out");
    }
    k.draw($$(".gl"), last + 0.15, 0.8, 0.1);
    k.rise($("#s14-w1"), w("Anyone") - 0.05, { y: 16, dur: 0.6 });
    ["#s14-e1", "#s14-e2"].forEach((id, i) => tl.fromTo($(id), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, w("label", 1) - 0.1 + i * 0.12));
    k.rise($("#s14-w2"), w("page", 1) - 0.1, { y: 20, dur: 0.6 });
    ["#s14-s1", "#s14-s2"].forEach((id, i) => tl.fromTo($(id), { opacity: 0, scale: 1.7, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.5)" }, w("draws") - 0.05 + i * 0.12));
    k.fade($("#s14-cp"), w("draws") + 0.2, 0.4);
    k.rise($("#s14-w3"), w("what", 1) - 0.1, { y: 20, dur: 0.6 });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s14-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s14-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s14-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    const w = (x, n) => ctx.word(x, n);
    return [{ name: "tick", at: w("looked"), vol: 0.14 }, { name: "tick", at: w("two", 1), vol: 0.14 }, { name: "page", at: w("our"), vol: 0.2 }, { name: "bell", at: w("put"), vol: 0.12 }, { name: "seal", at: w("drew"), vol: 0.32 }, { name: "pencil", at: w("Anyone") - 0.1, vol: 0.16 }, { name: "tick", at: w("draws"), vol: 0.14 }];
  },
};
