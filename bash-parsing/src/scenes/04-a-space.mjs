// 04 · A space ends a word. The first reading begins: the glass goes over the line letter by letter,
// and wherever it meets a space a bracket closes under the word before it. $file is closed the same
// way; the drawer it stands for shows what is inside, and is left alone.

import { stage, stageCss, glass, staged, full } from "./_stage.mjs";
import { switchBox, switchCss, slipCss, smallCss, SWITCH, DRAWER_SLIP, SLIP } from "./_bench.mjs";

export default {
  id: "04",
  css: `${stageCss("#s04")}${switchCss("#s04")}${slipCss("#s04")}${smallCss("#s04")}
#s04 .well { position: absolute; left: 120px; top: 520px; width: 460px; height: 127px; overflow: hidden; }
#s04 .well .slip { left: ${DRAWER_SLIP.x - 120}px; top: ${DRAWER_SLIP.y - 520}px; }
#s04 .notyet { left: 600px; top: 712px; }`,
  html(ctx) {
    return `${ctx.fig(1, "BASH · THE FIRST READING, FOR THE SHAPE")}
${stage(ctx, "s04", { words: ["cp", "bare"], labels: { cp: "a word", bare: "a word" } })}
<div class="sw" id="s04-sw" style="${switchBox(SWITCH.x, SWITCH.y)}">${ctx.plate("switch")}</div>
<div class="well"><div class="slip" id="s04-slip"><span>my notes.txt</span></div></div>
<div class="pw" id="s04-dr">${ctx.plate("drawer")}</div>
<svg class="ov"><g id="s04-leadg"><path id="s04-lead" pathLength="100" stroke="var(--link)" stroke-width="2.4" d="M348 426V${DRAWER_SLIP.y - 14}M340 ${DRAWER_SLIP.y - 24}L348 ${DRAWER_SLIP.y - 14}L356 ${DRAWER_SLIP.y - 24}"/></g></svg>
<div class="say notyet" id="s04-not">not looked up yet</div>
${glass("s04", { n: 1 })}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    G.fig();
    G.start(0, { hidden: true });
    G.show(S + 0.3, 0.35);
    k.drawPlate(own("bench"), S - 0.4, 2.6, { lbl: 0.5, mainSpread: 0.12, detSpread: 0.16 });
    tl.fromTo(own("strip"), { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, S);
    // the switch stands upright until the rule is said
    const sw = own("sw").querySelector(".plate-svg"), K = (x) => sw.querySelector(".K-" + x);
    k.drawPlate(sw, S - 0.3, 2.6, { lbl: 0.4, mainSpread: 0.2, detSpread: 0.25 });
    tl.fromTo(K("lever"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.5);
    tl.fromTo(K("lever"), { rotation: 0, svgOrigin: "800 852" }, { rotation: -36, duration: 0.4, ease: "back.out(1.6)" }, w("space") - 0.05);
    tl.fromTo(K("ends"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, w("ends") - 0.1);
    tl.fromTo(K("char"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    k.drawPlate(own("dr"), S - 0.2, 2.6, { lbl: 0.5, mainSpread: 0.16, detSpread: 0.2 });
    // letter by letter: c, p, a space; then $file, a space
    G.go(1, w("letter", 1) - 0.1, 0.35);
    G.go(2, w("space") - 0.15, 0.35);
    G.bracket("cp", w("word") - 0.15);
    G.read(3, 8, w("dollar") - 0.42, 0.22);
    G.bracket("bare", w("file") + 0.32);
    // what it stands for, and that nobody looks
    k.draw([own("lead")], w("stands") - 0.1, 0.5, 0);
    tl.fromTo(own("slip"), { y: 100 }, { y: 0, duration: 0.5, ease: "power3.out" }, w("stands") + 0.1);
    tl.fromTo(own("slip"), { y: 0 }, { y: 100, duration: 0.45, ease: "power2.in", immediateRender: false }, w("up") + 0.05);
    G.in(own("not"), w("doesn't") - 0.35, { y: 12 });
    tl.fromTo(own("leadg"), { opacity: 1 }, { opacity: 0.25, duration: 0.3, ease: "none", immediateRender: false }, w("up") + 0.1);
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("space"), vol: 0.16 },
      { name: "pencil", at: ctx.word("word") - 0.15, vol: 0.12 },
      { name: "keys", at: ctx.word("dollar") - 0.35, vol: 0.12 },
      { name: "pencil", at: ctx.word("file") + 0.3, vol: 0.12 },
    ];
  },
};
