// sheet: A HEIGHT WITH NOTHING DRAWN. The first file of the change, .clang-format, as a survey
// of an empty page: where its header, its 503 lines and its 30 gaps would be, at the page's own
// sizes, with the middle left out. Every line is a dashed place, because none is drawn.
//
//   node assets/plates/src/sheet.mjs

import { line, path_, rect, dimLine, centreLine, mono, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { SH, A, B, cutY, endY, CUT } from "./sheet-geo.mjs";

const { x, w } = SH, x1 = x + w, mid = x + w / 2;
const con = [], main = [], det = [], acc = [], lbl = [];
const dashes = (a, b, y, on = 9, off = 7) => { let d = ""; for (let q = a; q < b; q += on + off) d += `M${P(q, y)}L${P(Math.min(b, q + on), y)}`; return path_(d); };
const zig = (y) => { let d = `M${P(x - 14, y)}`; const n = 9, s = (w + 28) / n; for (let i = 0; i < n; i++) d += `L${P(x - 14 + s * (i + 0.36), y - 7)}L${P(x - 14 + s * (i + 0.64), y + 7)}L${P(x - 14 + s * (i + 1), y)}`; return path_(d); };

// ---------------------------------------------------------------- the sheet, cut in the middle
main.push(path_(`M${P(x, cutY + 10)}L${P(x, SH.y)}L${P(x1, SH.y)}L${P(x1, cutY + 10)}`), path_(`M${P(x, cutY + CUT - 10)}L${P(x, endY)}L${P(x1, endY)}L${P(x1, cutY + CUT - 10)}`));
main.push(zig(cutY + 12), zig(cutY + CUT - 12));
con.push(centreLine(mid, SH.y + A[0].h + 8, mid, cutY + 4));
for (const r of [...A, ...B]) {
  if (r.kind === "head") main.push(line(x, r.y + r.h, x1, r.y + r.h));
  if (r.kind === "gap") det.push(rect(x + 8, r.y + (r.px === 48 ? 9 : 0) + 2, w - 16, 34, 5));
  if (r.kind === "row") { det.push(dashes(x, x1, r.y + r.h)); if (r.n) lbl.push(mono(x + 46, r.y + 18, String(r.n), { anchor: "end", size: 18, ls: 0 }), mono(mid + 46, r.y + 18, String(r.n), { anchor: "end", size: 18, ls: 0 })); }
}
det.push(dashes(x, x1, A[2].y));
lbl.push(mono(x + 20, A[0].y + 35, ".clang-format", { size: 24, ls: 0, weight: 600 }));
for (const g of A.filter((r) => r.kind === "gap")) lbl.push(mono(x + 24, g.y + (g.px === 48 ? 9 : 0) + 25, g.n, { size: 18, ls: 0 }));

// ---------------------------------------------------------------- its height, beside it
con.push(line(x - 92, SH.y, x - 10, SH.y), line(x - 92, endY, x - 10, endY));
writePlate("sheet", "One file's height, worked out from its counts", { con, main, det, acc, lbl });

const one = A.filter((r) => r.kind === "row")[3], gap = A.filter((r) => r.kind === "gap")[1];
const span = (r, X) => [line(x1 + 6, r.y, X + 12, r.y), line(x1 + 6, r.y + r.h, X + 12, r.y + r.h)];
appendKeyed("sheet", {
  all: { w: 2.6, items: [dimLine(x - 70, SH.y, x - 70, endY)] },
  one: { w: 2.6, items: [`<path d="M${P(x + 2, one.y)}L${P(x1 - 2, one.y)}L${P(x1 - 2, one.y + one.h)}L${P(x + 2, one.y + one.h)}Z"/>`, ...span(one, x1 + 34), path_(`M${P(x1 + 34, one.y - 24)}L${P(x1 + 34, one.y - 1)}M${P(x1 + 28, one.y - 11)}L${P(x1 + 34, one.y - 1)}L${P(x1 + 40, one.y - 11)}M${P(x1 + 34, one.y + one.h + 24)}L${P(x1 + 34, one.y + one.h + 1)}M${P(x1 + 28, one.y + one.h + 11)}L${P(x1 + 34, one.y + one.h + 1)}L${P(x1 + 40, one.y + one.h + 11)}`)] },
  gap: { w: 2.2, items: [...span(gap, x1 + 34), dimLine(x1 + 34, gap.y, x1 + 34, gap.y + gap.h)] },
});
