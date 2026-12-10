// 06 · Take back, flip, black. The live page, 10 Dec 2026 (FACTS.md): against the doodler
// after 9.Qf3 f5 (f2-tb-before); on "back" the take back button is ringed, the last row
// struck, and the page steps back to your previous turn (f2-tb-after, app.js:400-416); on
// "flip" the board turns round (f2-flip, app.js:398) and its letters run h to a; on "black" a
// new game as black against the club player, which opens 1.Nf3 on its own (b-p01,
// app.js:428-452).

import { mount, side } from "./_nc.mjs";

const CROP = { x: 328, y: 126, w: 640, h: 642 };
const M = { x: 370, y: 206, w: 640 };
const SIDE = { x: 1030, y: 118, w: 344, h: 634 };
const MS = { x: 1440, y: 206, w: 344 };
const IMGS = ["f2-tb-before@2x.png", "f2-tb-after@2x.png", "f2-flip@2x.png", "b-p01@2x.png"];

export default {
  id: "06",
  css: `
#s06 .mount .im1, #s06 .mount .im2, #s06 .mount .im3 { opacity: 0; }
#s06 .callout-label { left: 1060px; }
`,
  html(ctx) {
    const a = mount(ctx, IMGS, CROP, M, { id: "s06-a" });
    const b = mount(ctx, IMGS, SIDE, MS, { id: "s06-b" });
    const ell = (id, box, B, pad = 10) => {
      const [x, y, w, h] = box;
      return `<ellipse pathLength="100" id="${id}" cx="${B.X(x + w / 2)}" cy="${B.Y(y + h / 2)}" rx="${Math.round((w / 2 + pad) * B.s)}" ry="${Math.round((h / 2 + 7) * B.s)}"/>`;
    };
    const s9 = side(9), s8 = side(8), s1 = side(1);
    const row9 = b.Y(s9.row(8) + 14);
    const yBack = b.Y(s9.undo[1] + 17), yFlip = b.Y(s8.flip[1] + 17), yBlack = b.Y(s1.side[1] + 14), yNf3 = b.Y(s1.row(0) + 14);
    const files = a.Y(746) + 14;
    return `${ctx.fig(3, "TAKE BACK, FLIP, PLAY BLACK · LIVE, 10 DEC 2026")}
<div class="rig" id="s06-rig" style="position:absolute;inset:0">
${a.html}
${b.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g id="s06-g1">${ell("s06-c1", s9.undo, b)}<path pathLength="100" id="s06-x1" d="M${b.X(1040)} ${row9}L${b.X(1366)} ${row9}"/><path pathLength="100" id="s06-l1" d="M1300 ${yBack}L1412 ${yBack}"/></g>
  <g id="s06-g2">${ell("s06-c2", s8.flip, b, 8)}<path pathLength="100" id="s06-u2" d="M${a.X(368)} ${files}L${a.X(928)} ${files}"/><path pathLength="100" id="s06-l2" d="M1236 ${yFlip}L1412 ${yFlip}"/></g>
  <g id="s06-g3">${ell("s06-c3", s1.side, b, 8)}<path pathLength="100" id="s06-l3" d="M1272 ${yBlack}L1412 ${yBlack}"/>${ell("s06-c4", [1078, s1.row(0), 52, 28], b, 6)}</g>
</svg>
<div class="callout-label" id="s06-t1" style="top:${yBack - 20}px">back to your turn</div>
<div class="callout-label" id="s06-t2" style="top:${yFlip - 20}px">turned round</div>
<div class="callout-label" id="s06-t3" style="top:${yBlack - 20}px">black: it opens</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-a"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.04);
    tl.fromTo($("#s06-b"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.14);
    tl.fromTo($("#s06-rig"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.012, duration: T, ease: "none" }, S);
    const show = (i, t) => {
      for (const m of ["#s06-a", "#s06-b"]) tl.fromTo($(`${m} .im${i}`), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, t);
    };
    const hide = (ids, t) => tl.fromTo(ids.map((s) => $(s)), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, t);
    // take back
    const tb = k.word(seg, "back") - 0.15;
    k.draw([$("#s06-c1")], tb, 0.4, 0, "power2.inOut");
    k.draw([$("#s06-x1")], tb + 0.15, 0.3, 0, "power2.out");
    k.draw([$("#s06-l1")], tb + 0.2, 0.25, 0, "power2.out");
    k.rise($("#s06-t1"), tb + 0.25, { y: 8, dur: 0.4 });
    show(1, tb + 0.42);
    tl.fromTo($("#s06-x1"), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, tb + 0.42);
    // flip
    const fl = k.word(seg, "flip") - 0.1;
    hide(["#s06-c1", "#s06-l1", "#s06-t1"], fl);
    k.draw([$("#s06-c2")], fl, 0.4, 0, "power2.inOut");
    k.draw([$("#s06-l2")], fl + 0.2, 0.25, 0, "power2.out");
    k.rise($("#s06-t2"), fl + 0.25, { y: 8, dur: 0.4 });
    show(2, fl + 0.3);
    k.draw([$("#s06-u2")], k.word(seg, "board") - 0.05, 0.5, 0, "power2.out");
    // black
    const bl = k.word(seg, "black") - 0.12;
    hide(["#s06-c2", "#s06-l2", "#s06-t2", "#s06-u2"], bl - 0.1);
    show(3, bl);
    k.draw([$("#s06-c3")], bl + 0.1, 0.4, 0, "power2.inOut");
    k.draw([$("#s06-l3")], bl + 0.3, 0.25, 0, "power2.out");
    k.rise($("#s06-t3"), bl + 0.35, { y: 8, dur: 0.4 });
    k.draw([$("#s06-c4")], k.word(seg, "first") - 0.15, 0.45, 0, "power2.inOut");
    k.counter(S + 0.05, "POSITIONS", 3538, 0.5);
    k.counter(bl + 0.1, "POSITIONS", 2533, 0.4);
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("flip") + 0.15, vol: 0.18 }];
  },
};
