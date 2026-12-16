// 04 · A word, a number, or a yes or no? The file drops its quote marks, NO goes into the headset, and
// the parser stops at a question mark. Under it three trays, and the word that hangs over them.

import { stage, stageCss, staged, pencil, line, BLANK, where, ringPath } from "./_stage.mjs";
import { tag, tagCss } from "./_desk.mjs";
import { TRAY } from "../../assets/plates/src/stage-geo.mjs";

const NO = where("yaml", "NO");

export default {
  id: "04",
  css: `${stageCss("#s04")}${tagCss("#s04")}
#s04 .nm2 { position: absolute; top: ${TRAY.front + 24}px; width: ${TRAY.w}px; text-align: center; font: var(--display-w) 58px/62px var(--display); color: var(--ink); white-space: nowrap; }
#s04 .plate-trays .F { fill: var(--surface); }
#s04 .fly { position: absolute; left: ${NO.x}px; top: ${NO.y}px; font: 700 30px/40px "JetBrains Mono", monospace; color: var(--link); }`,
  html(ctx) {
    return `${ctx.fig(1, "A FORMAT THAT LEAVES THE QUOTE MARKS OUT")}
${stage(ctx, "s04", { states: ["yaml", "yaml-all"], pages: [[["DK", "?", ""]]], board: [line("DK", "ON TIME"), BLANK, BLANK, BLANK], hotGlasses: true })}
<svg class="ov"><path id="s04-pill" pathLength="100" d="${ringPath({ x: 675, y: 206, w: 88, h: 29 }, 7, 6, 18)}"/><path id="s04-nl" pathLength="100" d="M${NO.x - 2} ${NO.y + 37}H${NO.x + NO.w + 2}"/></svg>
<div class="pw" id="s04-tr">${ctx.plate("trays")}</div>
${["a word", "a number", "a yes or no"].map((t, i) => `<div class="nm2" id="s04-n${i}" style="left:${TRAY.xs[i]}px">${t}</div>`).join("")}
${tag("s04-tag")}${pencil("s04")}<b class="fly" id="s04-fly" data-layout-ignore>NO</b>`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    G.fig();
    k.drawPlate(own("tr"), S + 0.15, 2.4);
    // this format, called YAML
    G.draw("pill", w("YAML") - 0.05, 0.6);
    G.hide("pill", w("words") - 0.2);
    G.show("gl2", w("easy"), 0.35); // easy on your eyes
    G.hide("gl2", w("words") - 0.1);
    // words don't need quote marks: they are there for a moment, and the line does without them
    G.file(1, w("need") - 0.1, 0.5);
    G.file(0, w("marks") + 0.35, 0.5);
    // so the parser has to guess
    G.draw("nl", w("So") + 0.1, 0.3);
    G.hear("fly", 424, -40, w("parser") - 0.15, 0.7);
    G.write("c1", w("guess") - 0.05, 0.25);
    G.rest(w("guess") + 0.4);
    // is this a word, a number, or a yes or no?
    const X = [370, 960, 1550], Y = 682, tag = own("tag");
    tl.fromTo(tag, { x: 992, y: 604, opacity: 0, scale: 0.7 }, { x: 992, y: 640, opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }, w("is", 1) - 0.35);
    const hop = (a, b, t, d) => {
      const up = Math.min(a[1], b[1]) - 26;
      tl.fromTo(tag, { x: a[0] }, { x: b[0], duration: d, ease: "power2.inOut", immediateRender: false }, t);
      tl.fromTo(tag, { y: a[1] }, { y: up, duration: d * 0.5, ease: "power1.out", immediateRender: false }, t);
      tl.fromTo(tag, { y: up }, { y: b[1], duration: d * 0.5, ease: "power2.in", immediateRender: false }, t + d * 0.5);
    };
    hop([992, 640], [X[0], Y], w("this", 1) - 0.08, 0.5);
    hop([X[0], Y], [X[1], Y], w("number") - 0.3, 0.45);
    hop([X[1], Y], [X[2], Y], w("yes") - 0.28, 0.5);
    ["word", "number", "yes"].forEach((x, i) => tl.fromTo(own("n" + i), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, w(x) - 0.08));
    const swing = (a, b, t, d) => tl.fromTo(tag, { rotation: a }, { rotation: b, duration: d, ease: "sine.inOut", immediateRender: false }, t);
    swing(0, -5, w("no") + 0.15, 0.3);
    swing(-5, 4, w("no") + 0.45, 0.45);
    swing(4, 0, w("no") + 0.9, 0.3);
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("need"), vol: 0.22 },
      { name: "page", at: ctx.word("marks") + 0.4, vol: 0.14 },
      { name: "tick", at: ctx.word("word"), vol: 0.2 },
      { name: "tick", at: ctx.word("number"), vol: 0.2 },
      { name: "tick", at: ctx.word("yes"), vol: 0.2 },
    ];
  },
};
