// 17 THIRTY DAYS. The notebook today, at the left; the same notebook thirty days on, at the
// right, and a month of moons between them. Nothing new is written in it, and it is gone. The
// next window that opens has nothing about it.
import { NOW, THEN } from "../../assets/plates/src/days-geo.mjs";
import { box, css, FREE, glass, labPx, motion, name, pl, X, Y } from "./_kit.mjs";
import { NAME } from "./_lab.mjs";

const sc = "#s17", nm = (id, b) => name(id, b.x + 52, b.y + 18, { big: 34, small: 22, full: NAME.slice(0, 8), end: "..." });
export default {
  id: "17",
  css: `${css(sc, { night: true })}
${sc} .plate-svg .K-rings { color: var(--ink2); }
${sc} .plate-svg .K-lit { color: var(--ink); }
${sc} .plate-svg .K-lit path { fill: var(--ink); }
${sc} .plate-svg .K-gap { color: var(--link); }
${sc} .plate-svg .K-then3 { color: var(--con); }
${sc} .days { position: absolute; left: 0; right: 0; top: 268px; text-align: center; font: var(--display-w) 212px/180px var(--display); letter-spacing: -0.01em; color: var(--ink); }
${sc} .fine { font-size: 17px; line-height: 25px; letter-spacing: 1.4px; }
`,
  html: (ctx) => `
<div class="sheet" style="${box(NOW.x, NOW.y, NOW.w, NOW.h)}"></div>
<div class="sheet" id="s17-sheet" style="${box(THEN.x, THEN.y, THEN.w, THEN.h)}"></div>
${pl(ctx, "days")}
${nm("s17-n0", NOW)}${nm("s17-n1", THEN)}
${labPx("s17-today", X(NOW.x), Y(NOW.y) - 36, "TODAY")}
${labPx("s17-then", X(THEN.x + THEN.w), Y(THEN.y) - 36, "30 DAYS ON", { at: "r" })}
<div class="days" id="s17-days"${FREE}>30</div>
${labPx("s17-nothing", 960, 470, "DAYS WITH NOTHING NEW IN IT", { at: "c", free: true })}
${labPx("s17-set", 960, 510, "THE NUMBER OF DAYS IS YOURS TO SET", { at: "c", cls: "fine" })}
${labPx("s17-kept", 960, 538, "KEPT: SESSIONS FROM THE DESKTOP APP AND COWORK", { at: "c", cls: "fine" })}
${glass("s17-win", "left:660px;top:592px;width:600px;height:150px", "claude &nbsp;~/party", `<div class="ln ask"><b>❯</b> </div>`)}
${labPx("s17-silent", 960, 762, "NOTHING ABOUT IT ON THE SCREEN", { at: "c" })}
${ctx.fig(11, "LOCAL RUN · THE AGES WERE MADE BY CHANGING THE FILES' DATES")}`,
  motion: motion(function (tl, S, T, k, seg, el, H) {
    const w = H.w;
    k.drawPlate(el, S, 1.6, { lblSpan: 0.3 });
    H.show("#s17-n0", S + 0.4, 0.35); H.show("#s17-today", w("this"), 0.3);
    H.draw(".K-rings", S + 0.3, 1.4, 0.8);
    // the same notebook, later
    H.draw(".K-then", w("kept") - 0.2, 0.8, 0.3); H.draw([".K-then2", ".K-then3"], w("kept") + 0.1, 0.6, 0.3);
    H.show("#s17-sheet", w("kept"), 0.5); H.show("#s17-n1", w("kept") + 0.4, 0.35);
    // thirty days, nothing new
    const t0 = w("After"), t1 = w("days") + 0.2;
    H.show(".K-lit path", t0, 0.12, { each: (t1 - t0) / 30 });
    H.show("#s17-days", t0, 0.25);
    // the number is the number of moons that are lit
    const num = H.one("#s17-days"), n = { v: 0 };
    tl.fromTo(n, { v: 0 }, { v: 30, duration: t1 - t0, ease: "none", onUpdate: () => (num.textContent = Math.min(30, Math.floor(n.v) + 1)) }, t0);
    H.show("#s17-then", t1 - 0.2, 0.3);
    H.show("#s17-nothing", w("nothing") - 0.1, 0.35);
    H.show("#s17-set", w("it") + 0.1, 0.35);
    H.show("#s17-kept", w("Code"), 0.35);
    // and it is gone
    const gone = w("deletes");
    H.hide([".K-then", ".K-then2", ".K-then3", "#s17-sheet", "#s17-n1"], gone, 0.6);
    H.draw(".K-gap", gone + 0.3, 0.7, 0);
    // without a word
    H.open("#s17-win", w("doesn't") - 0.25);
    H.show("#s17-silent", w("tell") - 0.15, 0.3);
  }),
  sfx: (ctx) => [
    { name: "tick", at: ctx.word("After"), vol: 0.16 }, { name: "tick", at: ctx.word("thirty"), vol: 0.16 }, { name: "tick", at: ctx.word("days"), vol: 0.16 },
    { name: "whoosh", at: ctx.word("deletes"), vol: 0.22 },
  ],
};
