// 01 WHAT DID YOU LOSE? A terminal window in the middle of a task: its words are only strokes of
// light here, so that nothing has to be read in the second and a half it is open. It shuts, its
// place stays empty, and the question is asked (the same words in the same place as in 18).
import { dashedBox } from "../../assets/plates/src/objects.mjs";
import { css, glass, labPx, len, motion, overPx, pointer, question, stroke } from "./_kit.mjs";

const sc = "#s01", W = { x: 500, y: 396, w: 920, h: 452 };
// words as strokes: [indent, lengths...]
const LINES = [[34, 92, 30, 64, 48, 92, 110], [34, 70, 120, 36, 88, 140], [0, 48, 96, 60, 84], [0, 130], [0, 64, 40, 88, 52, 108], [0, 160], [0, 56, 72, 118, 40], [0, 60, 84, 96, 52, 70, 64], [0, 88, 44, 72, 36, 96]];
const lines = LINES.map((l, i) => { let x = 24 + l[0], d = ""; for (const w of l.slice(1)) { d += `M${x} ${34 + i * 39}H${x + w}`; x += w + 18; } return stroke(d, `s01-g${i}`, i > 6 ? "lit" : ""); });

export default {
  id: "01",
  css: `
${css(sc)}
${sc} .glass .body { padding: 0; }
${sc} .glass .ov path { stroke: var(--glow); stroke-width: 7; opacity: .42; }
${sc} .glass .ov path.lit { opacity: 1; stroke: var(--surface); filter: drop-shadow(0 0 7px color-mix(in oklab, var(--glow) 80%, transparent)); }
${sc} .place path { stroke: var(--ink2); stroke-width: 2; }
`,
  html(ctx) {
    return `
${overPx([len(dashedBox(W.x, W.y, W.w, W.h, 16, 12), "s01-gap")], "place")}
${glass("s01-win", `left:${W.x}px;top:${W.y}px;width:${W.w}px;height:${W.h}px`, "", `<svg class="ov" style="left:0;top:40px;width:${W.w}px;height:${W.h - 40}px" viewBox="0 0 ${W.w} ${W.h - 40}"><path pathLength="100" d="M26 26L36 34L26 42"/>${lines.join("")}</svg>`)}
${question("s01")}
${labPx("s01-where", 960, 862, "IN A TERMINAL", { at: "c", cls: "mut" })}
${pointer("s01-ptr")}`;
  },
  motion: motion(function (tl, S, T, k, seg, el, H) {
    // two lines are still being written when the window goes
    H.draw("#s01-g7", S + 0.05, 0.62, 0);
    H.draw("#s01-g8", S + 0.7, 0.8, 0);
    H.show("#s01-where", S + 0.2, 0.4);
    H.point("#s01-ptr", "#s01-win .x", S + 0.3, 0.95, [1180, 742], [521, 414]);
    H.shut("#s01-win", S + 1.42);
    H.draw("#s01-gap", S + 1.82, 0.9, 0);
    H.rise("#s01-q0", H.w("What") - 0.06, { y: 26, dur: 0.55 });
    H.rise("#s01-q1", H.w("did") - 0.06, { y: 26, dur: 0.55 });
    H.rise("#s01-q2", H.w("lose") - 0.06, { y: 26, dur: 0.6 });
  }),
  sfx: (ctx) => [
    { name: "keys", at: ctx.seg.start + 0.08, vol: 0.16 },
    { name: "lock", at: ctx.seg.start + 1.4, vol: 0.34 },
  ],
};
