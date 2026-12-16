// 16 A COPY FOR EACH. The first notebook stays; a copy comes off it, with a name of its own and
// the whole talk so far. One page on the desk between them: both programs work on that.
import { BOOKS, DESK3, LABEL3, LAMPK3, LAMPS3, LINE3, PAGE3 } from "../../assets/plates/src/copies-geo.mjs";
import { lamp, notebook } from "../../assets/plates/src/objects.mjs";
import { beam, box, css, FREE, glass, labPx, len, lines, motion, name, over, pl, stroke, X, Y } from "./_kit.mjs";
import { BLUE, COPY, MAP } from "./_lab.mjs";

const sc = "#s16", P = PAGE3, r = P.x + P.w - 1, b = P.y + P.h - 1;
const MOUTHS = LAMPS3.map((l) => lamp(l.x, DESK3, { k: LAMPK3, dir: l.dir, tilt: 44, reach: [-36, 240, 8, 560] }).mouth);
const FAR = [[[P.x + 1, b], [r, b], [r, P.y + P.fold], [r - P.fold, P.y + 1]], [[r, b], [P.x + 1, b], [P.x + 1, P.y + 1]]];
const L = { r: 560, a: 0.34, b: 0.05 };
// the copy on its way: the plate's own notebook, with paper under it
const way = notebook(BOOKS[1].x, BOOKS[1].y, BOOKS[1].w, BOOKS[1].h, { label: LABEL3, mark: false });
const nm = (id, i, full) => name(id, BOOKS[i].x + 63, BOOKS[i].y + 30, { big: 33, small: 12, full, end: "" });
export default {
  id: "16",
  css: `${css(sc, { night: true })}
${sc} .plate-svg .K-lamp0 path, ${sc} .plate-svg .K-lamp1 path { fill: var(--bg); }
${sc} .plate-svg .K-page path:first-child { fill: var(--surface); }
${sc} #s16-way { position: absolute; inset: 0; z-index: 6; }
${sc} #s16-way .ov path, ${sc} #s16-way .ov line, ${sc} #s16-way .ov rect, ${sc} #s16-way .ov circle { stroke: var(--ink); stroke-width: 2.6; }
${sc} #s16-way .ov .d { stroke-width: 1.3; }
${sc} #s16-way .ov rect:first-child { fill: var(--surface); }
${sc} .glass .bar { display: none; }
${sc} .glass .body { padding: 11px 20px 0; }
${sc} .h1, ${sc} .h2, ${sc} .lk { position: absolute; white-space: nowrap; color: var(--ink); }
${sc} .h1 { font: var(--display-w) 78px/1 var(--display); letter-spacing: -0.01em; }
${sc} .h1.blue { color: var(--link); }
${sc} .h2 { font: var(--display-w) 36px/1 var(--display); }
${sc} .lk { font: var(--serif-w) 25px/32px var(--serif); border-bottom: 1.6px solid var(--ink); }
${sc} .fine { font-size: 17px; line-height: 25px; letter-spacing: 1.2px; text-align: center; }
${sc} .said { font-size: 30px; line-height: 34px; }
${sc} .plate-svg .K-map, ${sc} .plate-svg .K-road { color: var(--ink); }
${sc} .plate-svg .K-road { color: var(--link); }
`,
  html: (ctx) => `
<div class="sheet" style="${box(BOOKS[0].x, BOOKS[0].y, BOOKS[0].w, BOOKS[0].h)}"></div>
<div class="sheet" id="s16-sheet" style="${box(BOOKS[1].x, BOOKS[1].y, BOOKS[1].w, BOOKS[1].h)}"></div>
${pl(ctx, "copies")}
${beam("s16-b0", MOUTHS[0], FAR[0], L)}${beam("s16-b1", MOUTHS[1], FAR[1], L)}
${nm("s16-name", 0)}${nm("s16-cname", 1, COPY)}
${over(BOOKS.map((q, i) => stroke(`M${q.x + 104} 252H${q.x + 394}Q${q.x + 404} 252 ${q.x + 404} 262V462Q${q.x + 404} 472 ${q.x + 394} 472H${q.x + 104}Q${q.x + 94} 472 ${q.x + 94} 462V262Q${q.x + 94} 252 ${q.x + 104} 252`, `s16-o${i}`)))}
${labPx("s16-t0", X(BOOKS[0].x + LINE3.dx), Y(LINE3.next) + 14, BLUE, { at: "c", cls: "say said" })}
${labPx("s16-t1", X(BOOKS[1].x + LINE3.dx), Y(LINE3.next) + 14, MAP, { at: "c", cls: "say said" })}
<div class="h1" id="s16-h1"${FREE} style="left:${X(P.x + 24)}px;top:${Y(P.y + 40)}px">Ada's party</div><div class="h1 blue" id="s16-h1b"${FREE} style="left:${X(P.x + 24)}px;top:${Y(P.y + 40)}px">Ada's party</div>
<div class="h2" id="s16-h2" style="left:${X(P.x + 26)}px;top:${Y(P.y + 122)}px">Saturday, four o'clock</div>
${["The way there", "What to bring", "The songs"].map((t, i) => `<div class="lk" id="s16-a${i}" style="left:${X(P.x + 26)}px;top:${Y(P.y + 196 + i * 48)}px">${t}</div>`).join("")}
${glass("s16-cmd", "left:690px;top:206px;width:540px;height:84px", "", lines([["sh", `claude --resume ${"e7d47c0e"}...`, "s16-c0"], ["ask2", "  --fork-session", "s16-c1"]]))}
${labPx("s16-fine", X(800), 222, "/fork, INSIDE CLAUDE CODE, TELLS ITS COPY<br>TO MAKE A FOLDER OF ITS OWN", { at: "c", cls: "fine" })}
${labPx("s16-fork", X(800), 300, "a fork", { at: "c", cls: "big" })}
<div id="s16-way">${over([len(way.main.join("")), len(way.det.join(""), "", "d")])}</div>
${ctx.fig(10, "LOCAL RUN · A STAND-IN MODEL")}`,
  motion: motion(function (tl, S, T, k, seg, el, H) {
    const w = H.w, copy = [".K-copy", ".K-copy2"], talk = w("whole") - 0.1;
    k.drawPlate(el, S, 1.6, { lblSpan: 0.3 });
    H.show("#s16-name", S + 0.3, 0.4);
    H.draw(".K-talk0", S + 0.3, 0.8, 0.6); H.draw(".K-on0", S + 0.8, 0.5, 0.4); H.show("#s16-t0", S + 1.0, 0.3);
    // the page is on the desk already, and the first program's lamp
    H.show(".K-page", S + 0.2, 0.3); H.draw(".K-page", S + 0.2, 0.8, 0.2); H.draw(".K-page2", S + 0.6, 0.4, 0.2);
    H.show("#s16-h1", S + 0.6, 0.35); H.show("#s16-h2", S + 0.75, 0.3); H.show(["#s16-a0", "#s16-a1", "#s16-a2"], S + 0.85, 0.3, { each: 0.08 });
    H.show([".K-lamp0", ".K-lampd0"], S + 0.5, 0.4);
    // ask for a copy
    H.open("#s16-cmd", w("ask") - 0.35);
    H.type("#s16-c0", w("ask") + 0.05, 0.55); H.type("#s16-c1", w("ask") + 0.6, 0.35);
    // it comes off the first one: a new file
    const go = w("copy") + 0.1;
    const way = H.all("#s16-way"), down = go + 1.2;
    H.show(way, go, 0.12);
    tl.fromTo(way, { x: -1155 }, { x: 0, duration: 1.2, ease: "power2.inOut" }, go);
    tl.fromTo(way, { y: 0 }, { y: -26, duration: 0.6, ease: "power1.out" }, go);
    tl.fromTo(way, { y: -26 }, { y: 0, duration: 0.6, ease: "power1.in", immediateRender: false }, go + 0.6);
    H.show([...copy, "#s16-sheet"], down, 0.02); H.hide(way, down + 0.05, 0.1);
    // a new name, and the whole talk so far
    H.show([".K-lamp1", ".K-lampd1"], down + 0.1, 0.4);
    H.type("#s16-cname-a", w("new", 1), 0.45); H.type("#s16-cname-b", w("name") + 0.1, 0.4);
    H.draw(".K-talk1", talk, w("far") - talk + 0.2, 0.8);
    H.draw(".K-on1", w("far") + 0.3, 0.6, 0.4); H.show("#s16-t1", w("far") + 0.6, 0.3);
    H.rise("#s16-fork", w("fork") - 0.2, { y: 20, dur: 0.55 });
    // only the talk is copied: there is one page
    H.hide("#s16-cmd", w("But") - 0.1, 0.25);
    H.draw("#s16-o0", w("only"), 0.7, 0); H.draw("#s16-o1", w("only") + 0.2, 0.7, 0);
    H.hide(["#s16-o0", "#s16-o1"], w("Both", 1) - 0.3, 0.3);
    H.show("#s16-fine", w("talk", 1), 0.4);
    // and both programs work on it
    H.lampOn(["#s16-b0", ".K-rays0"], w("Both", 1)); H.show("#s16-h1b", w("still"), 0.4); H.hide("#s16-h1", w("still") + 0.2, 0.3);
    H.lampOn(["#s16-b1", ".K-rays1"], w("work") - 0.1); H.draw(".K-map", w("work") + 0.1, 0.6, 0.3); H.draw(".K-road", w("same"), 0.5, 0.2);
  }),
  sfx: (ctx) => [
    { name: "keys", at: ctx.word("ask") + 0.05, vol: 0.18 },
    { name: "page", at: ctx.word("copy") + 0.15, vol: 0.28 },
    { name: "seal", at: ctx.word("new", 1), vol: 0.26 },
    { name: "tick", at: ctx.word("only") + 0.1, vol: 0.2 },
    { name: "tick", at: ctx.word("Both", 1), vol: 0.24 }, { name: "tick", at: ctx.word("work") - 0.1, vol: 0.24 },
    { name: "pencil", at: ctx.word("work") + 0.15, vol: 0.2 },
  ],
};
