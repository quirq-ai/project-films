// 08 · NATS slows the shop. Close on the machine while it gets its new name, then the camera pulls
// out to the whole place, because what this one does is done to the shop: when the report's tube is
// three-quarters full, a valve on the long pipe closes, and the sales queue back to the shop door.
// The report's name is struck off the bill and its hand lets go.

import { base } from "./_mount.mjs";
import { billBox, billCss, billHtml } from "./_bill.mjs";
import { SHOP } from "../../assets/plates/src/shop-geo.mjs";

// the shop plate is shown smaller here, left of the bill: plate pixels to screen pixels
const F = 0.753, TX = 27.2, TY = 132;
const P = (x, y) => [+(x * F + TX).toFixed(1), +(y * F + TY).toFixed(1)];

const tube = SHOP.tubes[2], BASE = 676, ROWS = 33; // 33 rows of 5 px: 48 MB of the 64 that fill the tube
const slabs = Array.from({ length: ROWS }, (_, i) => `<rect class="sl ${i === 2 ? "kt" : "sf"}" x="${tube - 31 + ((i * 5) % 3) - 1}" y="${BASE - (i + 1) * 5 + 0.5}" width="62" height="4" rx="1.2" stroke-width="1.1"/>`).join("");
const VX = 668, VY = SHOP.up.y; // the valve on the long pipe
const cap = (id, cls) => `<rect class="${cls} cp" id="${id}" x="-22" y="-7.5" width="44" height="15" rx="7.5" stroke-width="2"/>`;

