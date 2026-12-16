// 09 · The second witness: ask the bill. The same job, tried four times by the same agent. Four
// receipts on one scale, as long as what each try cost (lab/out.txt: 2.97, 4.27, 3.11 and 3.68
// cents). The longest one is the try that went wrong.

import { typeCss, inkCss } from "./_shop.mjs";
import { withKit } from "./_motion.mjs";
import { SLOT } from "../../assets/plates/src/printer.mjs";

const PX = 118; // pixels for a cent
const TRY = [[29516, 465, 2.97, 1], [48072, 781, 4.27, 0], [34154, 606, 3.11, 1], [40483, 617, 3.68, 1]];
const n = (v) => v.toLocaleString("en-US");
const zig = (w, h) => `polygon(0 0, 100% 0, ${Array.from({ length: 25 }, (_, i) => `${((24 - i) / 24) * 100}% ${i % 2 ? h - 8 : h}px`).join(", ")})`;

export default {
  id: "09",
  css: `${inkCss("#s09")}${typeCss("#s09")}
#s09 .sp { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; }
#s09 .ask { left: 118px; top: 212px; font-size: 84px; }
#s09 .q { left: 122px; top: 310px; font-size: 36px; white-space: nowrap; }
#s09 .same { left: 122px; top: 424px; width: 400px; font-size: 32px; }
#s09 .sl { position: absolute; top: ${SLOT.y - 5}px; width: ${SLOT.w}px; overflow: hidden; }
#s09 .pp { position: absolute; left: 0; top: 0; width: 100%; background: color-mix(in oklab, var(--ink) 13%, var(--bg)); color: var(--ink); }
#s09 .pp .ed { position: absolute; inset: 0; border-left: 1.6px solid var(--line); border-right: 1.6px solid var(--line); }
#s09 .pp .rw { position: absolute; left: 18px; right: 18px; display: flex; justify-content: space-between; font: 500 18.5px/1 "JetBrains Mono", monospace; color: var(--ink2); }
#s09 .pp .tt { transform-origin: 50% 80%; position: absolute; left: 18px; right: 18px; bottom: 22px; border-top: 1.6px dashed var(--con); padding-top: 14px; text-align: center; font: var(--display-w) 66px/1 var(--display); white-space: nowrap; }
#s09 .pp .mk { position: absolute; left: 0; right: 0; text-align: center; }
#s09 .pp svg { width: 92px; height: 92px; overflow: visible; fill: none; stroke-width: 8; stroke-linecap: round; stroke-linejoin: round; }
#s09 .pp svg path { stroke-dasharray: 100 110; }
#s09 .ok svg { stroke: var(--link); } #s09 .no svg { stroke: var(--ink); }
#s09 .ax path { stroke: var(--ink2); stroke-width: 1.8; } #s09 .ax .g { stroke: var(--con); stroke-width: 1.2; }
#s09 .ce { position: absolute; left: 520px; width: 66px; text-align: right; font: 500 18px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s09 .most { stroke: var(--ink); stroke-width: 3; }
#s09 .mo { left: 122px; top: 800px; font-size: 38px; color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    const y0 = SLOT.y, paper = ([r, o, c, ok], i) => {
      const h = Math.round(c * PX);
      return `<div class="sl" style="left:${SLOT.x[i] - SLOT.w / 2}px;height:${h + 5}px"><div class="pp ${ok ? "ok" : "no"}" id="s09-p${i}" style="height:${h + 5}px;clip-path:${zig(SLOT.w, h + 5)}"><div class="ed"></div><div class="rw" style="top:30px"><span>read</span><span>${n(r)}</span></div><div class="rw" style="top:60px"><span>wrote</span><span>${n(o)}</span></div><div class="mk" style="top:${Math.round((h - 116 + 92 - 92) / 2) + 2}px"><svg viewBox="0 0 100 100">${ok ? `<path pathLength="100" d="M18,54L41,78L84,24"/>` : `<path pathLength="100" d="M24,24L76,76"/><path pathLength="100" d="M76,24L24,76"/>`}</svg></div><div class="tt"><span id="s09-c${i}">${c.toFixed(2)}¢</span></div></div></div>`;
    };
    const ticks = [1, 2, 3, 4].map((c) => `<path class="g" pathLength="100" d="M600,${y0 + c * PX}H1766"/><path pathLength="100" d="M592,${y0 + c * PX}H608"/>`).join("");
    return `${ctx.fig(6, "GPT-4.1, 5 JUNE 2025: THE SAME JOB, FOUR TRIES, THE RUN'S OWN COSTS")}
<div class="ttl ask" id="s09-ask">Ask the bill</div>
<div class="note q" id="s09-q">would it have told us?</div>
<svg class="ink ax" viewBox="0 0 1920 1080"><path pathLength="100" d="M600,${y0 + 8}V${y0 + 4.42 * PX}"/>${ticks}</svg>
${[1, 2, 3, 4].map((c) => `<div class="ce" style="top:${y0 + c * PX - 9}px">${c}¢</div>`).join("")}
${TRY.map(paper).join("")}
<div class="sp">${ctx.plate("printer")}</div>
<svg class="ink" viewBox="0 0 1920 1080"><path class="most" id="s09-most" pathLength="100" d="M${SLOT.x[1] - SLOT.w / 2 - 8},${y0 + 4.27 * PX}H520"/></svg>
<div class="note mo" id="s09-mo">the try we just saw</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.fade($(".fig"), S + 0.1, 0.5);
    k.rise($("#s09-ask"), S + 0.2, { y: 22, dur: 0.6 });
    k.rise($("#s09-q"), S + 0.6, { y: 12, dur: 0.5 });
    k.drawPlate($(".plate-printer"), S, 2.4, { mainSpread: 0.3, detSpread: 0.3, lbl: 0.8, lblSpan: 0.4 });
    k.draw($$(".ax path"), S + 1.0, 0.8, 0.5);
    k.fade($$(".ce"), S + 1.5, 0.4);
    // the receipts come out
    const at = [w("ran") - 0.1, w("this") + 0.1, w("job") + 0.2, w("four") + 0.05];
    [0, 1, 2, 3].forEach((i) => {
      const p = $("#s09-p" + i), h = p.offsetHeight;
      tl.fromTo(p, { y: -h }, { y: 0, duration: 0.55 + h / 900, ease: "steps(" + Math.round(h / 14) + ")" }, at[i]);
      k.draw(Array.from(p.querySelectorAll("svg path")), [w("three") - 0.1, w("wrong") - 0.1, w("tries") - 0.05, w("got") - 0.05][i], 0.35, 0.3);
    });
    // the badge says what the four used, from here to the end: it arrives with the fourth receipt
    tl.fromTo(document.querySelector("#hud-meter"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, w("times") + 0.45);
    // three or four cents each
    const c = w("three", 1);
    [0, 2, 3].forEach((i, j) => tl.fromTo($("#s09-c" + i).parentElement, { color: "var(--ink)" }, { color: "var(--link)", duration: 0.25, ease: "none" }, c - 0.05 + j * 0.28));
    k.draw([$("#s09-most")], w("cost") - 0.05, 0.5, 0);
    k.rise($("#s09-mo"), w("one") - 0.1, { y: 10, dur: 0.45 });
    tl.fromTo($("#s09-c1").parentElement, { scale: 1 }, { scale: 1.16, duration: 0.4, ease: "back.out(2.2)" }, w("most") - 0.15);
  }),
  sfx(ctx) {
    const a = [ctx.word("ran") - 0.1, ctx.word("job") + 0.2];
    return [
      { name: "keys", at: a[0], vol: 0.14 }, { name: "keys", at: a[1], vol: 0.12 },
      { name: "tick", at: ctx.word("wrong"), vol: 0.26 },
    ];
  },
};
