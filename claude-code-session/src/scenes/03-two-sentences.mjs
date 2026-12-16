// 03 TWO SENTENCES IN. The page is drawn in its place, the check starts (one wheel beside each
// link), and the answer begins: two sentences of light on the dark glass. Then the window shuts.
import { dashedBox } from "../../assets/plates/src/objects.mjs";
import { box, css, len, motion, overPx, pointer, tag } from "./_kit.mjs";
import { folder, lineY, page, PAGE, partyCss, waits, WIN, win } from "./_party.mjs";

const sc = "#s03";
export default {
  id: "03",
  css: `${css(sc)}${partyCss(sc)}
${sc} .n { position: absolute; right: 26px; width: 30px; height: 30px; border-radius: 50%; border: 2px solid var(--glint); color: var(--glint); font: 600 18px/27px "JetBrains Mono", monospace; text-align: center; }
${sc} .place path { stroke: var(--ink2); stroke-width: 2; }
`,
  html(ctx) {
    return `
${overPx([len(dashedBox(WIN.x, WIN.y, WIN.w, WIN.h, 16, 12), "s03-gap")], "place")}
<div class="sheet" id="s03-ps" style="${box(PAGE.x, PAGE.y, PAGE.w, PAGE.h)};border-radius:0;clip-path:polygon(0 0, calc(100% - 59px) 0, 100% 59px, 100% 100%, 0 100%)"></div>
${folder(ctx, "s03")}
${page("s03")}
${win("s03", 10, `<span class="n" id="s03-k1" style="top:${lineY(8) + 4}px">1</span><span class="n" id="s03-k2" style="top:${lineY(9) + 4}px">2</span>`)}
${waits("s03")}
${tag("LOCAL RUN", "A STAND-IN MODEL")}
${pointer("s03-ptr")}`;
  },
  motion: motion(function (tl, S, T, k, seg, el, H) {
    const w = H.w, t = (i) => `#s03-t${i}`;
    const C = { x: 1358, y: 492, r: 35, dx: 0, dy: 1 };
    // the picture goes on from 02
    H.hide(["#s03-files", "#s03-html", "#s03-none", "#s03-u0", "#s03-u1"], S + 0.15, 0.35);
    // it writes the page
    H.type(t(2), S + 0.05, 0.4); H.show("#s03-w3", S + 0.5, 0.15);
    H.type(t(4), S + 0.62, 0.45); H.show("#s03-w5", S + 1.1, 0.15);
    H.hide(".K-place", w("writes"), 0.3);
    H.draw(".K-page", w("writes"), 0.8, 0.2); H.draw(".K-page2", w("writes") + 0.4, 0.6, 0.2);
    H.show("#s03-ps", w("writes") + 0.2, 0.5);
    H.rise("#s03-h1", w("page") - 0.15, { y: 16, dur: 0.45 });
    H.rise("#s03-h2", w("page") + 0.1, { y: 12, dur: 0.4 });
    H.rise(["#s03-a0", "#s03-a1", "#s03-a2"], w("page") + 0.32, { y: 10, dur: 0.35, stagger: 0.1 });
    // it starts the check: a wheel for each link, and a wire to the file behind it
    H.type(t(6), w("starts") - 0.15, 0.4); H.show("#s03-w7", w("check"), 0.15);
    H.draw([".K-g0", ".K-g1", ".K-g2"], w("check") - 0.1, 0.5, 0.25); H.draw(".K-post", w("check") - 0.1, 0.3, 0);
    H.draw([".K-w1", ".K-w2"], w("links") - 0.2, 0.5, 0); H.draw(".K-w0", w("links"), 0.6, 0);
    const shut = w("window") - 0.02;
    H.wheels([".K-g0", ".K-g1", ".K-g2"], C, w("check") + 0.2, shut + 0.2, 0.9);
    // two sentences
    H.type(t(8), w("begins"), 1.3);
    H.type(t(9), w("looks") + 0.1, 1.4);
    k.pop(H.all("#s03-k1"), w("two"), { from: 0.5, dur: 0.35 });
    k.pop(H.all("#s03-k2"), w("sentences") + 0.1, { from: 0.5, dur: 0.35 });
    // and the window shuts
    H.point("#s03-ptr", "#s03-win .x", w("in") + 0.1, 0.82, [690, 792], [151, 223]);
    H.shut("#s03-win", shut);
    H.hide(".K-w0", shut + 0.1, 0.3);
    H.draw("#s03-gap", shut + 0.4, 0.8, 0);
  }),
  sfx: (ctx) => [
    { name: "pencil", at: ctx.word("writes"), vol: 0.2 },
    { name: "tick", at: ctx.word("check") + 0.1, vol: 0.2 },
    { name: "keys", at: ctx.word("begins"), vol: 0.16 },
    { name: "lock", at: ctx.word("window") - 0.06, vol: 0.34 },
  ],
};
