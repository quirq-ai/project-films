// 12 · In quotes, it stays whole. Frame 10 again: the same drawer, the same value, the same place
// under the same blade. The one difference is the two quote marks, and the blade stops on them.

import { stage, stageCss, glass, staged } from "./_stage.mjs";
import { smallCss, nameCss, cutterCss, slips, name, DRAWER_SLIP, SLIP, QUOTE } from "./_bench.mjs";

export default {
  id: "12",
  css: `${stageCss("#s12")}${smallCss("#s12")}${nameCss("#s12")}${cutterCss("#s12")}
#s12 .bare { left: 962px; top: 596px; line-height: 1; }
#s12 #s12-wl-quoted { color: var(--link); }
#s12 .slit { position: absolute; left: calc(50% - 50px); top: -5px; bottom: -5px; width: 8px; box-sizing: border-box; background: var(--bg); border: solid var(--link); border-width: 0 2.4px; }
#s12 .sm { position: absolute; top: ${SLIP.top + 48}px; width: ${SLIP.ch - 7}px; height: 10px; box-sizing: border-box; border: 3.4px solid var(--link); border-top: 0; }`,
  html(ctx) {
    const marks = [2, 6, 9].map((i, n) => `<div class="sm" id="s12-m${n}" style="left:${(SLIP.x - QUOTE.ext + SLIP.ch * i + 3.5).toFixed(1)}px"></div>`).join("");
    return `${ctx.fig(8, "BASH · THE SECOND READING, WORD BY WORD")}
${stage(ctx, "s12", { words: ["cp", "bare", "quoted", "echo", "saved"], labels: { bare: "two words", quoted: "one word" }, frame: true, soft: [16, 21, 26], patch: [["bare", 3, 7, `my notes.txt<u class="slit"></u>`, 22], ["date", 10, 25, "16 Dec", 38], ["again", 27, 31, "my notes.txt", 22]] })}
<div class="pw" id="s12-cu">${ctx.plate("cutter")}</div>
<div class="well"><div class="slip" id="s12-up" style="left:${DRAWER_SLIP.x - 110}px;top:${DRAWER_SLIP.y - 500}px"><span>my notes.txt</span></div></div>
<div class="pw" id="s12-dr">${ctx.plate("drawer")}</div>
<div class="pw" id="s12-pr">${ctx.plate("press")}</div>
<div class="st" id="s12-st">NOT STARTED</div>
${slips("s12", { quotes: true, long: true })}${marks}
<div class="say bare" id="s12-bare">quote marks</div>
${name("s12-n1", 1, "my")}${name("s12-n2", 2, "notes.txt")}
${glass("s12", { n: 2 })}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G, EXT = 25.2 * 7;
    const cu = own("cu").querySelector(".plate-svg"), dr = own("dr").querySelector(".plate-svg");
    const blade = cu.querySelector(".K-blade"), g = (x) => Array.from(cu.querySelectorAll(".K-" + x + " path"));
    G.start(26);
    G.go(27, w("dollar") - 0.25, 0.4);
    k.drawPlate(cu, S - 0.1, 2.2, { mainSpread: 0.2, detSpread: 0.25 });
    k.drawPlate(dr, S - 0.1, 2, { lbl: 0.4, mainSpread: 0.2, detSpread: 0.25 });
    tl.fromTo(blade, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.6);
    // out of the drawer again, on to the table again
    const t0 = w("again") - 0.25;
    tl.fromTo(own("up"), { y: 110 }, { y: 0, duration: 0.45, ease: "power3.out" }, t0);
    tl.fromTo(own("up"), { opacity: 1 }, { opacity: 0, duration: 0.01, ease: "none", immediateRender: false }, t0 + 0.5);
    tl.fromTo(own("slip"), { x: 150 - 782, y: 553 - 690, opacity: 0 }, { x: 150 - 782, y: 553 - 690, opacity: 1, duration: 0.01, ease: "none" }, t0 + 0.49);
    tl.fromTo(own("slip"), { x: 150 - 782, y: 553 - 690 }, { x: 0, y: 0, duration: 0.65, ease: "power3.inOut", immediateRender: false }, t0 + 0.52);
    G.patch("again", w("value") - 0.1);
    G.go(32, w("value") - 0.25, 0.6);
    // the one difference
    const q = w("quotes") - 0.1;
    tl.fromTo(own("ql"), { opacity: 0, x: -34, y: -46 }, { opacity: 1, x: 0, y: 0, duration: 0.4, ease: "power3.out" }, q);
    tl.fromTo(own("qr"), { opacity: 0, x: 34, y: -46 }, { opacity: 1, x: 0, y: 0, duration: 0.4, ease: "power3.out" }, q + 0.08);
    G.in(own("bare"), q + 0.1, { y: 10, dur: 0.4 });
    k.draw(g("guard-post").concat(g("guard")), w("protect") - 0.1, 0.5, 0.1);
    // the same blade, at the same place: it stops
    const c = w("no") + 0.02;
    tl.fromTo(blade, { y: 0 }, { y: -10, duration: 0.2, ease: "power2.out", immediateRender: false }, c - 0.26);
    tl.fromTo(blade, { y: -10 }, { y: 71, duration: 0.13, ease: "power3.in", immediateRender: false }, c - 0.05);
    tl.fromTo(blade, { y: 71 }, { y: 54, duration: 0.14, ease: "power2.out", immediateRender: false }, c + 0.08);
    tl.fromTo(blade, { y: 54 }, { y: 71, duration: 0.16, ease: "power2.in", immediateRender: false }, c + 0.22);
    tl.fromTo(blade, { y: 71 }, { y: 0, duration: 0.6, ease: "power2.inOut", immediateRender: false }, w("It") - 0.45);
    // the whole word: the date, the space after it and the value
    const a = w("all") - 0.1;
    tl.fromTo(own("bare"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, a - 0.2);
    tl.fromTo(own("long"), { opacity: 0 }, { opacity: 1, duration: 0.01, ease: "none" }, a);
    tl.fromTo(own("long"), { clipPath: `inset(-4px -20px -40px ${EXT}px)` }, { clipPath: "inset(-4px -20px -40px -20px)", duration: 0.6, ease: "power3.inOut" }, a);
    tl.fromTo(own("slip"), { opacity: 1 }, { opacity: 0, duration: 0.01, ease: "none", immediateRender: false }, a + 0.02);
    tl.fromTo(own("ql"), { x: 0 }, { x: -EXT, duration: 0.6, ease: "power3.inOut", immediateRender: false }, a);
    tl.fromTo(cu.querySelector(".K-guard-post"), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, a);
    k.draw(g("guard-ext"), a + 0.02, 0.6, 0, "power3.inOut");
    G.in(own("wl-quoted"), w("one") - 0.05, { y: 6, dur: 0.4 });
    [0, 1, 2].forEach((i) => k.pop(own("m" + i), w("spaces") - 0.05 + i * 0.22, { from: 0.4, dur: 0.35 }));
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("again") + 0.2, vol: 0.16 },
      { name: "pencil", at: ctx.word("quotes") - 0.05, vol: 0.16 },
      { name: "lock", at: ctx.word("no") + 0.08, vol: 0.34 },
      { name: "tick", at: ctx.word("spaces"), vol: 0.14 },
      { name: "tick", at: ctx.word("spaces") + 0.44, vol: 0.14 },
    ];
  },
};