export default {
  id: "08",
  css: `${base("#s08")}${billCss("#s08")}
#s08 .fit { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 0 0; transform: translate(${TX}px, ${TY}px) scale(${F}); }
#s08 .plate-shop .K-kettle { color: var(--link); }
#s08 .plate-shop .K-b1 text, #s08 .plate-shop .K-b2 text, #s08 .plate-shop .K-b3 text { font-size: 24px; letter-spacing: 1px; }
#s08 .name { left: 700px; width: 416px; top: 375px; font-size: 32px; letter-spacing: 10px; text-indent: 10px; }
#s08 .big { left: 902px; top: 366px; font-size: 62px; color: var(--link); }
#s08 .wait { left: 190px; top: 238px; width: 300px; text-align: right; }
#s08 .stuck { left: 1228px; top: 426px; font-size: 25px; width: 170px; text-align: center; }
#s08 .def { left: 120px; top: 812px; width: 1250px; }
`,
  html(ctx) {
    const [lx0, ly] = P(tube - 35, BASE - ROWS * 5), [lx1] = P(1150, 0);
    return `<div class="win"><div class="cam" id="s08-cam"><div class="fit"><div class="pw">${ctx.plate("shop")}</div>
<div class="name" id="s08-n0">THE MIDDLE</div><div class="name" id="s08-n1">NATS</div>
<svg class="over" viewBox="0 0 1920 1080"><g id="s08-pile">${slabs}</g>
<g id="s08-flow">${Array.from({ length: 13 }, (_, i) => cap(`s08-c${i}`, "sf")).join("")}</g>
<g id="s08-queue">${Array.from({ length: 4 }, (_, i) => cap(`s08-q${i}`, "af")).join("")}</g>
<g id="s08-valve"><path class="sf" d="M${VX - 27} ${VY - 30}H${VX + 27}V${VY + 30}H${VX - 27}Z"/><path d="M${VX - 4} ${VY - 30}V${VY - 66}M${VX + 4} ${VY - 30}V${VY - 66}" stroke-width="2.4"/><g id="s08-wheel"><circle class="sf" cx="${VX}" cy="${VY - 92}" r="30"/><circle cx="${VX}" cy="${VY - 92}" r="24" stroke-width="1.5"/><path stroke-width="1.8" d="M${VX - 24} ${VY - 92}h48M${VX} ${VY - 116}v48M${VX - 17} ${VY - 109}l34 34m0 -34l-34 34"/><circle class="sf" cx="${VX}" cy="${VY - 92}" r="8"/></g><rect class="bf" x="${VX - 15}" y="${VY - 18}" width="30" height="36" stroke-width="1.6"/><rect class="kt" id="s08-gate" x="${VX - 9}" y="${VY - 18}" width="18" height="36" stroke-width="3"/></g></svg></div>
<svg class="over" viewBox="0 0 1920 1080"><path class="a dr" id="s08-lev" pathLength="100" stroke-width="3" d="M${lx0} ${ly}H${lx1 + 22}L${lx1 + 30} ${ly - 8}V436"/></svg>
<div class="big" id="s08-num">48 of 64 MB</div>
<div class="note wait" id="s08-wait">a few milliseconds,<br>every time</div>
<div class="note stuck" id="s08-stuck">not reading</div></div></div>
<div class="note def" id="s08-def">This is the default. Turn it off, and NATS drops the slow one's messages.</div>
${billBox(billHtml("s08", { held: [["Redis", "in memory"], ["NATS", "in memory"]], paid: ["the report"], strike: [0], amounts: ["32,286 sales, gone"], hands: { r: "plain" } }))}
${ctx.fig(6, "NATS, AS IT COMES")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.counter(S, "HELD FOR THE REPORT", 0, 0.1);
    k.fade($(".fig"), S, 0.4);
    // close on the machine, then out to the whole place
    const out = w("slows") - 0.55, cam = $("#s08-cam");
    tl.fromTo(cam, { scale: 1.46, x: 40, y: 14, transformOrigin: "711px 500px" }, { scale: 1.42, x: 36, y: 14, duration: out - S, ease: "none" }, S);
    tl.fromTo(cam, { scale: 1.42, x: 36, y: 14 }, { scale: 1, x: 0, y: 0, duration: 1.5, ease: "power3.inOut", immediateRender: false }, out);
    const side = [".K-shop", ".K-shopx", ".K-kettle", ".K-b1", ".K-b2", ".K-b3", ".L-con"].map((s) => $(s)).filter(Boolean);
    k.fade(side, out + 0.25, 0.9);
    // a new name, and the bill's first line changes with it
    const n = w("NATS") - 0.08;
    tl.fromTo($("#s08-n0"), { opacity: 1, y: 0 }, { opacity: 0, y: -16, duration: 0.22, ease: "power2.in" }, n - 0.2);
    tl.fromTo($("#s08-n1"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, n);
    const bill = $("#s08-bill");
    tl.fromTo(bill, { rotation: -1.2 }, { rotation: -1.2, duration: 0.1 }, S);
    tl.fromTo($("#s08-h0"), { opacity: 1 }, { opacity: 0, duration: 0.18, ease: "none" }, n - 0.1);
    k.rise($("#s08-h1"), n + 0.08, { y: 12, dur: 0.4 });
    // not the report this time
    const i = w("instead") - 0.1;
    tl.fromTo($("#s08-o0"), { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none" }, i);
    tl.fromTo($("#s08-pn0"), { opacity: 1 }, { opacity: 0, duration: 0.16, ease: "none" }, i);
    k.strike($("#s08-s0"), i, 0.3);
    tl.fromTo($("#s08-a0"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, i + 0.1);
    tl.fromTo($$(".hd-r"), { x: 0 }, { x: 380, duration: 0.6, ease: "power2.in" }, i + 0.25);
    tl.fromTo(bill, { rotation: -1.2 }, { rotation: 0, duration: 1.3, ease: "elastic.out(1,0.35)", immediateRender: false }, i + 0.4);
    // sales run down the long pipe, quick at first
    const full = w("full"), run = (sel, t, x0, x1, d, first) => tl.fromTo($(sel), { x: x0, y: 290 }, { x: x1, y: 290, duration: d, ease: "none", immediateRender: first }, t);
    for (let j = 0; j < 13; j++) {
      const t = S + 0.1 + j * 0.46;
      run(`#s08-c${j}`, t, 484, 882, 0.85, true);
      tl.fromTo($(`#s08-c${j}`), { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, t);
      tl.fromTo($(`#s08-c${j}`), { opacity: 1 }, { opacity: 0, duration: 0.07, ease: "none", immediateRender: false }, t + 0.78);
    }
    // the report's tube fills to three-quarters
    k.fade($("#s08-stuck"), out + 1.5, 0.4);
    const rows = $$("#s08-pile .sl"), a = S + 0.9, b = full - 0.1;
    rows.forEach((r, j) => {
      const t = a + (b - a) * (j / rows.length);
      tl.fromTo(r, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, t);
      tl.fromTo(r, { y: -Math.max(30, 190 - j * 5) }, { y: 0, duration: 0.26, ease: "power2.in" }, t);
    });
    k.counter(a, "HELD FOR THE REPORT", 50600, b - a);
    k.draw([$("#s08-lev")], w("three-quarters") - 0.1, 0.6, 0);
    k.rise($("#s08-num"), w("three-quarters") + 0.25, { y: 14, dur: 0.45 });
    // the valve: drawn with the pipe, closed on "full"
    k.fade($("#s08-valve"), out + 0.9, 0.5);
    tl.fromTo($("#s08-wheel"), { rotation: 0, svgOrigin: "668 198" }, { rotation: 200, duration: 0.6, ease: "power2.inOut" }, full - 0.1);
    tl.fromTo($("#s08-gate"), { scaleY: 0.12, transformOrigin: "50% 0%" }, { scaleY: 1, duration: 0.45, ease: "power2.in" }, full);
    k.pulseMeter(full + 0.3, 1.4);
    // and every new sale waits behind it, one let through at a time
    const spot = [612, 564, 516, 474], q = full + 0.3;
    spot.forEach((x, j) => {
      run(`#s08-q${j}`, q + j * 0.2, 466, x, 0.06 + 0.24 * ((x - 466) / 146), true);
      tl.fromTo($(`#s08-q${j}`), { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, q + j * 0.2);
    });
    const go = w("wait") + 0.1;
    tl.fromTo($("#s08-gate"), { scaleY: 1 }, { scaleY: 0.12, duration: 0.12, ease: "none", immediateRender: false }, go);
    run("#s08-q0", go + 0.1, 612, 882, 0.5, false);
    tl.fromTo($("#s08-q0"), { opacity: 1 }, { opacity: 0, duration: 0.07, ease: "none", immediateRender: false }, go + 0.54);
    tl.fromTo($("#s08-gate"), { scaleY: 0.12 }, { scaleY: 1, duration: 0.12, ease: "none", immediateRender: false }, go + 0.3);
    [1, 2, 3].forEach((j) => run(`#s08-q${j}`, go + 0.45 + j * 0.05, spot[j], spot[j - 1], 0.22, false));
    k.rise($("#s08-wait"), w("every") - 0.05, { y: 10, dur: 0.45 });
    // what else it could do, said where the voice leaves room for a long note: after "instead"
    k.rise($("#s08-def"), w("instead") + 0.45, { y: 10, dur: 0.45 });
  },
  sfx(ctx) {
    const w = ctx.word;
    return [
      { name: "seal", at: w("NATS"), vol: 0.2 }, { name: "whoosh", at: w("slows") - 0.3, vol: 0.18 }, { name: "page", at: w("instead") + 0.2, vol: 0.3 },
      { name: "lock", at: w("full") + 0.3, vol: 0.34 }, { name: "tick", at: w("wait") + 0.1, vol: 0.2 },
    ];
  },
};
