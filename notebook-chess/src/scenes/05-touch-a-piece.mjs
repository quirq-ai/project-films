// 05 · Touch a piece. The live board against the doodler after 5...d5 (10 Dec 2026, FACTS.md,
// f2-p10 then f2-select-10): on "piece" the c3 knight is touched and the page draws its ring,
// a dot on each square it can go to (a4, b5, e2, b1) and a red circle on what it can take (the
// d5 pawn) (app.js:148-172). The dots are ringed on "dots", the capture on "red"; on "Every"
// the scoresheet arrives beside the board (app.js:231-246), its newest move, d5, in red.

import { mount, sq } from "./_nc.mjs";

const CROP = { x: 328, y: 126, w: 640, h: 642 };
const M = { x: 370, y: 206, w: 640 };
const SHEET = { x: 1030, y: 118, w: 344, h: 188 };
const MS = { x: 1340, y: 404, w: 450 };

export default {
  id: "05",
  css: `
#s05 .mount .im1 { opacity: 0; }
#s05 .callout-label.l { right: ${1920 - 340}px; text-align: right; }
`,
  html(ctx) {
    const a = mount(ctx, ["f2-p10@2x.png", "f2-select-10@2x.png"], CROP, M, { id: "s05-a" });
    const b = mount(ctx, "f2-select-10@2x.png", SHEET, MS, { id: "s05-b" });
    const P = (name) => { const [x, y] = sq(name); return [a.X(x), a.Y(y)]; };
    const dots = ["a4", "b5", "e2", "b1"].map((n, i) => { const [x, y] = P(n); return `<circle pathLength="100" class="s05-dot" id="s05-d${i}" cx="${x}" cy="${y}" r="17"/>`; }).join("");
    const [a4x, a4y] = P("a4");
    const [d5x, d5y] = P("d5");
    // the newest move on the sheet: d5, black's fifth (row 5, black column)
    const nx = b.X(1240), ny = b.Y(155 + 29 * 4 + 14);
    return `${ctx.fig(2, "TOUCH A PIECE · LIVE, 10 DEC 2026")}
<div class="rig" id="s05-rig" style="position:absolute;inset:0">
${a.html}
${b.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${dots}
  <path pathLength="100" id="s05-l1" d="M${a4x - 20} ${a4y}L346 ${a4y}"/>
  <circle pathLength="100" id="s05-c2" cx="${d5x}" cy="${d5y}" r="40"/>
  <path pathLength="100" id="s05-l2" d="M${d5x + 42} ${d5y}L1052 ${d5y}"/>
  <ellipse pathLength="100" id="s05-c3" cx="${nx}" cy="${ny}" rx="40" ry="24"/>
</svg>
<div class="callout-label l" id="s05-t1" style="top:${a4y - 20}px">where it can go</div>
<div class="callout-label" id="s05-t2" style="left:1062px;top:${d5y - 20}px">what it can take</div>
<div class="callout-label" id="s05-t3" style="left:${MS.x}px;top:${MS.y - 64}px">every move, the newest in red</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s05-a"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s05-a-cam"), { scale: 1, transformOrigin: "40% 60%" }, { scale: 1.025, duration: T, ease: "none" }, S);
    tl.fromTo($("#s05-a .im1"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, k.word(seg, "piece") - 0.05);
    const d = k.word(seg, "dots") - 0.1;
    k.draw(Array.from(el.querySelectorAll(".s05-dot")), d, 0.45, 0.5, "power2.inOut");
    k.draw([$("#s05-l1")], d + 0.45, 0.35, 0, "power2.out");
    k.rise($("#s05-t1"), d + 0.6, { y: 10, dur: 0.5 });
    const r = k.word(seg, "red") - 0.1;
    k.draw([$("#s05-c2")], r, 0.55, 0, "power2.inOut");
    k.draw([$("#s05-l2")], r + 0.4, 0.35, 0, "power2.out");
    k.rise($("#s05-t2"), r + 0.55, { y: 10, dur: 0.5 });
    const e = k.word(seg, "Every") - 0.2;
    tl.fromTo($("#s05-b"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, e);
    k.rise($("#s05-t3"), e + 0.4, { y: 10, dur: 0.5 });
    k.draw([$("#s05-c3")], k.word(seg, "scoresheet") + 0.05, 0.5, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("dots") - 0.05, vol: 0.12 }];
  },
};
