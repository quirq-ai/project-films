// rules: HOW THE RULES ARE CHECKED. The board is 64 numbers, index 0 = a8 and 63 = h1, white
// positive and black negative (engine.js:5-6,70). legalMoves (engine.js:279-287): generate every
// move the pieces allow (engine.js:194-277), make it, keep it only if the mover's own king is
// not attacked, unmake it. No legal move left: checkmate when in check, else stalemate
// (engine.js:396-400); also drawn by the fifty-move rule, insufficient material and threefold
// repetition (engine.js:403-407). perft.mjs, run on 10 Dec 2026: 22 of 22 published counts match.
// Keyed: K-make (make and its arrow), K-king (the question), K-unmake (unmake, drop, the loop),
// K-keep (its words), K-none (the two ends), K-perft (the check). Accent: KEEP.
//
//   node assets/plates/src/rules.mjs

import { line, circle, path_, mono, note, display, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { pen, penRect, penArrow } from "./pencil.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const K = { make: [], king: [], keep: [], unmake: [], none: [], perft: [] };

// ---------------------------------------------------------------- left: the board as 64 numbers
const BX = 96, BY = 176, BC = 36;
for (let i = 0; i <= 8; i++) {
  con.push(line(BX, BY + i * BC, BX + 8 * BC, BY + i * BC));
  con.push(line(BX + i * BC, BY, BX + i * BC, BY + 8 * BC));
}
main.push(...penRect(BX, BY, 8 * BC, 8 * BC, { seed: 7, amp: 1.0, step: 30, w: 2.6 }));
for (let i = 0; i < 64; i++) {
  const r = Math.floor(i / 8), f = i % 8;
  if ([0, 7, 56, 63, 36].includes(i)) lbl.push(mono(BX + f * BC + BC / 2, BY + r * BC + BC / 2 + 5, String(i), { anchor: "middle", size: 14, ls: 0 }));
  else det.push(circle(BX + f * BC + BC / 2, BY + r * BC + BC / 2, 1.4));
}
lbl.push(mono(BX, BY - 22, "THE BOARD: 64 NUMBERS", { size: 17, ls: 3 }));
lbl.push(note(BX, BY + 8 * BC + 34, "0 is a8, 36 is e4, 63 is h1;", { size: 20 }));
lbl.push(note(BX, BY + 8 * BC + 60, "white pieces positive, black negative", { size: 20 }));

// ---------------------------------------------------------------- the loop
const box = (x, y, w, h, title, sub, seed, into) => {
  into.push(...penRect(x, y, w, h, { seed, amp: 1.2, step: 22, w: 2.6 }));
  lbl.push(mono(x + w / 2, y + h / 2 - 4, title, { anchor: "middle", size: 21, ls: 4 }));
  if (sub) lbl.push(note(x + w / 2, y + h / 2 + 24, sub, { anchor: "middle", size: 19 }));
};
const Y1 = 186, H1 = 96;
box(470, Y1, 250, H1, "GENERATE", "every move the pieces allow", 20, main);
K.make.push(...penArrow(730, Y1 + H1 / 2, 806, Y1 + H1 / 2, { seed: 30, amp: 0.9, step: 20, second: false }));
box(814, Y1, 200, H1, "MAKE", "play it on the board", 21, K.make);
// the question, a diamond
const DX = 1196, DY = Y1 + H1 / 2, DW = 150, DH = 82;
K.king.push(...penArrow(1022, DY, DX - DW - 6, DY, { seed: 31, amp: 0.9, step: 20, second: false }));
K.king.push(...pen([[DX, DY - DH], [DX + DW, DY], [DX, DY + DH], [DX - DW, DY]], { close: true, seed: 32, amp: 1.2, step: 22, w: 2.6 }));
K.king.push(mono(DX, DY - 6, "OWN KING", { anchor: "middle", size: 19, ls: 3 }));
K.king.push(mono(DX, DY + 20, "ATTACKED?", { anchor: "middle", size: 19, ls: 3 }));
// yes: drop it
K.king.push(...penArrow(DX + DW + 4, DY, 1428, DY, { seed: 33, amp: 0.9, step: 20, second: false }));
K.king.push(note(DX + DW + 36, DY - 14, "yes", { anchor: "middle", size: 19 }));
K.king.push(...penRect(1436, DY - 34, 120, 68, { seed: 34, amp: 1.1, step: 22, second: false }));
K.king.push(mono(1496, DY + 7, "DROP", { anchor: "middle", size: 20, ls: 4 }));
K.king.push(...pen([[1452, DY + 18], [1540, DY - 18]], { seed: 35, amp: 1.0, step: 20, second: false }));
// no: keep it (the accent)
acc.push(...penArrow(DX, DY + DH + 4, DX, 410, { seed: 36, amp: 0.8, step: 16, second: false }));
acc.push(...penRect(DX - 100, 418, 200, 84, { seed: 37, amp: 1.2, step: 22, second: false }));
K.king.push(note(DX + 18, DY + DH + 34, "no", { size: 19 }));
K.keep.push(mono(DX, 456, "KEEP", { anchor: "middle", size: 21, ls: 4 }));
K.keep.push(note(DX, 482, "a legal move", { anchor: "middle", size: 19 }));
// unmake, then the next move
K.unmake.push(...penArrow(DX - 104, 460, 1022, 460, { seed: 38, amp: 0.9, step: 20, second: false }));
K.unmake.push(...penRect(814, 418, 200, 84, { seed: 39, amp: 1.2, step: 22, w: 2.6 }));
K.unmake.push(mono(914, 456, "UNMAKE", { anchor: "middle", size: 21, ls: 4 }));
K.unmake.push(note(914, 482, "put it back", { anchor: "middle", size: 19 }));
K.unmake.push(...penArrow(1496, DY + 38, 1496, 540, { seed: 40, amp: 0.8, step: 20, second: false, head: 0.01 }));
K.unmake.push(...penArrow(1496, 540, 914, 540, { seed: 41, amp: 0.9, step: 24, second: false, head: 0.01 }));
K.unmake.push(...penArrow(914, 540, 914, 508, { seed: 42, amp: 0.6, step: 10, second: false }));
K.unmake.push(...penArrow(808, 460, 595, 460, { seed: 43, amp: 0.9, step: 20, second: false, head: 0.01 }));
K.unmake.push(...penArrow(595, 460, 595, Y1 + H1 + 8, { seed: 44, amp: 0.8, step: 20, second: false }));
K.unmake.push(note(605, 400, "the next move", { size: 19 }));
lbl.push(note(1010, 594, "castling: king and rook unmoved, the squares between empty, the king not in check or crossing an attacked square · en passant · promotion to Q, R, B or N", { anchor: "middle", size: 19 }));
con.push(line(470, 568, 1556, 568));

// ---------------------------------------------------------------- bottom: when no move is left
const NY0 = 650;
K.none.push(mono(96, NY0, "NO LEGAL MOVE LEFT", { size: 17, ls: 3 }));
K.none.push(...pen([[150, NY0 + 14], [150, NY0 + 92], [190, NY0 + 92]], { seed: 50, amp: 0.8, step: 18, second: false }));
K.none.push(...pen([[150, NY0 + 40], [190, NY0 + 40]], { seed: 51, amp: 0.8, step: 18, second: false }));
K.none.push(note(202, NY0 + 47, "in check: checkmate", { size: 24 }));
K.none.push(note(202, NY0 + 99, "not in check: stalemate", { size: 24 }));
lbl.push(mono(560, NY0, "ALSO A DRAW", { size: 17, ls: 3 }));
lbl.push(note(560, NY0 + 47, "fifty moves with no capture or pawn move", { size: 21 }));
lbl.push(note(560, NY0 + 99, "the same position three times", { size: 21 }));
lbl.push(note(560, NY0 + 151, "not enough pieces left to mate", { size: 21 }));
lbl.push(mono(96, NY0 + 151, "engine.js:396-409", { size: 16, ls: 1 }));

// ---------------------------------------------------------------- the check: perft
K.perft.push(...penRect(1090, NY0 - 34, 466, 214, { seed: 60, amp: 1.2, step: 24, second: false }));
K.perft.push(mono(1114, NY0, "PERFT.MJS · RUN 10 DEC 2026", { size: 15, ls: 2 }));
K.perft.push(display(1114, NY0 + 78, "4,865,609", { size: 64 }));
K.perft.push(note(1114, NY0 + 112, "positions five turns from the start,", { size: 20 }));
K.perft.push(note(1114, NY0 + 138, "as published; 22 of 22 counts match", { size: 20 }));

writePlate("rules", "How the rules are checked: make the move, test the king, unmake it", { con, main, det, acc, lbl });
appendKeyed("rules", Object.fromEntries(Object.entries(K).map(([k, items]) => [k, { w: 2.2, items }])));
