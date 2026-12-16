// 10 · A bare name gets cut. The glass stops at the dollar sign, the value comes out of the drawer and
// lies on the table. There are no quote marks round it, so the blade falls at its space, and cp will
// be given three names, not two. Frame 12 is this picture again, with the quote marks.

import { stage, stageCss, glass, staged } from "./_stage.mjs";
import { smallCss, nameCss, cutterCss, slips, name, DRAWER_SLIP, SLIP, CUT, QUOTE } from "./_bench.mjs";

export default {
  id: "10",
  css: `${stageCss("#s10")}${smallCss("#s10")}${nameCss("#s10")}${cutterCss("#s10")}
#s10 .zsh { left: 134px; top: 474px; }
#s10 #s10-wl-bare { color: var(--link); }
#s10 .blank { position: absolute; left: ${CUT - 11}px; top: ${SLIP.top + 5}px; width: 22px; height: ${SLIP.h - 10}px; box-sizing: border-box; border: 2px solid var(--link); border-radius: 3px; background: repeating-linear-gradient(-45deg, color-mix(in oklab, var(--link) 45%, transparent) 0 1.6px, transparent 1.6px 6px), var(--surface); }
#s10 .bare { left: 962px; top: 596px; line-height: 1; }
#s10 .slit { position: absolute; left: calc(50% - 50px); top: -5px; bottom: -5px; width: 8px; box-sizing: border-box; background: var(--bg); border: solid var(--link); border-width: 0 2.4px; }`,
  html(ctx) {
    const gap = (x) => { const y = SLIP.top + 4, w = QUOTE.w, h = SLIP.h - 8; let d = ""; for (const [x1, y1, x2, y2] of [[x, y, x + w, y], [x + w, y, x + w, y + h], [x + w, y + h, x, y + h], [x, y + h, x, y]]) { const L = Math.hypot(x2 - x1, y2 - y1), n = Math.round(L / 11); for (let i = 0; i < n; i++) d += `M${(x1 + ((x2 - x1) * (i + 0.2)) / n).toFixed(1)} ${(y1 + ((y2 - y1) * (i + 0.2)) / n).toFixed(1)}L${(x1 + ((x2 - x1) * (i + 0.8)) / n).toFixed(1)} ${(y1 + ((y2 - y1) * (i + 0.8)) / n).toFixed(1)}`; } return d; };
    return `${ctx.fig(6, "BASH · THE SECOND READING, WORD BY WORD")}
${stage(ctx, "s10", { words: ["cp", "bare", "quoted", "echo", "saved"], labels: { bare: "two words" }, frame: true, soft: [16, 21, 26], patch: [["bare", 3, 7, `my notes.txt<u class="slit" id="s10-slit"></u>`, 22]] })}
<div class="small zsh" id="s10-zsh">IN ZSH, WHICH NEW MACS<br>OPEN WITH, THIS LINE WORKS</div>
<div class="blank" id="s10-blk"></div>
<div class="pw" id="s10-cu">${ctx.plate("cutter")}</div>
<div class="well"><div class="slip" id="s10-up" style="left:${DRAWER_SLIP.x - 110}px;top:${DRAWER_SLIP.y - 500}px"><span>my notes.txt</span></div></div>
<div class="pw" id="s10-dr">${ctx.plate("drawer")}</div>
<div class="pw" id="s10-pr">${ctx.plate("press")}</div>
<div class="st" id="s10-st">NOT STARTED</div>
${slips("s10", { halves: true })}
<svg class="ov"><path id="s10-g0" pathLength="100" stroke="var(--link)" stroke-width="2.6" d="${gap(QUOTE.l)}"/><path id="s10-g1" pathLength="100" stroke="var(--link)" stroke-width="2.6" d="${gap(QUOTE.r)}"/></svg>
<div class="say bare" id="s10-bare">no quote marks</div>
${name("s10-n1", 1, "my")}${name("s10-n2", 2, "notes.txt")}
${glass("s10", { n: 2 })}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    const cu = own("cu").querySelector(".plate-svg"), pr = own("pr").querySelector(".plate-svg");
    const dr = own("dr").querySelector(".plate-svg"), blade = cu.querySelector(".K-blade"), r3 = pr.querySelector(".K-r3");
    for (const g of ["guard", "guard-post", "guard-ext"]) cu.querySelector(".K-" + g).style.display = "none";
    G.start(1);
    G.go(3, w("Dollar") - 0.2, 0.5);
    G.go(8, w("file") + 0.1, 0.6); // over the word; the value goes where it was
    k.drawPlate(cu, S - 0.1, 2.2, { mainSpread: 0.2, detSpread: 0.25 });
    k.drawPlate(dr, S - 0.1, 2, { lbl: 0.4, mainSpread: 0.2, detSpread: 0.25 });
    tl.fromTo(blade, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.6);
    // out of the drawer, on to the table
    const t0 = w("becomes") - 0.25;
    tl.fromTo(own("up"), { y: 110 }, { y: 0, duration: 0.45, ease: "power3.out" }, t0);
    tl.fromTo(own("up"), { opacity: 1 }, { opacity: 0, duration: 0.01, ease: "none", immediateRender: false }, t0 + 0.5);
    tl.fromTo(own("slip"), { x: 150 - 782, y: 553 - 690, opacity: 0 }, { x: 150 - 782, y: 553 - 690, opacity: 1, duration: 0.01, ease: "none" }, t0 + 0.49);
    tl.fromTo(own("slip"), { x: 150 - 782, y: 553 - 690 }, { x: 0, y: 0, duration: 0.65, ease: "power3.inOut", immediateRender: false }, t0 + 0.52);
    G.patch("bare", w("notes") + 0.1);
    tl.fromTo(own("slit"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    // nothing on either side of it
    k.draw([own("g0"), own("g1")], w("bare") - 0.05, 0.5, 0.2);
    G.in(own("bare"), w("no") - 0.1, { y: 10, dur: 0.4 });
    G.in(own("zsh"), w("this") - 0.1, { y: 10, dur: 0.45 });
    // the cut, at the space
    const c = w("cuts") + 0.02;
    tl.fromTo(blade, { y: 0 }, { y: -10, duration: 0.2, ease: "power2.out", immediateRender: false }, c - 0.26);
    tl.fromTo(blade, { y: -10 }, { y: 172, duration: 0.16, ease: "power3.in", immediateRender: false }, c - 0.05);
    tl.fromTo([own("ha"), own("hb")], { opacity: 0 }, { opacity: 1, duration: 0.01, ease: "none" }, c + 0.1);
    tl.fromTo(own("slip"), { opacity: 1 }, { opacity: 0, duration: 0.01, ease: "none", immediateRender: false }, c + 0.1);
    tl.fromTo(own("ha"), { x: 0 }, { x: -16, duration: 0.3, ease: "power3.out" }, c + 0.11);
    tl.fromTo(own("hb"), { x: 0 }, { x: 16, duration: 0.3, ease: "power3.out" }, c + 0.11);
    tl.fromTo(own("slit"), { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", immediateRender: false }, c + 0.11);
    tl.fromTo([own("g0"), own("g1")], { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, c);
    // the space itself is thrown away
    const f = w("space");
    tl.fromTo(own("blk"), { opacity: 0 }, { opacity: 1, duration: 0.01, ease: "none" }, c + 0.2);
    tl.fromTo(blade, { y: 172 }, { y: 0, duration: 0.6, ease: "power2.inOut", immediateRender: false }, f - 0.45);
    tl.fromTo(own("blk"), { y: 0, rotation: 0 }, { y: 150, rotation: 24, duration: 0.55, ease: "power2.in" }, f + 0.05);
    tl.fromTo(own("blk"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, f + 0.45);
    // one word is two: two names, two shelves, and a third shelf for the word still to come
    const n = w("now") - 0.1;
    tl.fromTo(own("bare"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, n - 0.45);
    G.in(own("wl-bare"), w("One", 1) - 0.05, { y: 6, dur: 0.4 });
    G.go(9, w("One", 1) + 0.1, 0.45);
    tl.fromTo([own("ha"), own("hb")], { opacity: 1 }, { opacity: 0, duration: 0.01, ease: "none", immediateRender: false }, n);
    const fly = (id, x, y, t) => {
      tl.fromTo(own(id), { opacity: 0 }, { opacity: 1, duration: 0.01, ease: "none" }, t);
      tl.fromTo(own(id), { x, y, scale: 1.4, transformOrigin: "0 0" }, { x: 0, y: 0, scale: 1, duration: 0.6, ease: "power3.inOut" }, t);
    };
    fly("n1", 766 - 1318, 690 - 571, n);
    fly("n2", 885 - 1318, 690 - 643, n);
    tl.fromTo(r3, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("two") + 0.1);
    k.draw(Array.from(r3.querySelectorAll("rect,line")), w("two") + 0.05, 0.5, 0.1);
    k.counter(w("two") + 0.05, "NAMES FOR CP", 3, 0.5);
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("becomes") + 0.2, vol: 0.16 },
      { name: "seal", at: ctx.word("cuts") + 0.1, vol: 0.3 },
      { name: "tick", at: ctx.word("two") + 0.1, vol: 0.26 },
    ];
  },
};
