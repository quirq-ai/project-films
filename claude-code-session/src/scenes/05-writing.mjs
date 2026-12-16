// 05 IT WAS WRITING ALL ALONG. The same window, now on its easel; beside it stood a lamp and a
// notebook all the time. The ten lines are the talk in the lab's file, with their line numbers
// there. On the words each kind is marked; then how soon after it was finished each was saved.
import { ROW } from "../../assets/plates/src/desk-geo.mjs";
import { css, lab, motion, over, pointer, stroke } from "./_kit.mjs";
import { desk, deskCss, taskWindow } from "./_desk.mjs";
import { LINES, MS } from "./_lab.mjs";

const sc = "#s05", base = (i) => ROW.top + 9 + i * ROW.pitch;
const bar = (i, n, id) => stroke(`M925 ${base(i) - 27}V${base(i + n - 1) - 3}`, id);
const R = 1566;
export default {
  id: "05",
  css: `${css(sc)}${deskCss(sc)}
${sc} .ov path { stroke-width: 5; }
${sc} .lab.k, ${sc} .lab.ms { font-size: 18px; line-height: 24px; }
${sc} .lab.ms { font-weight: 600; letter-spacing: 0.5px; font-size: 21px; }
`,
  html: (ctx) => `
<div class="cam" id="s05-cam">
${desk(ctx, "s05", { named: false })}
${over([bar(0, 2, "s05-b0"), ...[2, 5, 8].map((i, j) => bar(i, 1, `s05-b1${j}`)), ...[3, 6, 9].map((i, j) => bar(i, 2, `s05-b2${j}`))])}
${taskWindow("s05")}
${lab("s05-k0", R, base(1) - 27, "YOUR WORDS", { at: "r", cls: "acc k" })}
${lab("s05-k1", R, base(2) - 27, "ITS ANSWERS", { at: "r", cls: "acc k" })}
${lab("s05-k2", R, base(4) - 27, "EACH STEP, AND ITS RESULT", { at: "r", cls: "acc k" })}
${[[1, MS.you], [2, MS.notes], [5, MS.page], [8, MS.links]].map(([i, v], j) => lab(`s05-m${j}`, R, base(i) - 28, `${v} ms`, { at: "r", cls: "acc ms" })).join("")}
${lab("s05-how", R, base(12) - 30, "IN THE FILE THIS SOON AFTER IT WAS FINISHED", { at: "r", cls: "acc k" })}
${pointer("s05-ptr")}
</div>
${ctx.fig(1, `LOCAL RUN · A STAND-IN MODEL · 10 OF THE FILE'S ${LINES} LINES`)}`,
  motion: motion(function (tl, S, T, k, seg, el, H) {
    const w = H.w, C = { x: 226, y: 628, r: 47 };
    // the window as it was, and what stood beside it
    H.open("#s05-win", S + 0.02);
    k.drawPlate(el, S, 3.4, { lblSpan: 0.3 });
    H.draw(".K-easel", S + 0.15, 0.7, 0.4); H.draw(".K-easel2", S + 0.5, 0.4, 0.2);
    H.draw(".K-frame", S + 0.5, 0.5, 0.3); H.draw([".K-g0", ".K-g1", ".K-g2"], S + 0.55, 0.5, 0.25);
    H.draw(".K-lamp", S + 0.6, 0.7, 0.5); H.draw(".K-lamp2", S + 0.9, 0.5, 0.4);
    H.show("#s05-sheet", S + 0.5, 0.5);
    H.show("#s05-gap", S + T + 5, 0.1);
    H.wheels([".K-g0", ".K-g1", ".K-g2"], C, S, S + T, 0);
    // the light comes on, and the lines are written in the order they came
    H.lampOn(["#s05-beam", ".K-rays"], w("also") - 0.1);
    const t0 = w("also") + 0.25, each = (w("words") + 0.1 - t0) / 11;
    for (let i = 0; i < 11; i++) H.write(`#s05-r${i}`, t0 + i * each, each * 1.15);
    // whose they are
    const mark = (bars, label, t, until) => { H.draw(bars, t, 0.3, 0); H.show(label, t + 0.05, 0.25); H.hide([...bars, label], until, 0.3); };
    const off = w("piece") + 0.1;
    mark(["#s05-b0"], "#s05-k0", w("your"), off);
    mark(["#s05-b10", "#s05-b11", "#s05-b12"], "#s05-k1", w("its"), off);
    mark(["#s05-b20", "#s05-b21", "#s05-b22"], "#s05-k2", w("result"), off);
    // how soon they were in it
    H.rise(["#s05-m0", "#s05-m1", "#s05-m2", "#s05-m3"], w("saved"), { y: 8, dur: 0.35, stagger: 0.14 });
    H.show("#s05-how", w("fraction") - 0.1, 0.35);
    k.pulseMeter(w("saved") + 0.2, 2.6);
    // nobody has quit yet
    tl.fromTo(H.all("#s05-ptr"), { opacity: 0, x: 560, y: 520 }, { opacity: 1, x: 420, y: 330, duration: 0.9, ease: "power2.out" }, w("long") - 0.1);
  }),
  sfx: (ctx) => [
    { name: "tick", at: ctx.word("also") - 0.1, vol: 0.26 },
    { name: "pencil", at: ctx.word("writing"), vol: 0.26 },
    { name: "pencil", at: ctx.word("file"), vol: 0.22 },
  ],
};
