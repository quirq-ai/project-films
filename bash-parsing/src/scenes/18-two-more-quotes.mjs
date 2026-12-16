// 18 · Two more quote marks. The line opens by one piece on each side of $file and the quote marks
// drop in. Then the second reading again, with the same drawer, the same value and the same blade:
// it stops, as it did in 12, the press gets two names, and the empty place of frame 01 is filled.

import { stage, stageCss, glass, staged } from "./_stage.mjs";
import { smallCss, nameCss, cutterCss, slips, name, DRAWER_SLIP } from "./_bench.mjs";

export default {
  id: "18",
  css: `${stageCss("#s18")}${smallCss("#s18")}${nameCss("#s18")}${cutterCss("#s18")}
#s18 #s18-patch-whole { margin-left: 34px; } /* the line is open by one place when it comes */
#s18 .bare { left: 962px; top: 596px; line-height: 1; }
#s18 .plate-files .K { color: var(--ink); }
#s18 .plate-files .K-copy { color: var(--link); }
#s18 .fcap { position: absolute; top: 812px; transform: translateX(-50%); font: 600 30px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s18 .fcap.cpy { color: var(--link); }
#s18 .said { position: absolute; left: 594px; top: 690px; font: 600 34px/1 "JetBrains Mono", monospace; color: var(--link); }`,
  html(ctx) {
    return `${ctx.fig(13, "BASH · THE SAME LINE, TWO QUOTE MARKS MORE")}
${stage(ctx, "s18", { words: [], soft: [16, 21, 26], opens: true, patch: [["bare", 3, 7, "my notes.txt", 22], ["whole", 10, 31, "16 Dec my notes.txt", 34]] })}
<div class="pw" id="s18-cu">${ctx.plate("cutter")}</div>
<div class="well"><div class="slip" id="s18-up" style="left:${DRAWER_SLIP.x - 110}px;top:${DRAWER_SLIP.y - 500}px"><span>my notes.txt</span></div></div>
<div class="pw" id="s18-dr">${ctx.plate("drawer")}</div>
<div class="pw" id="s18-pr">${ctx.plate("press")}</div>
<div class="st" id="s18-st">NOT STARTED</div><div class="st" id="s18-ru">DONE</div>
${slips("s18", { quotes: true })}
<div class="say bare" id="s18-bare">quote marks</div>
${name("s18-n1", 1, "my notes.txt")}${name("s18-n2", 2, "16 Dec my notes.txt")}
<div class="pw" id="s18-fi">${ctx.plate("files")}</div>
<div class="fcap" id="s18-cap1" style="left:450px">my notes.txt</div><div class="fcap cpy" id="s18-cap2" style="left:900px">16 Dec my notes.txt</div>
<svg class="ov"><path id="s18-ar" pathLength="100" stroke="var(--link)" stroke-width="3" d="M546 736H800M786 724L800 736L786 748"/></svg>
<div class="said" id="s18-sv">saved</div>
${glass("s18", { n: 2, opens: true })}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    const cu = own("cu").querySelector(".plate-svg"), dr = own("dr").querySelector(".plate-svg"), pr = own("pr").querySelector(".plate-svg"), fi = own("fi").querySelector(".plate-svg");
    const blade = cu.querySelector(".K-blade"), g = (x) => Array.from(cu.querySelectorAll(".K-" + x + " path"));
    cu.querySelector(".K-guard-ext").style.display = "none";
    pr.querySelector(".K-r3").style.display = "none";
    for (const x of ["place", "folder"]) fi.querySelector(".K-" + x).style.display = "none";
    const off = (els, t, d = 0.3) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, t);
    G.start(1, { hidden: true });
    // the workbench is drawn while the line is looked at once more
    k.drawPlate(cu, S + 0.1, 2.4, { mainSpread: 0.2, detSpread: 0.25 });
    k.drawPlate(dr, S + 0.1, 2.2, { lbl: 0.4, mainSpread: 0.2, detSpread: 0.25 });
    k.drawPlate(pr, S + 0.1, 2.4, { lbl: 0.5, mainSpread: 0.2, detSpread: 0.25 });
    tl.fromTo([blade, pr.querySelector(".K-bar")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.8);
    tl.fromTo(own("st"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.9);
    // two more quote marks
    tl.fromTo([own("qa"), own("qb")], { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    G.openUp(w("two") - 0.15, 0.5);
    tl.fromTo(own("qa"), { opacity: 0, y: -70 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.in", immediateRender: false }, w("quote") - 0.34);
    tl.fromTo(own("qb"), { opacity: 0, y: -70 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.in", immediateRender: false }, w("marks") - 0.34);
    // the second reading
    G.show(w("enough"), 0.3);
    G.go(3, w("enough") + 0.35, 0.45);
    const t0 = w("The") - 0.35;
    tl.fromTo(own("up"), { y: 110 }, { y: 0, duration: 0.4, ease: "power3.out" }, t0);
    off([own("up")], t0 + 0.44, 0.01);
    tl.fromTo(own("slip"), { x: 150 - 782, y: 553 - 690, opacity: 0 }, { x: 150 - 782, y: 553 - 690, opacity: 1, duration: 0.01, ease: "none" }, t0 + 0.43);
    tl.fromTo(own("slip"), { x: 150 - 782, y: 553 - 690 }, { x: 0, y: 0, duration: 0.55, ease: "power3.inOut", immediateRender: false }, t0 + 0.46);
    G.patch("bare", t0 + 0.85);
    G.go(9, t0 + 0.6, 0.6);
    const q = t0 + 0.85;
    tl.fromTo(own("ql"), { opacity: 0, x: -34, y: -46 }, { opacity: 1, x: 0, y: 0, duration: 0.3, ease: "power3.out" }, q);
    tl.fromTo(own("qr"), { opacity: 0, x: 34, y: -46 }, { opacity: 1, x: 0, y: 0, duration: 0.3, ease: "power3.out" }, q + 0.06);
    G.in(own("bare"), q + 0.05, { y: 10, dur: 0.35 });
    k.draw(g("guard-post").concat(g("guard")), q + 0.15, 0.4, 0.1);
    const c = w("name") + 0.02;
    tl.fromTo(blade, { y: 0 }, { y: -10, duration: 0.2, ease: "power2.out", immediateRender: false }, c - 0.26);
    tl.fromTo(blade, { y: -10 }, { y: 71, duration: 0.13, ease: "power3.in", immediateRender: false }, c - 0.05);
    tl.fromTo(blade, { y: 71 }, { y: 54, duration: 0.14, ease: "power2.out", immediateRender: false }, c + 0.08);
    tl.fromTo(blade, { y: 54 }, { y: 71, duration: 0.16, ease: "power2.in", immediateRender: false }, c + 0.22);
    tl.fromTo(blade, { y: 71 }, { y: 0, duration: 0.5, ease: "power2.inOut", immediateRender: false }, w("whole") + 0.15);
    // cp gets two names
    const f = w("gets") - 0.25;
    off([own("bare")], f - 0.15, 0.2);
    off([own("ql"), own("qr"), own("slip")], f, 0.01);
    tl.fromTo(own("n1"), { x: 782 - 1318, y: 690 - 571, scale: 1.4, transformOrigin: "0 0" }, { x: 0, y: 0, scale: 1, duration: 0.55, ease: "power3.inOut" }, f);
    tl.fromTo(own("n1"), { opacity: 0 }, { opacity: 1, duration: 0.01, ease: "none" }, f);
    off([cu.querySelector(".K-guard"), cu.querySelector(".K-guard-post")], f, 0.15);
    G.patch("whole", w("two", 1) + 0.1);
    G.in(own("n2"), w("names") - 0.05, { y: 14, dur: 0.4 });
    G.go(32, f, 0.9);
    k.counter(w("two", 1) + 0.05, "NAMES FOR CP", 2, 0.5);
    // the empty place of the first frame is filled
    const s = w("copy") - 0.5;
    off([own("cu"), own("dr")], s, 0.35);
    tl.fromTo(own("st"), { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, s + 0.2);
    tl.fromTo(own("ru"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, s + 0.28);
    tl.fromTo([own("fi"), own("cap1")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, s + 0.25);
    k.draw([own("ar")], w("copy"), 0.5, 0);
    tl.fromTo([fi.querySelector(".K-copy"), own("cap2")], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, w("is") - 0.1);
    k.pop(own("sv"), w("saved") - 0.02, { from: 0.6, dur: 0.4 });
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("two") - 0.1, vol: 0.16 },
      { name: "tick", at: ctx.word("quote") + 0.04, vol: 0.26 },
      { name: "tick", at: ctx.word("marks") + 0.04, vol: 0.26 },
      { name: "lock", at: ctx.word("name") + 0.06, vol: 0.34 },
      { name: "bell", at: ctx.word("saved"), vol: 0.2 },
    ];
  },
};
