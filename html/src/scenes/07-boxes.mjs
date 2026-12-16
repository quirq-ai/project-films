// 07 · Tags open boxes inside boxes. Line 9 of the file, which has nothing wrong in it: its two tags,
// their angle brackets, and the box they open and close around the words. Then the view pulls back:
// the box is one of the fifteen on the tray plate, inside a form, inside the body, inside the page.

import { PL, box, keyedCss } from "./_mount.mjs";
import { BOXES } from "../../assets/plates/src/tray-geo.mjs";

const FS = 88, CW = FS * 0.6, N = 26, X0 = 960 - (N * CW) / 2, TY = 438;
const B = BOXES.find((b) => b[0] === "button");
const END = { x: PL.x + B[2] * PL.s, y: PL.y + B[3] * PL.s, w: B[4] * PL.s, h: B[5] * PL.s };
const BW = 9 * CW + 34, K = END.w / BW, BH = END.h / K, BX = X0 + 8 * CW - 17, BY = TY + 56 - BH / 2;

export default {
  id: "07",
  css: `
#s07 .pw { position: absolute; ${box(PL)}; }
${keyedCss("#s07", ["button", "form", "body", "html"])}
#s07 .plate-svg .K-button text { fill: var(--ink); }
#s07 .ln { position: absolute; top: ${TY}px; font: 500 ${FS}px/112px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s07 .ln.tag { color: var(--link); }
#s07 .bx { position: absolute; left: ${BX}px; top: ${BY}px; width: ${BW}px; height: ${BH}px; transform-origin: 0 0; }
#s07 .bx svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; fill: none; stroke: var(--link); stroke-width: 6; stroke-linejoin: round; }
#s07 .bx path { stroke-dasharray: 100 110; }
#s07 .bx .fl { position: absolute; inset: 0; background: color-mix(in oklab, var(--link) 9%, transparent); border-radius: 8px; }
#s07 .lb { position: absolute; font: 500 23px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--ink2); white-space: nowrap; }
#s07 .lb.a { color: var(--link); }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    const w = BW, h = BH;
    return `${ctx.fig(ctx.seg.fig, "KETTLE.HTML, LINE 9, THEN ALL OF IT")}
<div class="pw" id="s07-pw">${ctx.plate("tray")}</div>
<div class="bx" id="s07-bx" data-x="${(END.x - BX).toFixed(2)}" data-y="${(END.y - BY).toFixed(2)}" data-k="${K.toFixed(5)}"><div class="fl" id="s07-fl"></div><svg viewBox="0 0 ${w} ${h}"><path ${p} id="s07-op" d="M0 ${h / 2}V8Q0 0 8 0H${w}"/><path ${p} id="s07-oq" d="M0 ${h / 2}V${h - 8}Q0 ${h} 8 ${h}H${w}"/><path ${p} id="s07-cl" d="M${w} 0V${h}"/></svg></div>
<div class="ln tag" id="s07-t1" style="left:${X0}px">&lt;<span class="wd">button</span>&gt;</div><div class="ln" id="s07-tx" style="left:${X0 + 8 * CW}px"><span class="wd">Notify me</span></div><div class="ln tag" id="s07-t2" style="left:${X0 + 17 * CW}px">&lt;<span class="wd">/button</span>&gt;</div>
<div class="lb" id="s07-l1" style="left:${X0 + 4 * CW - 100}px;width:200px;text-align:center;top:${TY - 60}px"><span id="s07-l1i">TAG</span></div><div class="lb" id="s07-l2" style="left:${X0 + 21.5 * CW - 100}px;width:200px;text-align:center;top:${TY - 60}px"><span id="s07-l2i">TAG</span></div>
<div class="lb a" id="s07-l3" style="left:${X0 + 4 * CW - 30}px;top:${TY + 142}px;transform:translateX(-50%)"><span id="s07-l3i">OPENS</span></div><div class="lb a" id="s07-l4" style="left:${X0 + 21.5 * CW + 30}px;top:${TY + 142}px;transform:translateX(-50%)"><span id="s07-l4i">CLOSES</span></div>
<div class="lb" id="s07-be" style="left:960px;top:${BY + BH + 50}px;transform:translateX(-50%)"><span id="s07-bei">BOX = ELEMENT</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const out = (els, at, d = 0.35) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    tl.fromTo([$("#s07-t1"), $("#s07-tx"), $("#s07-t2")], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", stagger: 0.1 }, S + 0.1);
    k.rise([$("#s07-l1i"), $("#s07-l2i")], w("tags") - 0.1, { y: 10, dur: 0.4, stagger: 0.12 });
    // the angle brackets: for a moment nothing else is at full strength
    const rest = el.querySelectorAll(".wd"), dim = (from, to, at, d) => tl.fromTo(rest, { opacity: from }, { opacity: to, duration: d, ease: "none", immediateRender: false }, at);
    dim(1, 0.32, w("angle") - 0.15, 0.35);
    // a box, opened and closed
    const o = w("opens") - 0.1;
    dim(0.32, 1, o - 0.2, 0.3);
    // the two tags make room for it, so that no edge of the box crosses a bracket
    tl.fromTo([$("#s07-t1"), $("#s07-l1")], { x: 0 }, { x: -30, duration: 0.45, ease: "power3.out" }, o);
    tl.fromTo([$("#s07-t2"), $("#s07-l2")], { x: 0 }, { x: 30, duration: 0.45, ease: "power3.out" }, o);
    k.rise($("#s07-l3i"), o, { y: -10, dur: 0.4 });
    k.draw([$("#s07-op"), $("#s07-oq")], o + 0.05, 0.75, 0);
    tl.fromTo($("#s07-fl"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, o + 0.4);
    k.rise($("#s07-bei"), w("box") + 0.05, { y: 10, dur: 0.4 });
    const c = w("closes") - 0.1;
    k.rise($("#s07-l4i"), c, { y: -10, dur: 0.4 });
    k.draw([$("#s07-cl")], c + 0.05, 0.35, 0);
    // pull back: the box takes its place among the fifteen
    const g = w("and") - 0.05, bx = $("#s07-bx");
    out([$("#s07-t1"), $("#s07-t2"), $("#s07-l1"), $("#s07-l2"), $("#s07-l3"), $("#s07-l4"), $("#s07-be"), $("#s07-tx")], g, 0.25);
    tl.fromTo($("#s07-bx"), { x: 0, y: 0, scale: 1 }, { x: +bx.dataset.x, y: +bx.dataset.y, scale: +bx.dataset.k, duration: 0.75, ease: "power3.inOut" }, g + 0.02);
    k.drawPlate($("#s07-pw"), g - 0.3, 2.2, { mainSpread: 0.26, detSpread: 0.3, lbl: 0.8, lblSpan: 0.5 });
    const key = (n) => Array.from(el.querySelectorAll(".K-" + n + " rect"));
    const bt = el.querySelectorAll(".K-button text");
    tl.fromTo(bt, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, g + 0.7);
    k.draw(key("button"), g + 0.6, 0.3, 0);
    out([$("#s07-bx")], g + 0.85, 0.2);
    const i = w("sit") + 0.05;
    k.draw(key("form"), i, 0.45, 0);
    k.draw(key("body"), w("inside") + 0.05, 0.5, 0);
    k.draw(key("html"), w("boxes", 1) - 0.1, 0.6, 0);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("opens"), vol: 0.16 },
      { name: "tick", at: ctx.word("closes"), vol: 0.2 },
      { name: "whoosh", at: ctx.word("and"), vol: 0.14 },
      { name: "pencil", at: ctx.word("and") + 0.1, vol: 0.16 },
    ];
  },
};
