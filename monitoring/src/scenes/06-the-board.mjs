// 06 · The board. The live Board (10 Dec 2026): the qq infra board and the first notes of "Not
// in any registry". A note is tinted by its repo's worst state, and unknown stays plain paper
// with a dashed edge (components/board-notes.tsx:11-16); today every one of the 58 is unknown,
// each note saying "token rejected", which chapter II explains. Callouts land on "note",
// "paper" and "unknown", with the labels written into the board's own empty corner.

import { mount } from "./_mount.mjs";

// qq infra and the first row of "Not in any registry", 1x capture pixels (raw-board).
const CROP = { x: 222, y: 2002, w: 1156, h: 500 };
const M = { x: 280, y: 222, w: 1360 };

export default {
  id: "06",
  css: `
`,
  html(ctx) {
    const m = mount(ctx, "raw-board@2x.png", CROP, M, { id: "s06-m" });
    const { X, Y } = m;
    const inst = [X(243), Y(2242), X(418), Y(2317)];
    const rb = [X(431), Y(2152), X(606), Y(2227)];
    const unk = { cx: X(1226), cy: Y(2036), rx: Math.round(58 * m.s), ry: Math.round(17 * m.s) };
    const yA = Y(2262), yB = Y(2302);
    return `${ctx.fig(3, "THE BOARD · LIVE, 10 DEC 2026")}
<div class="rig" id="s06-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s06-c1" x="${inst[0]}" y="${inst[1]}" width="${inst[2] - inst[0]}" height="${inst[3] - inst[1]}" rx="8"/>
  <path pathLength="100" id="s06-l1" d="M${inst[2] + 4} ${yB}L${X(446)} ${yB}"/>
  <rect pathLength="100" id="s06-c2" x="${rb[0]}" y="${rb[1]}" width="${rb[2] - rb[0]}" height="${rb[3] - rb[1]}" rx="8"/>
  <path pathLength="100" id="s06-l2" d="M${X(518)} ${rb[3] + 4}L${X(518)} ${yA}L${X(632)} ${yA}"/>
  <ellipse pathLength="100" id="s06-c3" cx="${unk.cx}" cy="${unk.cy}" rx="${unk.rx}" ry="${unk.ry}"/>
  <path pathLength="100" id="s06-l3" d="M${unk.cx + unk.rx + 4} ${unk.cy}L${X(1366)} ${unk.cy}L${X(1366)} ${yA}L${X(1352)} ${yA}"/>
</svg>
<div class="callout-label" id="s06-t1" style="left:${X(452)}px;top:${yB - 21}px">one note per repo</div>
<div class="callout-label" id="s06-t2" style="left:${X(640)}px;top:${yA - 21}px">plain paper, a dashed edge: unknown</div>
<div class="callout-label" id="s06-t3" style="right:${1920 - X(1346)}px;top:${yA - 21}px;text-align:right">all 58, today</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s06-rig"), { scale: 1, transformOrigin: "40% 40%" }, { scale: 1.02, duration: T, ease: "none" }, S);
    const t1 = k.word(seg, "note,") - 0.15;
    k.draw([$("#s06-c1")], t1, 0.6, 0, "power2.inOut");
    k.draw([$("#s06-l1")], t1 + 0.35, 0.4, 0, "power2.out");
    k.rise($("#s06-t1"), t1 + 0.6, { y: 10, dur: 0.5 });
    const t2 = k.word(seg, "plain") - 0.15;
    k.draw([$("#s06-c2")], t2, 0.6, 0, "power2.inOut");
    k.draw([$("#s06-l2")], t2 + 0.35, 0.4, 0, "power2.out");
    k.rise($("#s06-t2"), t2 + 0.6, { y: 10, dur: 0.5 });
    const t3 = k.word(seg, "fifty-eight") - 0.15;
    k.draw([$("#s06-c3")], t3, 0.6, 0, "power2.inOut");
    k.draw([$("#s06-l3")], t3 + 0.35, 0.3, 0, "power2.out");
    k.rise($("#s06-t3"), t3 + 0.5, { y: 10, dur: 0.5 });
  },
};
