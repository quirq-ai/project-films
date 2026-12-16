// 12 THE FILE IS ENOUGH. Two homes. In the left one there is only the file; in the right one the
// eleven others, and an empty place. The same question is put to both.
import { BOOKIN, GROUND, HOME, OTHERS } from "../../assets/plates/src/homes-geo.mjs";
import { css, glass, lab, labPx, lines, motion, over, pl, stroke, X, Y } from "./_kit.mjs";
import { BECAUSE, NAME, NOTFOUND, OTHERS_N, WHY } from "./_lab.mjs";

if (OTHERS_N !== OTHERS.length) throw new Error(`the lab had ${OTHERS_N} other files, the plate has ${OTHERS.length}`);
const sc = "#s12", cut = BECAUSE.indexOf(" so make");
const cx = (i) => HOME(i).x + HOME(i).w / 2;
export default {
  id: "12",
  css: `${css(sc)}
${sc} .plate-svg .K-book rect:first-child { fill: var(--surface); }
${sc} .plate-svg .K-gap { color: var(--link); }
${sc} .glass .bar { display: none; }
${sc} .glass .body { padding: 12px 20px 0 22px; }
${sc} .nm { display: flex; align-items: baseline; height: 34px; white-space: pre; }
${sc} .nm b { font: 600 31px/34px "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--glow); }
${sc} .nm i { font: 400 16px/34px "JetBrains Mono", monospace; color: var(--dim); }
${sc} .ov path { stroke-width: 3.4; }
${sc} .ov text { font: 600 24px "JetBrains Mono", monospace; letter-spacing: 1px; fill: var(--ink); text-anchor: middle; dominant-baseline: central; }
${sc} .fine { font-size: 16px; line-height: 23px; letter-spacing: 1px; color: var(--ink2); }
`,
  html: (ctx) => `
${pl(ctx, "homes")}
${over([
    stroke(`M626 138C560 138 ${cx(0) + 60} 132 ${cx(0) + 20} 166M${cx(0) + 42} 164L${cx(0) + 18} 168L${cx(0) + 26} 145`, "s12-a0"),
    stroke(`M974 138C1040 138 ${cx(1) - 60} 132 ${cx(1) - 20} 166M${cx(1) - 42} 164L${cx(1) - 18} 168L${cx(1) - 26} 145`, "s12-a1"),
    `<g id="s12-name"><text x="${HOME(0).x + BOOKIN.dx + 104.5}" y="${BOOKIN.y + 28.5}">${NAME.slice(0, 8)}</text></g>`,
  ])}
${glass("s12-q", "left:786px;top:206px;width:348px;height:94px", "", lines([["ask", "Why are the letters", "s12-q0"], ["ask2", "  so large?", "s12-q1"]]))}
${lab("s12-only", cx(0), 318, "ONLY THE FILE", { at: "c" })}
${lab("s12-else", cx(1), 318, `${OTHERS_N} OTHER FILES`, { at: "c" })}
${labPx("s12-beside", X(800), Y(GROUND) - 108, "HELPERS' TALKS<br>AND VERY LONG<br>RESULTS ARE KEPT<br>BESIDE IT", { at: "c", cls: "fine" })}
${glass("s12-yes", `left:${X(100)}px;top:790px;width:630px;height:88px`, "", lines([["say", BECAUSE.slice(0, cut), "s12-y0"], ["say", BECAUSE.slice(cut + 1), "s12-y1"]]))}
${glass("s12-no", `left:${X(900)}px;top:790px;width:630px;height:88px`, "", lines([["say", NOTFOUND, "s12-n0"], ["says", "", ""]]).replace(/<div class="ln says">.*$/, `<div class="nm"><b id="s12-n1" data-text="${NAME.slice(0, 8)}">${NAME.slice(0, 8)}</b><i id="s12-n2" data-text="${NAME.slice(8)}">${NAME.slice(8)}</i></div>`))}
${ctx.fig(7, "LOCAL RUN · A STAND-IN MODEL")}`,
  motion: motion(function (tl, S, T, k, seg, el, H) {
    const w = H.w, file = [".K-book", ".K-book2", "#s12-name"].map(H.one);
    k.drawPlate(el, S, 2.4, { lblSpan: 0.3 });
    // the file stands between the two homes
    // (the point they turn about is given from each part's own corner: an svgOrigin is read again
    // when a tween starts, and by then the notebook has moved)
    const at = (f) => { const b = f.getBBox(); return { transformOrigin: `${400 - b.x}px ${636 - b.y}px` }; };
    H.draw(".K-book", S + 0.15, 0.6, 0.4); H.draw(".K-book2", S + 0.4, 0.4, 0.3);
    H.show(file, S + 0.1, 0.2);
    // and is put alone in the empty one
    const go = w("put");
    for (const f of file) {
      tl.fromTo(f, { x: 400, scale: 0.78, ...at(f) }, { x: 0, scale: 1, ...at(f), duration: 1.15, ease: "power2.inOut" }, go);
      tl.fromTo(f, { y: 0 }, { y: -34, duration: 0.575, ease: "power1.out" }, go);
      tl.fromTo(f, { y: -34 }, { y: 0, duration: 0.575, ease: "power1.in", immediateRender: false }, go + 0.575);
    }
    H.show("#s12-only", w("alone") + 0.2, 0.35);
    H.show("#s12-beside", w("empty") + 0.2, 0.4);
    // the question, and the talk is there
    H.open("#s12-q", w("folder") - 0.1);
    H.type("#s12-q0", w("folder") + 0.2, 0.45); H.type("#s12-q1", w("folder") + 0.65, 0.2);
    H.draw("#s12-a0", w("whole") - 0.15, 0.4, 0);
    H.open("#s12-yes", w("talk") - 0.05);
    H.type("#s12-y0", w("came") - 0.1, 0.7); H.type("#s12-y1", w("came") + 0.6, 0.4);
    // everything else, and not the file
    H.draw(".K-shelf", w("With") - 0.25, 0.5, 0.3);
    for (let i = 0; i < 11; i++) { H.draw(`.K-o${i}`, w("With") + 0.05 + i * 0.09, 0.35, 0.2); }
    H.show("#s12-else", w("everything") + 0.2, 0.35);
    H.draw(".K-gap", w("but"), 0.6, 0);
    H.draw("#s12-a1", w("there") - 0.2, 0.4, 0);
    H.open("#s12-no", w("no") - 0.2);
    H.type("#s12-n0", w("no") + 0.1, 0.6); H.type("#s12-n1", w("conversation") + 0.5, 0.25); H.type("#s12-n2", w("conversation") + 0.75, 0.3);
  }),
  sfx: (ctx) => [
    { name: "pencil", at: ctx.seg.start + 0.15, vol: 0.2 },
    { name: "page", at: ctx.word("put"), vol: 0.24 },
    { name: "keys", at: ctx.word("folder") + 0.2, vol: 0.16 }, { name: "keys", at: ctx.word("came"), vol: 0.14 },
    { name: "tick", at: ctx.word("everything"), vol: 0.18 }, { name: "keys", at: ctx.word("no") + 0.1, vol: 0.14 },
  ],
};
