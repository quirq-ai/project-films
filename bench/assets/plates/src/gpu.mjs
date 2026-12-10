// gpu: NINE MODELS, ONE CARD. The hook plate (frame 01) and the close (frame 16). The nine
// models on the board (10 Dec 2026) stand in a column, each with its maker, precision and
// size, and nine traces run from them into the one GPU on an engraved graphics card. The
// card is a diagram of a graphics card, not a drawing of the RTX PRO 6000's real board
// (FACTS.md, "Illustrative").
//
// Scene-owned groups (drawn on the scene's own words): X-tags (the nine boxes), X-tagtxt
// (their names), X-lines (the nine traces).
//
//   node assets/plates/src/gpu.mjs

import { W, H, line, circle, rect, path_, P, centreLine, dimLine, hatch, ticks, mono, note, register } from "./lib.mjs";
import { writePlateX } from "./more.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const tags = [], tagtxt = [], lines = [];

// ---------------------------------------------------------------- the card
const B = { x: 640, y: 250, w: 760, h: 340 };
const D = { cx: 1040, cy: 420, s: 120 }; // the GPU die
const SUB = { x: D.cx - D.s / 2 - 24, y: D.cy - D.s / 2 - 24, w: D.s + 48, h: D.s + 48 };

for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(centreLine(B.x - 40, D.cy, B.x + B.w + 60, D.cy));
con.push(centreLine(D.cx, B.y - 26, D.cx, B.y + B.h + 30));
con.push(dimLine(B.x, B.y + B.h + 58, B.x + B.w, B.y + B.h + 58));
con.push(path_(`M${P(B.x, B.y + B.h + 6)}L${P(B.x, B.y + B.h + 66)}M${P(B.x + B.w, B.y + B.h + 6)}L${P(B.x + B.w, B.y + B.h + 66)}`));

main.push(rect(B.x, B.y, B.w, B.h, 12));
const BR = { x: B.x + B.w + 12, y: B.y - 22, w: 22, h: B.h + 44 }; // the I/O bracket
main.push(rect(BR.x, BR.y, BR.w, BR.h, 3));
main.push(path_(`M${P(B.x + B.w, BR.y + 14)}L${P(BR.x, BR.y + 14)}M${P(B.x + B.w, BR.y + BR.h - 14)}L${P(BR.x, BR.y + BR.h - 14)}`));
const EC = { x: 760, y: B.y + B.h, w: 540, h: 32 }; // the edge connector
main.push(path_(`M${P(EC.x, EC.y)}L${P(EC.x, EC.y + EC.h)}L${P(EC.x + 110, EC.y + EC.h)}L${P(EC.x + 110, EC.y + 9)}L${P(EC.x + 126, EC.y + 9)}L${P(EC.x + 126, EC.y + EC.h)}L${P(EC.x + EC.w, EC.y + EC.h)}L${P(EC.x + EC.w, EC.y)}`));
main.push(rect(SUB.x, SUB.y, SUB.w, SUB.h, 6));
main.push(rect(D.cx - D.s / 2, D.cy - D.s / 2, D.s, D.s, 3));
const PW = { x: 1220, y: B.y - 26, w: 90, h: 26 }; // the power connector
main.push(rect(PW.x, PW.y, PW.w, PW.h, 3));

