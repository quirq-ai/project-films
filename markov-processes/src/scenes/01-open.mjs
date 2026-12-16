// 01  How much of the past do you need?  Someone reads the tiger page. You guess what comes next
// and only then notice what you did not ask: the pages before it, strung on a ribbon.
import { kitCss } from "./_kit.mjs";
import { RIBBON, arrowSvg, nextPage, openCss, pastPages, pointer, ribbon, tigerPage } from "./_open.mjs";

export default {
  id: "01",
  css: `${kitCss("#s01")}${openCss("#s01")}
#s01-cat path, #s01-cat circle, #s01-cat ellipse { stroke-dasharray: 100 110; }
#s01 .pg.solid { border-style: solid; border-color: var(--ink2); background: var(--surface); }
#s01-guess { left: 1335px; width: 290px; top: 632px; text-align: center; }
`,
  html: () => `<div class="cam" id="s01-cam">
  <svg class="ov">${ribbon({ id: "s01-r", d: RIBBON, W: 30 })}${ribbon({ id: "s01-l", d: RIBBON, W: 30, cls: "lit" })}${arrowSvg("s01-ar")}</svg>
  ${pastPages("s01")}${nextPage("s01")}<div class="it" id="s01-guess">a good guess</div>${tigerPage("s01", { draw: true })}
  <svg class="ov"><g id="s01-cp">${pointer({ id: "s01-c", s: 1.9 })}</g></svg>
</div>
<div class="ttl" id="s01-t"><span id="s01-t1">How much of the past</span> <span id="s01-t2">do you need?</span></div>`,
  motion(tl, S, T, k, seg, el) {
    const w = (x, n) => k.word(seg, x, n), $ = (q) => el.querySelector(q), $$ = (q) => [...el.querySelectorAll(q)];
    // close on the open page, over to the next one, then back until the past is in the picture
    const cam = $("#s01-cam"), A = { x: -517, y: -145, scale: 1.42 }, A2 = { x: -496, y: -136, scale: 1.4 }, B = { x: -690, y: -116, scale: 1.33 }, B2 = { x: -679, y: -111, scale: 1.32 }, C = { x: 0, y: 0, scale: 1 };
    const over = w("What") - 0.45, back = w("never") - 0.35;
    tl.fromTo(cam, A, { ...A2, duration: over - S, ease: "none" }, S);
    tl.fromTo(cam, A2, { ...B, duration: 0.95, ease: "power3.inOut", immediateRender: false }, over);
    tl.fromTo(cam, B, { ...B2, duration: back - over - 0.95, ease: "none", immediateRender: false }, over + 0.95);
    tl.fromTo(cam, B2, { ...C, duration: 1.5, ease: "power3.inOut", immediateRender: false }, back);
    // the page, engraved
    tl.fromTo($("#s01-tiger"), { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s01-ru"), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "expo.inOut" }, S + 0.3);
    const cat = $("#s01-cat"), line = [...cat.querySelectorAll(".m, .d")], cut = [...cat.querySelectorAll(".k")], fill = [...cat.querySelectorAll(".w, .lt, .pc, .eye")];
    k.draw(line, S + 0.25, 0.8, 1.1);
    tl.fromTo(fill, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "none" }, S + 0.9);
    tl.fromTo(cut, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 1.1 / cut.length }, S + 0.75);
    tl.fromTo([...cat.querySelectorAll(".pu, .gl")], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, S + 0.95);
    k.fade($("#s01-name"), S + 0.25, 0.4);
    k.fade($("#s01-fw"), w("Wikipedia") - 0.15, 0.4);
    // the reader, and where they might go
    tl.fromTo($("#s01-cp"), { x: 1236, y: 690 }, { x: 1168, y: 604, duration: 0.9, ease: "power2.out" }, S + 0.8);
    k.fade($("#s01-c"), S + 0.8, 0.3);
    tl.fromTo($("#s01-cp"), { x: 1168, y: 604 }, { x: 1250, y: 478, duration: 0.8, ease: "power2.inOut", immediateRender: false }, w("What"));
    tl.fromTo($("#s01-next"), { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, w("What") - 0.1);
    k.draw($$("#s01-ar"), w("will"), 0.5, 0);
    // the guess
    const g = w("lions");
    tl.fromTo($("#s01-nq"), { opacity: 0.55 }, { opacity: 0, duration: 0.25, ease: "none" }, g - 0.2);
    k.fade($("#s01-lion"), g - 0.1, 0.45);
    k.rise($("#s01-guess"), g + 0.15, { y: 10, dur: 0.4 });
    // what you never asked
    const p = w("asked") - 0.15;
    tl.fromTo($("#s01-r-m"), { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: 1.5, ease: "power1.inOut" }, p);
    $$(".solid").forEach((e, i) => tl.fromTo(e, { opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.6)" }, p + 0.3 + i * 0.42));
    // how much of it?
    k.fade($("#s01-t1"), w("how") - 0.1, 0.35);
    k.fade($("#s01-t2"), w("do") - 0.05, 0.35);
    const h = w("how");
    [[101, 60, 0.05], [60, 27, 0.62], [27, 0, 1.2]].forEach(([a, b, d], i) => tl.fromTo($("#s01-l-m"), { strokeDashoffset: a }, { strokeDashoffset: b, duration: 0.5, ease: "power2.inOut", immediateRender: i === 0 }, h + d));
    tl.fromTo($("#s01-l-m"), { strokeDashoffset: 0 }, { strokeDashoffset: 101, duration: 1.0, ease: "power2.inOut", immediateRender: false }, w("comes") - 0.2);
  },
  sfx: (ctx) => [
    { name: "pencil", at: ctx.seg.start + 0.25, vol: 0.2 },
    { name: "page", at: ctx.word("What") - 0.1, vol: 0.2 },
    { name: "tick", at: ctx.word("lions"), vol: 0.25 },
    { name: "page", at: ctx.word("asked") + 0.1, vol: 0.24 },
    { name: "page", at: ctx.word("asked") + 0.6, vol: 0.2 },
  ],
};
