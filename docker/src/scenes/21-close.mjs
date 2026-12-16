// 21 · An ordinary process. The film's two drawings side by side, each over its half of the
// answer: the booth in the hall, and the relay with the carrier going along it. Then where to
// read more, the writer's credit, and stillness.

import { me, hallCss } from "./_mount.mjs";
import { relayCss } from "./_relay.mjs";
import { carrier } from "../../assets/plates/src/figures.mjs";
import { ST, WIRE } from "../../assets/plates/src/relay-geo.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

const M = me(), Z = 1.36, CX = 490, FL = 538, X0 = CX - M.x * Z, Y0 = FL - M.y * Z; // the booth's floor at FL
const R = 0.48, RX = 1022, RY = 204;
const c = carrier(0, 0, 0.66);

export default {
  id: "21",
  css: `${hallCss("#s21")}${relayCss("#s21")}
#s21 .vig { position: absolute; inset: 0; -webkit-mask-image: radial-gradient(ellipse 400px 160px at ${CX}px 440px, #000 60%, transparent 100%); mask-image: radial-gradient(ellipse 400px 160px at ${CX}px 440px, #000 60%, transparent 100%); }
#s21 .pw { position: absolute; left: ${X0}px; top: ${Y0}px; width: ${1600 * Z}px; height: ${1000 * Z}px; transform-origin: ${CX - X0}px ${FL - Y0}px; }
#s21 .plate-hall [class*="K-row"] { stroke-width: 1; opacity: 0.5; }
#s21 .plate-hall .K-row7, #s21 .plate-hall .K-row8 { display: none; } /* they would stand in front of the answer */
#s21 .plate-hall .K-me { stroke-width: 1.5; } #s21 .plate-hall .K-cab-a { stroke-width: 1.8; } #s21 .plate-hall .K-cab-a g { stroke-width: 0.9; }
#s21 .plate-hall .L-con { stroke-width: 0.8; }
#s21 .rv { -webkit-mask-image: linear-gradient(90deg, transparent 960px, #000 1040px, #000 1760px, transparent 1836px); mask-image: linear-gradient(90deg, transparent 960px, #000 1040px, #000 1760px, transparent 1836px); }
#s21 .rs { position: absolute; left: ${RX}px; top: ${RY}px; width: ${1600 * R}px; height: ${1000 * R}px; }
#s21 .plate-relay .K { stroke-width: 3.2; } #s21 .plate-relay .K g { stroke-width: 1.7; } #s21 .plate-relay .L-main { stroke-width: 3.4; } #s21 .plate-relay .L-det { stroke-width: 1.8; }
#s21 .car { top: ${WIRE * R}px; } #s21 .car path, #s21 .car circle { stroke-width: 2.4; }
#s21 .q { position: absolute; left: 0; right: 0; top: 204px; text-align: center; font: var(--display-w) 66px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s21 .q span { display: inline-block; } #s21 .q .no { position: relative; color: var(--ink2); }
#s21 .q s { position: absolute; left: -8px; right: -8px; top: 39px; height: 5px; border-radius: 3px; background: var(--link); transform-origin: 0 50%; }
#s21 .a { position: absolute; top: 563px; width: 800px; text-align: center; font: var(--display-w) 50px/1.04 var(--display); color: var(--ink); }
#s21 .a.l { left: ${CX - 400}px; } #s21 .a.r { left: ${RX}px; }
#s21 .a em { font-style: normal; color: var(--link); } #s21 .a span { display: block; }
${closeCss("#s21")}`,
  html(ctx) {
    return `<div class="vig" id="s21-vig"><div class="pw" id="s21-pw">${ctx.plate("hall")}</div></div>
<div class="rv"><div class="rs" id="s21-rs" data-st="${ST.map((x) => Math.round(x * R)).join(",")}">${ctx.plate("relay")}<svg class="car" id="s21-car" viewBox="0 0 1 1"><g class="f">${c.fill}</g>${c.main.join("")}</svg></div></div>
<div class="q"><span id="s21-q1">A container is&nbsp;</span><span class="no" id="s21-q2">a new computer<s id="s21-s"></s></span></div>
<div class="a l"><span id="s21-a1" data-layout-allow-overlap><em data-layout-allow-overlap>An ordinary process</em></span><span id="s21-a2" data-layout-allow-overlap>that can see very little</span></div>
<div class="a r"><span id="s21-b1" data-layout-allow-overlap><em data-layout-allow-overlap>Five programs</em></span><span id="s21-b2" data-layout-allow-overlap>passing it along</span></div>
${closeHtml("s21")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), K = (key) => $(".K-" + key);
    const strokes = (key) => $$(".K-" + key + " path, .K-" + key + " line, .K-" + key + " rect, .K-" + key + " circle").filter((e) => !e.classList.contains("solid") && !e.classList.contains("back"));
    k.rise($("#s21-q1"), S + 0.25, { y: 20, dur: 0.6 });
    // what it seemed to be in frame 01, and the line through it on "not"
    k.rise($("#s21-q2"), w("really") - 0.15, { y: 20, dur: 0.5 });
    k.strike([$("#s21-s")], w("not") - 0.05, 0.5, 0);
    k.pulseMeter(w("not"), 2.2);
    // the booth in the hall
    for (const key of ["tile", "cab-b", "cab-c"]) k.fade(K(key), S, 0.01, 0, 0);
    k.fade($("#s21-vig"), S + 0.05, 0.9);
    tl.fromTo($("#s21-pw"), { scale: 0.9 }, { scale: 1, duration: 2.4, ease: "expo.out" }, S);
    k.rise($("#s21-a1"), w("ordinary") - 0.2, { y: 18, dur: 0.6 });
    k.fade(K("cab-a"), w("can") - 0.2, 0.35); k.draw(strokes("cab-a"), w("can") - 0.2, 0.5, 0.6);
    k.rise($("#s21-a2"), w("see") - 0.2, { y: 18, dur: 0.6 });
    // the five, and the carrier on its way along them
    k.fade(K("rays"), S, 0.01, 0, 0);
    k.drawPlate($(".plate-relay"), S, 2.2, { mainSpread: 0.2, detSpread: 0.3 });
    ["s1", "s2", "s3", "s4", "s5"].forEach((key, i) => {
      k.fade(K(key), S + 0.15 + i * 0.14, 0.4, 0, 0.35); k.draw(strokes(key), S + 0.15 + i * 0.14, 0.6, 0.5);
      tl.fromTo(K(key), { opacity: 0.35 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, w("five") - 0.15 + i * 0.16);
    });
    k.fade([K("lever"), K("piece")], w("five") + 0.2, 0.3);
    k.rise($("#s21-b1"), w("five") - 0.2, { y: 18, dur: 0.6 });
    k.rise($("#s21-b2"), w("passing") - 0.15, { y: 18, dur: 0.6 });
    const st = $("#s21-rs").dataset.st.split(",").map(Number), car = $("#s21-car"), t = w("passing") - 0.2;
    k.fade(car, t - 0.2, 0.25);
    tl.fromTo(car, { x: st[0] }, { x: st[0], duration: 0.01 }, S);
    for (let i = 0; i < 4; i++) tl.fromTo(car, { x: st[i] }, { x: st[i + 1], duration: 0.5, ease: "power1.inOut", immediateRender: false }, t + i * 0.56);
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s21-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s21-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s21-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 }, { name: "pencil", at: ctx.word("not") - 0.05, vol: 0.2 }, { name: "lock", at: ctx.word("see"), vol: 0.22 }, { name: "seal", at: ctx.word("along") - 0.05, vol: 0.26 }];
  },
};
