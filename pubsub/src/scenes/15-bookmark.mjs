// 15 · A bookmark, not a pile. The whole log to scale, 50,000 sales, with a ribbon for each listener:
// two at the end and the report's near the start, 45,001 behind. Under it the place where the
// report's ribbon lies, close up. On "kettle" the camera goes in until there is nothing else: the
// ribbon, and the kettle right after it, still there.

import { base, pathOf } from "./_mount.mjs";
import { billBox, billCss, billHtml } from "./_bill.mjs";
import { hatch, rect } from "../../assets/plates/src/ink.mjs";
import { kettleArt } from "../../assets/plates/src/kettle-art.mjs";
import { item, num } from "../../assets/plates/src/strip-geo.mjs";

const X0 = 120, X1 = 1360, A = { y: 322, h: 78 }, at = (n) => +(X0 + ((X1 - X0) * n) / 50000).toFixed(1);
const Z = { x: 150, y: 640, h: 172, w: 192, first: 4997, n: 6 };
const ribbon = (x, y0, y1, w, cls) => `<path class="${cls}" d="M${x - w / 2} ${y0}H${x + w / 2}V${y1}L${x} ${y1 - w * 0.42}L${x - w / 2} ${y1}Z"/>`;
const rx = Z.x + 3 * Z.w; // the report's ribbon lies between 4,999 and 5,000

