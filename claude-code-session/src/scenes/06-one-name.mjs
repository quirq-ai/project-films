// 06 ONE TALK, ONE FILE, ONE NAME. Along the desk to the notebook: your first message is what
// made the file, and the file gets its name (its first eight signs large, the rest small).
import { BOOK, ROW } from "../../assets/plates/src/desk-geo.mjs";
import { css, labPx, len, motion, over, stroke } from "./_kit.mjs";
import { desk, deskCss, taskWindow } from "./_desk.mjs";
import { LINES } from "./_lab.mjs";

const sc = "#s06", base = (i) => ROW.top + 9 + i * ROW.pitch, COL = 1096;
const yA = base(0) - 26, yB = base(10) + 2, xB = BOOK.x + BOOK.w + 22;
export default {
  id: "06",
  css: `${css(sc)}${deskCss(sc)}
${sc} .ov path { stroke-width: 4.5; }
${sc} .one { position: absolute; left: ${COL}px; font: var(--display-w) 92px/92px var(--display); color: var(--ink); white-space: nowrap; }
${sc} .one em { font-style: normal; color: var(--link); }
${sc} #s06-ses { position: absolute; left: ${COL - 6}px; top: 590px; font: var(--display-w) 164px/164px var(--display); letter-spacing: -0.015em; color: var(--ink); white-space: nowrap; }
${sc} #s06-rule { position: absolute; left: ${COL}px; top: 566px; width: 640px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
`,
  html: (ctx) => `
<div class="cam" id="s06-cam">
${desk(ctx, "s06")}
${over([
    stroke(`M925 ${base(0) - 27}V${base(1) - 3}`, "s06-b0"),
    stroke(`M${xB - 10} ${yA}Q${xB} ${yA} ${xB} ${yA + 10}V${yB - 10}Q${xB} ${yB} ${xB - 10} ${yB}`, "s06-talk"),
    len(`<rect x="${BOOK.x}" y="${BOOK.y}" width="${BOOK.w}" height="${BOOK.h}" rx="9"/>`, "s06-file"),
    stroke(`M${BOOK.x + 86} ${BOOK.y + 78}H${BOOK.x + 660}`, "s06-nm"),
  ])}
${taskWindow("s06")}
</div>
${labPx("s06-z0", COL, 226, "BEFORE YOUR FIRST MESSAGE", { cls: "mut", free: true })}
${labPx("s06-z1", COL, 258, "no file", { cls: "num", free: true })}
${labPx("s06-z2", COL, 386, "A MOMENT AFTER IT", { cls: "mut", free: true })}
${labPx("s06-z3", COL, 418, "one file", { cls: "num", free: true })}
<div class="one" id="s06-o0" style="top:212px">one talk</div>
<div class="one" id="s06-o1" style="top:318px">one file</div>
<div class="one" id="s06-o2" style="top:424px">one name</div>
<div id="s06-rule"></div>
<div id="s06-ses">a session</div>
${labPx("s06-plain", COL, 800, "PLAIN TEXT, NOT ENCRYPTED", { cls: "mut" })}
${ctx.fig(2, `LOCAL RUN · A STAND-IN MODEL · 10 OF THE FILE'S ${LINES} LINES`)}`,
  motion: motion(function (tl, S, T, k, seg, el, H) {
    const w = H.w, C = { x: 226, y: 628, r: 47 };
    H.wheels([".K-g0", ".K-g1", ".K-g2"], C, S, S + T, 0);
    H.show("#s06-gap", S + T + 5, 0.1);
    // along the desk: nothing on it moves, we do
    tl.fromTo("#s06-cam", { x: 0 }, { x: -796, duration: 0.95, ease: "power3.inOut" }, S);
    // the first message made the file
    const rest = [2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => `#s06-r${i}`);
    H.hide(rest, w("file") - 0.1, 0.35, { to: 0.22 });
    H.draw("#s06-b0", w("first") - 0.1, 0.4, 0);
    H.rise("#s06-z0", w("appears") - 0.15, { y: 10, dur: 0.4 }); H.rise("#s06-z1", w("appears"), { y: 14, dur: 0.45 });
    H.rise("#s06-z2", w("message") - 0.05, { y: 10, dur: 0.4 }); H.rise("#s06-z3", w("message") + 0.08, { y: 14, dur: 0.45 });
    H.show(rest, w("and") + 0.1, 0.5, { from: 0.22, again: true });
    // its name is stamped on the label
    H.type("#s06-name-a", w("long") - 0.35, 0.55);
    H.type("#s06-name-b", w("random") + 0.1, 0.7);
    H.hide(["#s06-z0", "#s06-z1", "#s06-z2", "#s06-z3", "#s06-b0"], w("One") - 0.35, 0.3);
    // one talk, one file, one name
    H.rise("#s06-o0", w("One") - 0.05, { y: 20, dur: 0.5 }); H.draw("#s06-talk", w("talk") - 0.1, 0.55, 0);
    H.rise("#s06-o1", w("one", 1) - 0.05, { y: 20, dur: 0.5 }); H.draw("#s06-file", w("file", 1) - 0.1, 0.8, 0);
    H.rise("#s06-o2", w("one", 2) - 0.05, { y: 20, dur: 0.5 }); H.draw("#s06-nm", w("name", 1) - 0.1, 0.45, 0);
    k.strike(H.all("#s06-rule"), w("That") - 0.1, 0.6);
    H.rise("#s06-ses", w("session") - 0.35, { y: 34, dur: 0.6 });
    H.show("#s06-plain", w("That"), 0.4);
  }),
  sfx: (ctx) => [
    { name: "seal", at: ctx.word("long") - 0.3, vol: 0.3 },
    { name: "keys", at: ctx.word("random") + 0.1, vol: 0.14 },
    { name: "tick", at: ctx.word("talk"), vol: 0.2 }, { name: "tick", at: ctx.word("file", 1), vol: 0.2 }, { name: "tick", at: ctx.word("name", 1), vol: 0.2 },
  ],
};
