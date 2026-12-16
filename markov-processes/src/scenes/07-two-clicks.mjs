// 07  Two clicks ahead.  From the tiger to the cheetah: four in a hundred go straight. In two
// clicks there are three ways. Each way is a product, and the sum stands like a sum on paper:
// 3 + 8 + 4 = 15.
import { CARD, CATS, DATA, GHOST, MID, NAME, POS, band, chip, head, kitCss, mapPages, now, nowOn, ribbon, way } from "./_kit.mjs";

const P = DATA.ahead["1"].table, pc = (a, b) => P[CATS.indexOf(a)][CATS.indexOf(b)], VIA = ["lion", "leopard", "jaguar"];
const wide = (v) => Math.max(4, v * 0.9), ROW = [272, 384, 480, 576], R = 1786;
const via = (k, i) => `<div id="s07-v${i}">${head({ k: "tiger", x: 1040, y: ROW[i + 1], size: 62 })}${head({ k, x: 1130, y: ROW[i + 1], size: 62 })}${head({ k: "cheetah", x: 1220, y: ROW[i + 1], size: 62 })}</div>`;
const prod = (k) => (pc("tiger", k) * pc(k, "cheetah")) / 100;

export default {
  id: "07",
  css: `${kitCss("#s07")}
#s07 .mul { position: absolute; left: 1300px; font: 500 35px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s07 .res { position: absolute; width: 200px; left: ${R - 200}px; text-align: right; font: var(--display-w) 88px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s07 .go { stroke: var(--muted); stroke-width: 2.2; }
#s07-hd { left: 1010px; top: 208px; }
#s07-one { left: 1300px; top: ${ROW[0] - 21}px; font-size: 34px; }
#s07-rule { position: absolute; left: 1300px; top: 636px; width: ${R - 1300}px; height: 3.4px; background: var(--ink); transform-origin: 100% 50%; }
#s07-div { position: absolute; left: 1010px; top: 327px; width: ${R - 1010}px; height: 1.6px; background: var(--line); }
#s07-two { left: 1300px; top: 722px; font-size: 40px; }
#s07-sum { position: absolute; left: ${R - 400}px; width: 400px; top: 652px; text-align: right; font: var(--display-w) 216px/1 var(--display); color: var(--link); letter-spacing: -0.01em; }
#s07-slot { position: absolute; left: ${R - 196}px; top: 668px; width: 190px; height: 176px; border: 2.6px dashed var(--ink2); border-radius: 12px; }
#s07-plus { left: 1588px; top: 548px; font: var(--display-w) 62px/1 var(--display); color: var(--ink); }
#s07-goal { position: absolute; border: 3px dashed var(--link); border-radius: 13px; }
#s07-gt { left: 845px; top: 416px; transform: translateX(-50%); color: var(--link); }
`,
  html: (ctx) => `${ctx.fig(3, "FROM THE TIGER TO THE CHEETAH")}
<svg class="ov"><g id="s07-ghost" opacity=".15">${ribbon({ id: "s07-r", d: GHOST, W: 22 })}</g>${band({ id: "s07-d", k: "cheetah", d: way("tiger", "cheetah"), w: wide(pc("tiger", "cheetah")) })}${VIA.map((k, i) => `${band({ id: `s07-a${i}`, k, d: way("tiger", k), w: wide(pc("tiger", k)) })}${band({ id: `s07-b${i}`, k: "cheetah", d: way(k, "cheetah"), w: wide(pc(k, "cheetah")) })}`).join("")}
${[ROW[0]].map((y) => `<path class="go" id="s07-g0" d="M1086,${y}H1170M1161,${y - 6}L1171,${y}L1161,${y + 6}"/>`).join("")}${VIA.map((k, i) => { const y = ROW[i + 1]; return `<path class="go" id="s07-g${i + 1}" d="M1074,${y}H1094M1087,${y - 5}L1095,${y}L1087,${y + 5}M1164,${y}H1184M1177,${y - 5}L1185,${y}L1177,${y + 5}"/>`; }).join("")}</svg>
${mapPages("s07")}<div id="s07-on">${nowOn("s07", "tiger")}</div>${VIA.map((k, i) => `<div id="s07-o${i}">${now({ id: `s07-on${i}`, x: POS[k][0], y: POS[k][1], ...CARD })}</div>`).join("")}
<div id="s07-goal" style="left:${POS.cheetah[0] - 84}px;top:${POS.cheetah[1] - 88}px;width:168px;height:176px"></div><div class="lab" id="s07-gt">TWO CLICKS ON</div>
${chip({ id: "s07-cd", k: "cheetah", at: MID["tiger-cheetah"], txt: "4%" })}${VIA.map((k, i) => `${chip({ id: `s07-ca${i}`, k, at: MID[`tiger-${k}`], txt: `${Math.round(pc("tiger", k))}%` })}${chip({ id: `s07-cb${i}`, k: "cheetah", at: MID[`${k}-cheetah`], txt: `${Math.round(pc(k, "cheetah"))}%` })}`).join("")}
<div class="lab" id="s07-hd">OF A HUNDRED WHO START AT THE TIGER</div>
<div id="s07-v">${head({ k: "tiger", x: 1040, y: ROW[0], size: 62 })}${head({ k: "cheetah", x: 1220, y: ROW[0], size: 62 })}</div><div class="it" id="s07-one">in one click</div><div class="res" id="s07-r0" style="top:${ROW[0] - 46}px">4</div><i id="s07-div"></i>
${VIA.map((k, i) => `${via(k, i)}<div class="mul" id="s07-m${i}" style="top:${ROW[i + 1] - 17}px">${Math.round(pc("tiger", k))}% × ${Math.round(pc(k, "cheetah"))}%</div><div class="res" id="s07-r${i + 1}" style="top:${ROW[i + 1] - 46}px">${Math.round(prod(k))}</div>`).join("")}
<div class="ab" id="s07-plus">+</div><i id="s07-rule"></i><div class="it" id="s07-two">in two clicks</div><i id="s07-slot"></i><div id="s07-sum">${Math.floor(VIA.reduce((a, k) => a + prod(k), 0))}</div>`,
  motion(tl, S, T, k, seg, el) {
    const w = (x, n) => k.word(seg, x, n), $ = (q) => el.querySelector(q), $$ = (q) => [...el.querySelectorAll(q)];
    const to = (els, at, from, t, d = 0.3) => tl.fromTo(els, { opacity: from }, { opacity: t, duration: d, ease: "none", immediateRender: false }, at);
    const run = (id, at, d = 0.45) => {
      const g = $(id);
      tl.fromTo([...g.querySelectorAll(".dr")], { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: d, ease: "power2.inOut" }, at);
      tl.fromTo(g.querySelector(".tp"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at + d * 0.8);
    };
    const chip = (id, at) => tl.fromTo($(id), { opacity: 0, scale: 0.7, xPercent: -50, yPercent: -50, x: 0, y: 0 }, { opacity: 1, scale: 1, xPercent: -50, yPercent: -50, x: 0, y: 0, duration: 0.35, ease: "back.out(1.7)" }, at);
    tl.set($("#s07-r-m"), { strokeDashoffset: 0 }, S);
    // the same places, and the question: how many get to the cheetah?
    k.fade($$(".pg"), S, 0.3);
    k.fade($("#s07-on"), S + 0.1, 0.3);
    k.fade($("#s07-ghost"), S + 0.1, 0.3, 0, 0.15);
    k.fade($("#s07-hd"), S + 0.2, 0.4);
    k.rise($("#s07-v"), S + 0.3, { y: 10, dur: 0.4 });
    k.fade($$("#s07-g0, #s07-div"), S + 0.5, 0.4);
    k.fade($("#s07-one"), S + 0.6, 0.4);
    // the three ways wait in their places
    [0, 1, 2].forEach((i) => { tl.fromTo($("#s07-v" + i), { opacity: 0 }, { opacity: 0.2, duration: 0.4, ease: "none" }, S + 0.8 + i * 0.1); tl.fromTo($("#s07-g" + (i + 1)), { opacity: 0 }, { opacity: 0.2, duration: 0.4, ease: "none" }, S + 0.8 + i * 0.1); });
    tl.fromTo($("#s07-goal"), { opacity: 0, scale: 1.1 }, { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" }, w("look"));
    tl.fromTo($("#s07-gt"), { opacity: 0, xPercent: -50, x: 0 }, { opacity: 1, xPercent: -50, x: 0, duration: 0.4, ease: "none" }, w("look") + 0.1);
    // few go straight
    run("#s07-d", w("go"), 1.1);
    chip("#s07-cd", w("cheetah") - 0.25);
    k.rise($("#s07-r0"), w("cheetah") - 0.05, { y: 14, dur: 0.4 });
    // three ways, one at a time
    [0, 1, 2].forEach((i) => { const at = w("three") - 0.1 + i * 0.16; to($$(`#s07-v${i}, #s07-g${i + 1}`), at, 0.2, 1, 0.25); });
    const by = [w("by"), w("leopard") - 0.22, w("jaguar") - 0.22];
    to($$("#s07-d, #s07-cd"), by[0] - 0.1, 1, 0.22);
    by.forEach((at, i) => {
      run("#s07-a" + i, at, 0.42); run("#s07-b" + i, at + 0.36, 0.42);
      chip("#s07-ca" + i, at + 0.2); chip("#s07-cb" + i, at + 0.58);
      tl.fromTo($("#s07-v" + i), { x: 0 }, { x: 8, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, at + 0.1);
    });
    // the second click only knows the page in the middle: now is there
    const s2 = w("second") - 0.1, again = w("so") - 0.15;
    to($$("#s07-a0, #s07-a1, #s07-a2, #s07-ca0, #s07-ca1, #s07-ca2"), s2, 1, 0.13);
    to($("#s07-p-tiger"), s2, 1, 0.3); to($("#s07-on"), s2, 1, 0);
    to($$("#s07-d, #s07-cd"), s2, 0.22, 0, 0.2);
    k.fade($$("#s07-o0, #s07-o1, #s07-o2"), s2 + 0.1, 0.35);
    to($$("#s07-a0, #s07-a1, #s07-a2, #s07-ca0, #s07-ca1, #s07-ca2"), again, 0.13, 1);
    to($("#s07-p-tiger"), again, 0.3, 1); to($("#s07-on"), again, 0, 1);
    to($$("#s07-o0, #s07-o1, #s07-o2"), again, 1, 0);
    // multiply along each way
    const at = [w("multiply") - 0.05, w("along") + 0.05, w("way") - 0.1];
    at.forEach((t, i) => {
      const rest = [0, 1, 2].filter((j) => j !== i).flatMap((j) => [$("#s07-a" + j), $("#s07-b" + j), $("#s07-ca" + j), $("#s07-cb" + j)]);
      if (i === 0) to(rest, t, 1, 0.25, 0.2);
      else { to([$("#s07-a" + i), $("#s07-b" + i), $("#s07-ca" + i), $("#s07-cb" + i)], t, 0.25, 1, 0.2); to([$("#s07-a" + (i - 1)), $("#s07-b" + (i - 1)), $("#s07-ca" + (i - 1)), $("#s07-cb" + (i - 1))], t, 1, 0.25, 0.2); }
      k.fade($("#s07-m" + i), t, 0.25);
      k.rise($("#s07-r" + (i + 1)), t + 0.28, { y: 14, dur: 0.35 });
    });
    const add = w("add") - 0.1;
    to([0, 1].flatMap((j) => [$("#s07-a" + j), $("#s07-b" + j), $("#s07-ca" + j), $("#s07-cb" + j)]), add, 0.25, 1);
    k.fade($("#s07-plus"), add, 0.25);
    tl.fromTo($("#s07-rule"), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power3.inOut" }, w("three"));
    k.fade($("#s07-two"), w("two") - 0.1, 0.4);
    k.fade($("#s07-slot"), w("two") + 0.15, 0.4);
    tl.fromTo($("#s07-slot"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("fifteen") - 0.1);
    // four becomes fifteen
    tl.fromTo($("#s07-r0"), { scale: 1 }, { scale: 1.3, duration: 0.25, ease: "power2.out", yoyo: true, repeat: 1, transformOrigin: "100% 60%", immediateRender: false }, w("Four"));
    tl.fromTo($("#s07-sum"), { opacity: 0, scale: 0.8, transformOrigin: "100% 60%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.6)" }, w("fifteen") - 0.08);
    tl.fromTo($("#s07-p-cheetah"), { scale: 1 }, { scale: 1.08, duration: 0.25, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, w("fifteen"));
  },
  sfx: (ctx) => [
    { name: "pencil", at: ctx.word("go"), vol: 0.16 },
    ...[ctx.word("by"), ctx.word("leopard") - 0.2, ctx.word("jaguar") - 0.2].map((at) => ({ name: "page", at, vol: 0.14 })),
    ...[ctx.word("multiply") + 0.2, ctx.word("along") + 0.3, ctx.word("way") + 0.15].map((at) => ({ name: "tick", at, vol: 0.2 })),
    { name: "seal", at: ctx.word("fifteen"), vol: 0.26 },
  ],
};
