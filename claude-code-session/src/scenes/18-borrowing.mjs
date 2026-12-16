// 18 ONLY BORROWING IT. The question again, in the same words at the same place as in 01, and in
// the window's empty place what the answer is: two sentences, and a check that can run again.
// Then the desk once more: the lamp lights for a moment and goes out, and the notebook stays.
import { BOOK } from "../../assets/plates/src/desk-geo.mjs";
import { dashedBox, gears } from "../../assets/plates/src/objects.mjs";
import { closeCss, closeHtml } from "./_close.mjs";
import { css, esc, labPx, len, motion, over, overPx, question, stroke, tag } from "./_kit.mjs";
import { desk, deskCss } from "./_desk.mjs";
import { SAID } from "./_lab.mjs";

const sc = "#s18", W = { x: 500, y: 396, w: 920, h: 452 }, G = { x: 866, y: 690, r: 47 };
export default {
  id: "18",
  css: `${css(sc)}${deskCss(sc)}${closeCss(sc)}
${sc} .strip { position: absolute; left: 560px; top: 436px; width: 800px; height: 128px; border-radius: 12px; background: var(--glass); }
${sc} .strip span { position: absolute; left: 34px; font: 500 30px/44px "JetBrains Mono", monospace; white-space: pre; color: var(--surface); text-shadow: 0 0 24px color-mix(in oklab, var(--glow) 75%, transparent), 0 0 8px color-mix(in oklab, var(--glow) 55%, transparent); }
${sc} .ov.wh path, ${sc} .ov.wh circle, ${sc} .ov.wh line { stroke: var(--ink); stroke-width: 2.3; }
${sc} .ov.mk path, ${sc} .ov.mk rect { stroke-width: 4.4; }
`,
  html: (ctx) => `
<div class="cam" id="s18-cam">
${desk(ctx, "s18")}
${over([len(`<rect x="${BOOK.x}" y="${BOOK.y}" width="${BOOK.w}" height="${BOOK.h}" rx="9"/>`, "s18-file"), stroke(`M${BOOK.x + 86} ${BOOK.y + 78}H${BOOK.x + 660}`, "s18-nm")], "mk")}
</div>
<div id="s18-ask">
${overPx([len(dashedBox(W.x, W.y, W.w, W.h, 16, 12), "s18-place")], "place")}
${question("s18")}
<div class="strip" id="s18-strip"><span id="s18-s0" style="top:20px">${esc(SAID[0])}</span><span id="s18-s1" style="top:64px">${esc(SAID[1])}</span></div>
${overPx(gears(G.x, G.y, G.r, { n: 14 }).map((g, i) => `<g id="s18-g${i}">${len([...g.main, ...g.det].join(""))}</g>`), "wh")}
${overPx([stroke(`M${G.x + 94 - 176} 704A178 100 0 0 1 ${G.x + 94 + 166} 654M${G.x + 94 + 172} 628L${G.x + 94 + 170} 660L${G.x + 94 + 139} 656`, "s18-again")])}
${labPx("s18-run", 960, 790, "RUN IT AGAIN", { at: "c", cls: "acc" })}
</div>
${labPx("s18-line", 960, 704, "a file with a name", { at: "c", cls: "big" })}
${tag("LOCAL RUN", "A STAND-IN MODEL")}
${closeHtml("s18")}`,
  motion: motion(function (tl, S, T, k, seg, el, H) {
    const w = H.w, end = seg.voStart + seg.vo.duration;
    H.draw("#s18-place", S + 0.05, 1.0, 0);
    H.rise("#s18-q0", w("what") - 0.06, { y: 26, dur: 0.55 });
    H.rise("#s18-q1", w("did") - 0.06, { y: 26, dur: 0.55 });
    H.rise("#s18-q2", w("lose") - 0.06, { y: 26, dur: 0.6 });
    // two sentences, and a check
    H.show("#s18-strip", w("Two") - 0.15, 0.25);
    H.type("#s18-s0", w("Two"), 0.5); H.type("#s18-s1", w("sentences") + 0.05, 0.55);
    const G = ["#s18-g0", "#s18-g1", "#s18-g2"], C = { x: 866, y: 690, r: 47 }, off = w("Everything") - 0.05;
    H.draw(G, w("and") - 0.05, 0.5, 0.3);
    H.draw("#s18-again", w("run") - 0.1, 0.5, 0); H.show("#s18-run", w("check") - 0.2, 0.3);
    H.wheels(G, C, w("run"), off + 0.4, 0);
    // the desk: everything that was finished is in it
    H.hide("#s18-ask", off, 0.35);
    tl.fromTo("#s18-cam", { scale: 0.7, x: 288, y: 58 }, { scale: 0.7, x: 288, y: 58, duration: 0.1 }, S);
    H.show("#s18-cam", off + 0.25, 0.6);
    H.show([".K-frame", ".K-g0", ".K-g1", ".K-g2"], S + T + 5, 0.1);
    H.draw("#s18-file", w("file") - 0.1, 0.8, 0);
    H.draw("#s18-nm", w("name") - 0.1, 0.45, 0);
    H.rise("#s18-line", w("a", 1) - 0.1, { y: 22, dur: 0.6 }); H.hide("#s18-line", end - 0.35, 0.35);
    // the program only borrows it
    H.lampOn(["#s18-beam", ".K-rays"], w("program") - 0.1);
    H.hide(["#s18-file", "#s18-nm"], w("only"), 0.4);
    H.lampOff(["#s18-beam", ".K-rays"], w("borrowing") + 0.75);
    k.rise(k.$("#s18-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise(k.$("#s18-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise(k.$("#s18-credit"), end + 0.8, { y: 12, dur: 0.8 });
  }),
  sfx: (ctx) => [
    { name: "tick", at: ctx.word("check"), vol: 0.2 },
    { name: "tick", at: ctx.word("program") - 0.1, vol: 0.26 },
    { name: "lock", at: ctx.word("borrowing") + 0.72, vol: 0.26 },
  ],
};