det.push(ticks(EC.x + 8, EC.y + EC.h - 4, EC.x + 104, EC.y + EC.h - 4, 11, 18, 100, -1));
det.push(ticks(EC.x + 132, EC.y + EC.h - 4, EC.x + EC.w - 8, EC.y + EC.h - 4, 44, 18, 100, -1));
det.push(hatch(D.cx - D.s / 2 + 8, D.cy - D.s / 2 + 8, D.s - 16, D.s / 2 - 26, 9, -45));
det.push(hatch(D.cx - D.s / 2 + 8, D.cy + 18, D.s - 16, D.s / 2 - 26, 9, -45));
const mem = [];
for (let i = 0; i < 4; i++) mem.push([D.cx - 104 + i * 54, B.y + 32], [D.cx - 104 + i * 54, B.y + B.h - 66]);
for (let j = 0; j < 2; j++) mem.push([D.cx + 104, D.cy - 52 + j * 62]);
for (const [x, y] of mem) {
  det.push(rect(x, y, 46, 34, 2));
  det.push(hatch(x + 4, y + 4, 38, 26, 6, 45));
}
for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) det.push(rect(1214 + c * 36, B.y + 62 + r * 44, 24, 24, 2));
for (let r = 0; r < 5; r++) det.push(circle(1342, B.y + 74 + r * 44, 7));
for (const [x, y] of [[SUB.x - 18, SUB.y - 18], [SUB.x + SUB.w + 18, SUB.y - 18], [SUB.x - 18, SUB.y + SUB.h + 18], [SUB.x + SUB.w + 18, SUB.y + SUB.h + 18]]) det.push(circle(x, y, 7));
for (let i = 0; i < 4; i++) det.push(rect(BR.x + 5, BR.y + 50 + i * 74, 12, 46, 2));
for (let i = 0; i < 6; i++) det.push(line(PW.x + 12 + i * 13, PW.y + 6, PW.x + 12 + i * 13, PW.y + 20));
for (let i = 0; i < 6; i++) det.push(rect(676 + i * 40, B.y + 26, 26, 12, 2), rect(676 + i * 40, B.y + B.h - 38, 26, 12, 2));

// ---------------------------------------------------------------- nine models, nine traces
const MODELS = [
  ["Qwen4-35B-A3B", "QWEN · BF16 · 35B, 3B ACTIVE"],
  ["gpt-oss-120b", "OPENAI · MXFP4 · 117B, 5.1B ACTIVE"],
  ["Qwen3.5-9B", "QWEN · BF16 · 9B DENSE"],
  ["gpt-oss-20b", "OPENAI · MXFP4 · 21B, 3.6B ACTIVE"],
  ["Gemma-4-26B-A4B", "GOOGLE · BF16 · 25.2B, 3.8B ACTIVE"],
  ["Qwen3.6-35B-A3B", "QWEN · FP8 · 35B, 3B ACTIVE"],
  ["PhoneLLM Mini Alpha 2", "PIPECAT-AI · FP8 · 30B, 3B ACTIVE"],
  ["Qwen3.5-4B", "QWEN · BF16 · 4B DENSE"],
  ["Inkling 2 Mini", "THINKING MACHINES · 26.4B, 3.4B ACTIVE"],
];
const TAG = { x: 40, w: 384, h: 60 };
MODELS.forEach(([name, sub], i) => {
  const y = 180 + i * 72;
  tags.push(rect(TAG.x, y - TAG.h / 2, TAG.w, TAG.h, 8));
  tags.push(circle(TAG.x + TAG.w, y, 4));
  tagtxt.push(mono(TAG.x + 18, y - 3, name, { size: 22, ls: 0.5, weight: 600 }));
  tagtxt.push(mono(TAG.x + 18, y + 19, sub, { size: 13, ls: 1.2 }));
  const t = 360 + i * 15, x0 = TAG.x + TAG.w + 4;
  lines.push(path_(`M${P(x0, y)}C${P(540, y)} ${P(540, t)} ${P(B.x, t)}L${P(SUB.x, t)}`));
});

// ---------------------------------------------------------------- accent: the one card
acc.push(rect(B.x - 12, B.y - 12, B.w + 24, B.h + 24, 18));
acc.push(rect(SUB.x, SUB.y, SUB.w, SUB.h, 6));

// ---------------------------------------------------------------- labels
lbl.push(mono(1020, B.y + B.h + 118, "1× NVIDIA RTX PRO 6000 BLACKWELL · 96 GB", { anchor: "middle", size: 24, ls: 4 }));
lbl.push(note(1020, B.y + B.h + 162, "one card, every run", { anchor: "middle", size: 30 }));
lbl.push(mono(D.cx, D.cy + 6, "GPU", { anchor: "middle", size: 18, ls: 4 }));
lbl.push(mono(1020, B.y - 48, "96 GB OF MEMORY ON ONE BOARD", { anchor: "middle", size: 15, ls: 3 }));

writePlateX("gpu", "Nine models, one card", { con, main, det, acc, lbl }, [
  { name: "lines", w: 1.4, items: lines },
  { name: "tags", w: 2.2, items: tags },
  { name: "tagtxt", w: 0, items: tagtxt },
]);