export default {
  id: "15",
  css: `${base("#s15")}${billCss("#s15")}
#s15 .who { position: absolute; font: 600 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); white-space: nowrap; }
#s15 .who b { display: block; font: var(--display-w) 40px/1 var(--display); letter-spacing: 0; }
#s15 .big { left: 888px; top: 462px; font-size: 92px; color: var(--link); }
#s15 .not { left: 420px; top: 232px; width: 700px; font-size: 30px; text-align: center; }
#s15 .cell { position: absolute; top: ${Z.y}px; width: ${Z.w}px; height: ${Z.h}px; border: 2px solid var(--ink); border-right-width: 0; background: var(--surface); }
#s15 .cell:last-of-type { border-right-width: 2px; }
#s15 .cell b { position: absolute; left: 18px; top: 18px; font: 600 24px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s15 .cell i { position: absolute; left: 18px; right: 18px; top: 52px; height: 1.4px; background: var(--ink2); }
#s15 .cell span { position: absolute; left: 0; right: 0; top: 80px; text-align: center; font: var(--display-w) 44px/1 var(--display); color: var(--ink); }
#s15 .cell.k { background: color-mix(in oklab, var(--link) 22%, var(--bg)); }
#s15 .cell.k b { left: 36px; color: var(--link); }
#s15 .cell.k i { left: 36px; background: var(--link); }
#s15 .next { left: ${rx + 22}px; top: ${Z.y - 46}px; width: 260px; font-size: 25px; color: var(--link); }
`,
  html(ctx) {
    const all = rect(X0, A.y, X1 - X0, A.h), unread = rect(at(4999), A.y, X1 - at(4999), A.h);
    const cells = Array.from({ length: Z.n }, (_, i) => { const n = Z.first + i; return `<div class="cell${n === 5000 ? " k" : ""}" style="left:${Z.x + i * Z.w}px"><b>${num(n)}</b><i></i>${n === 5000 ? "" : `<span>${item(n)}</span>`}</div>`; }).join("");
    return `<div class="win"><div class="cam" id="s15-cam"><div class="cam" id="s15-wide">
<svg class="over" viewBox="0 0 1920 1080"><g id="s15-all"><path class="sf" d="${pathOf(all)}"/><path class="d2" stroke-width="1" d="${pathOf(hatch(all, 8, 90))}"/></g>
<g id="s15-un"><path class="kt" d="${pathOf(unread)}"/><path class="a" stroke-width="1" d="${pathOf(hatch(unread, 8, 90))}"/></g>
<g id="s15-r0">${ribbon(1318, A.y - 14, A.y + A.h + 46, 26, "sf")}</g><g id="s15-r1">${ribbon(1352, A.y - 14, A.y + A.h + 46, 26, "sf")}</g><g id="s15-r2">${ribbon(at(4999), A.y - 14, A.y + A.h + 46, 26, "af")}</g>
<path class="a dr" id="s15-len" pathLength="100" stroke-width="3" d="M${at(4999) + 24} ${A.y + A.h + 32}H1290"/>
<g id="s15-fan"><path class="d2" stroke-width="1.5" stroke-dasharray="3 8" d="M${at(4999) - 14} ${A.y + A.h + 54}L${Z.x} ${Z.y - 6}M${at(4999) + 14} ${A.y + A.h + 54}L${Z.x + Z.n * Z.w} ${Z.y - 6}"/></g></svg>
<div class="who" id="s15-w2" style="left:${at(4999) - 62}px;top:228px">REPORT<b class="acc">4,999</b></div>
<div class="who" id="s15-w0" style="right:${1920 - 1382}px;top:228px;text-align:right">RECEIPT, BOX<b>50,000</b></div>
<div class="note not" id="s15-not">one number each, not a copy each</div>
<div class="big" id="s15-num">45,001 behind</div></div>
<div id="s15-zoom">${cells}
<svg class="over" viewBox="0 0 1920 1080"><g id="s15-k">${kettleArt(Z.x + 3.5 * Z.w - 4, Z.y + 148, 0.62, { w: 2.4, dw: 1.1 })}</g><g id="s15-rb">${ribbon(rx, Z.y - 22, Z.y + Z.h + 46, 34, "af")}</g></svg></div>
<div class="note next" id="s15-next">next for the report</div></div></div>
${billBox(billHtml("s15", { held: [["a log", "on disk"]], paid: ["you"], amounts: ["on purpose: the space"], hands: { b1: "bare", b2: "bare" }, ask: [false, true] }))}
${ctx.fig(12, "LOCAL RUN, REDIS STREAMS, 50,000 SALES")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.counter(S, "THE REPORT IS BEHIND BY", 0, 0.1);
    k.fade($(".fig"), S, 0.4);
    // the whole log unrolls
    tl.fromTo($("#s15-all"), { clipPath: "inset(-2% 100% -2% 0%)" }, { clipPath: "inset(-2% 0% -2% 0%)", duration: 1.15, ease: "power2.out" }, S - 0.04);
    // a ribbon each
    const b = w("bookmark");
    ["0", "1", "2"].forEach((i, j) => tl.fromTo($("#s15-r" + i), { clipPath: "inset(0% 0% 100% 0%)", y: -20 }, { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 0.45, ease: "power3.out" }, b - 0.2 + j * 0.16));
    k.rise($("#s15-w0"), b, { y: 10, dur: 0.4 });
    k.rise($("#s15-w2"), b + 0.2, { y: 10, dur: 0.4 });
    k.rise($("#s15-not"), w("pile") - 0.25, { y: 10, dur: 0.45 });
    // the bill: this time somebody chose to pay
    const bill = $("#s15-bill"), d = S + 0.25, p = w("pile") + 0.4;
    tl.fromTo(bill, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02, ease: "none" }, d);
    tl.fromTo(bill, { y: -800, rotation: -6 }, { y: 0, rotation: 4, duration: 0.45, ease: "power2.in" }, d);
    tl.fromTo(bill, { rotation: 4 }, { rotation: 0, duration: 1.4, ease: "elastic.out(1,0.34)", immediateRender: false }, d + 0.45);
    tl.fromTo($("#s15-b2"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none" }, p - 0.15);
    k.rise([$("#s15-p0"), $("#s15-a0")], p, { y: 12, dur: 0.4, stagger: 0.12 });
    tl.fromTo($$(".hd-b1, .hd-b2"), { y: 200, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", stagger: 0.04 }, p + 0.1);
    // close up, where the report's ribbon lies: until then the log has the middle of the frame, and
    // it moves up to make the room
    const c = w("report") - 0.15;
    tl.fromTo($("#s15-wide"), { y: 196 }, { y: 0, duration: 0.75, ease: "power3.inOut" }, c - 0.2);
    k.fade($("#s15-fan"), c + 0.45, 0.45);
    $$(".cell").forEach((x, i) => tl.fromTo(x, { opacity: 0, y: -26 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, c + 0.28 + i * 0.06));
    tl.fromTo($("#s15-k"), { opacity: 0, y: -26 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, c + 0.46);
    tl.fromTo($("#s15-rb"), { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power3.out" }, c + 0.75);
    // what that ribbon says, up while the log is still whole, and carried into the close-up
    k.rise($("#s15-next"), c + 1.0, { y: 8, dur: 0.4 });
    // just a long way behind
    const h = w("just") + 0.02;
    tl.fromTo($("#s15-un"), { clipPath: "inset(-2% 100% -2% 0%)" }, { clipPath: "inset(-2% 0% -2% 0%)", duration: 0.6, ease: "power2.out" }, h);
    k.draw([$("#s15-len")], h, 0.6, 0, "power2.out");
    k.rise($("#s15-num"), h + 0.15, { y: 18, dur: 0.4 });
    k.counter(h, "THE REPORT IS BEHIND BY", 45001, 0.5);
    k.pulseMeter(w("behind"), 1.4);
    // and the kettle is still there: in, until there is nothing else
    const z = w("kettle") - 0.12, cam = $("#s15-cam");
    tl.fromTo(cam, { scale: 1, x: 0, y: 0, transformOrigin: "822px 726px" }, { scale: 1.56, x: -40, y: -196, duration: 1.15, ease: "power3.inOut" }, z);
    tl.fromTo($("#s15-wide"), { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "none" }, z + 0.1);
    tl.fromTo($("#s15-k"), { scale: 1, transformOrigin: "50% 100%" }, { scale: 1.1, duration: 0.18, ease: "power2.out", immediateRender: false }, w("still") + 0.02);
    tl.fromTo($("#s15-k"), { scale: 1.1 }, { scale: 1, duration: 0.5, ease: "elastic.out(1,0.5)", immediateRender: false }, w("still") + 0.2);
  },
  sfx(ctx) {
    const w = ctx.word, s = ctx.seg.start;
    return [
      { name: "page", at: s + 0.1, vol: 0.26 }, { name: "page", at: s + 0.65, vol: 0.28 }, { name: "tick", at: w("bookmark"), vol: 0.24 }, { name: "page", at: w("pile") + 0.5, vol: 0.28 }, { name: "page", at: w("report") + 0.1, vol: 0.2 },
      { name: "whoosh", at: w("kettle") - 0.2, vol: 0.2 }, { name: "tick", at: w("still") + 0.05, vol: 0.28 },
    ];
  },
};
