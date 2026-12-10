// status: STATUS IN THE MARKUP. How a claim's epistemic status is marked (AGENTS.md:61-64,
// README.md 5.4, what-is-quirq/section-2-spec.md:4-6, the live pages' own classes): a
// .status-pill in a figure's head, from the claim ledger (derived, illustrative, open); an
// inline badge at the start of a paragraph, span.src for sourced and span.recon for the
// author's reconstruction (codex-session); and the closing .footnote that says what is
// sourced, what is the author's own, and what was not verified. Keyed groups:
//   K-1 the pills ("pills"), K-2 the badges ("badges"), K-3 the footnote ("footnote"),
//   K-4 its last row, "not verified", in the accent ("verified").
//
//   node assets/plates/src/status.mjs

import { W, H, line, circle, rect, path_, writing, register, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
const COLS = [[110, 430], [585, 430], [1060, 430]];
for (const [x, w] of COLS) con.push(line(x, 196, x + w, 196));
con.push(line(555, 170, 555, 830));
con.push(line(1030, 170, 1030, 830));

// ---------------------------------------------------------------- headers
lbl.push(mono(110, 176, "ON A FIGURE", { size: 20, ls: 5 }));
lbl.push(mono(585, 176, "ON A PARAGRAPH", { size: 20, ls: 5 }));
lbl.push(mono(1060, 176, "AT THE END", { size: 20, ls: 5 }));

// ---------------------------------------------------------------- a: a figure's head
main.push(rect(110, 236, 430, 96, 10));
main.push(path_(`M${P(134, 270)}L${P(240, 270)}`));
main.push(path_(`M${P(134, 300)}L${P(330, 300)}`));
det.push(line(110, 332, 540, 332));
det.push(writing(134, 366, 380, 2, 24, 1));
lbl.push(mono(110, 470, "span.figure-status", { size: 19, ls: 1 }));
lbl.push(note(110, 760, "the claim ledger", { size: 25 }));

// ---------------------------------------------------------------- b: paragraphs with a badge
for (const [i, y] of [[0, 236], [1, 456]]) {
  det.push(writing(585 + 150, y + 16, 270, 1, 24, 30 + i));
  det.push(writing(585, y + 52, 430, 4, 26, 40 + i));
}
lbl.push(mono(585, 400, "span.src", { size: 19, ls: 1 }));
lbl.push(note(705, 400, "sourced", { size: 25 }));
lbl.push(mono(585, 620, "span.recon", { size: 19, ls: 1 }));
lbl.push(note(729, 620, "the author's reconstruction", { size: 25 }));
lbl.push(note(585, 700, "as in the Codex teardown", { size: 25 }));

// ---------------------------------------------------------------- c: the end of a page
main.push(rect(1060, 236, 430, 560, 10));
det.push(writing(1086, 276, 380, 6, 26, 7));
det.push(line(1086, 448, 1220, 448));
lbl.push(mono(1086, 482, ".footnote", { size: 19, ls: 1 }));

writePlate("status", "Status in the markup: a pill on a figure, a badge on a paragraph, a closing footnote", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed parts
const pill = (x, y, w, s) => [rect(x, y, w, 40, 20), mono(x + w / 2, y + 27, s, { anchor: "middle", size: 18, ls: 2 })];
const groups = {
  // K-1: the pill in the head, and the ledger's three values
  1: {
    w: 2.4,
    items: [
      rect(390, 258, 126, 40, 20),
      path_(`M${P(412, 278)}L${P(494, 278)}`),
      ...pill(110, 520, 170, "DERIVED"),
      ...pill(110, 584, 220, "ILLUSTRATIVE"),
      ...pill(110, 648, 120, "OPEN"),
    ],
  },
  // K-2: a sourced badge and a reconstruction badge
  2: {
    w: 2.4,
    items: [
      rect(585, 240, 130, 34, 17),
      mono(650, 263, "DOCUMENTED", { anchor: "middle", size: 15, ls: 1 }),
      rect(585, 460, 130, 34, 17),
      rect(590, 465, 120, 24, 12),
      mono(650, 482, "OS DESIGN", { anchor: "middle", size: 15, ls: 1 }),
    ],
  },
  // K-3: the footnote's first two rows
  3: {
    w: 2.4,
    items: [
      circle(1100, 540, 11),
      path_(`M${P(1094, 540)}L${P(1099, 545)}L${P(1107, 535)}`),
      mono(1128, 547, "SOURCED", { size: 19, ls: 3 }),
      circle(1100, 610, 11),
      path_(`M${P(1094, 610)}L${P(1106, 610)}`),
      mono(1128, 617, "THE AUTHOR'S OWN", { size: 19, ls: 3 }),
    ],
  },
  // K-4: what was not verified, the accent
  4: {
    w: 3.0,
    items: [
      circle(1100, 680, 11),
      path_(`M${P(1100, 674)}L${P(1100, 681)}M${P(1100, 686)}L${P(1100, 687)}`),
      mono(1128, 687, "NOT VERIFIED", { size: 19, ls: 3 }),
    ],
  },
};
appendKeyed("status", groups);
