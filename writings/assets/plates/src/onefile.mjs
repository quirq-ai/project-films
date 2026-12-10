// onefile: ONE FILE. A post as one HTML file (AGENTS.md:12-16, README.md:35-37): the live
// what-is-quirq/index.html drawn as a tall page with its three parts measured on 10 Dec 2026
// (one inline <style> of 204,947 bytes, the body with 29 <figure>s, two inline <script>s of
// 12,629 bytes; 822,400 bytes in all), the browser it opens in (one request on load, from
// file:// or http://), and what the rule leaves out. Keyed groups, drawn on their words:
//   K-1 the <style> part ("style"), K-2 the <script> part ("script"),
//   K-3 no web fonts ("fonts"), K-4 no libraries ("libraries"), K-5 no build step ("build").
// The strikes carry class "strike" so the scene can put them in the accent.
//
//   node assets/plates/src/onefile.mjs

import { W, H, line, circle, rect, path_, centreLine, hatch, ticks, writing, register, mono, note, writePlate, P, file } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(ticks(98, 150, 98, 840, 46, 5, 5, -1));
con.push(line(1030, 572, 1470, 572));

// ---------------------------------------------------------------- the file
const FX = 130, FY = 150, FW = 470, FH = 690;
main.push(file(FX, FY, FW, FH, 0.1));
lbl.push(mono(FX, 128, "what-is-quirq/index.html", { size: 21, ls: 1 }));
lbl.push(mono(FX + FW, 128, "822,400 B", { anchor: "end", size: 21, ls: 1 }));

// the body: prose and two hand-made figures between the two inline blocks
const BY = 360;
det.push(writing(FX + 34, BY, 400, 4, 22, 2));
for (const [i, y] of [[0, 446], [1, 552]]) {
  det.push(rect(FX + 34, y, 400, 88, 6));
  det.push(line(FX + 34, y + 22, FX + 434, y + 22));
  if (i === 0) {
    for (const x of [FX + 90, FX + 180, FX + 270, FX + 360]) det.push(circle(x, y + 56, 12));
    det.push(path_(`M${P(FX + 102, y + 56)}L${P(FX + 168, y + 56)}M${P(FX + 192, y + 56)}L${P(FX + 258, y + 56)}M${P(FX + 282, y + 56)}L${P(FX + 348, y + 56)}`));
  } else {
    det.push(path_(`M${P(FX + 60, y + 74)}L${P(FX + 140, y + 50)}L${P(FX + 220, y + 62)}L${P(FX + 300, y + 36)}L${P(FX + 410, y + 44)}`));
    det.push(line(FX + 60, y + 78, FX + 410, y + 78));
  }
}
det.push(path_(`M${P(FX + FW - 26, 540)}L${P(FX + FW + 28, 540)}`));
lbl.push(mono(FX + FW + 40, 532, "<body>", { size: 21, ls: 1 }));
lbl.push(note(FX + FW + 40, 568, "prose and 29 figures,", { size: 25 }));
lbl.push(note(FX + FW + 40, 600, "drawn by hand", { size: 25 }));

// ---------------------------------------------------------------- the browser it opens in
const BX = 1030, BYY = 608, BW = 440, BH = 222;
main.push(rect(BX, BYY, BW, BH, 12));
main.push(line(BX, BYY + 36, BX + BW, BYY + 36));
for (const dx of [20, 38, 56]) det.push(circle(BX + dx, BYY + 18, 5));
det.push(rect(BX + 80, BYY + 9, 300, 18, 9));
lbl.push(mono(BX + BW / 2, BYY + 104, "file://  or  http://", { anchor: "middle", size: 22, ls: 1 }));
lbl.push(note(BX + BW / 2, BYY + 150, "opens straight from disk", { anchor: "middle", size: 25 }));
lbl.push(mono(BX + BW / 2, BYY + 194, "ONE REQUEST ON LOAD", { anchor: "middle", size: 18, ls: 3 }));
lbl.push(mono(BX, 164, "LEFT OUT", { size: 19, ls: 5 }));

writePlate("onefile", "One file: a post's style, body and script in one HTML file, and what it leaves out", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed parts
const groups = {};
// K-1: the inline <style>, hatched
{
  const y = FY + 40;
  groups[1] = {
    w: 2.4,
    items: [
      rect(FX + 26, y, 418, 132, 6),
      hatch(FX + 26, y, 418, 132, 14, -40),
      path_(`M${P(FX + FW - 26, y + 66)}L${P(FX + FW + 28, y + 66)}`),
      mono(FX + FW + 40, y + 60, "<style>  inline", { size: 21, ls: 1 }),
      mono(FX + FW + 40, y + 92, "204,947 B", { size: 19, ls: 1 }),
    ],
  };
}
// K-2: the two inline <script>s
{
  const y = FY + FH - 140;
  groups[2] = {
    w: 2.4,
    items: [
      rect(FX + 26, y, 418, 96, 6),
      path_(`M${P(FX + 64, y + 22)}Q${P(FX + 48, y + 22)} ${P(FX + 48, y + 38)}L${P(FX + 48, y + 42)}Q${P(FX + 48, y + 48)} ${P(FX + 40, y + 48)}Q${P(FX + 48, y + 48)} ${P(FX + 48, y + 54)}L${P(FX + 48, y + 58)}Q${P(FX + 48, y + 74)} ${P(FX + 64, y + 74)}`),
      writing(FX + 84, y + 32, 320, 3, 16, 5),
      path_(`M${P(FX + FW - 26, y + 48)}L${P(FX + FW + 28, y + 48)}`),
      mono(FX + FW + 40, y + 42, "<script> x2  inline", { size: 21, ls: 1 }),
      mono(FX + FW + 40, y + 74, "12,629 B", { size: 19, ls: 1 }),
    ],
  };
}
// K-3 to K-5: what the rule leaves out, each struck through
const OUT = [
  [3, 186, "WEB FONTS", 21, 4],
  [4, 318, "EXTERNAL JS · LIBRARIES", 19, 2],
  [5, 450, "BUILD STEP", 21, 4],
];
for (const [k, y, s, size, ls] of OUT) {
  groups[k] = {
    w: 2.4,
    items: [
      rect(BX, y, BW, 78, 39),
      mono(BX + BW / 2, y + 46, s, { anchor: "middle", size, ls }),
      `<path class="strike" d="M${P(BX - 22, y + 66)}L${P(BX + BW + 22, y + 12)}"/>`,
    ],
  };
}
appendKeyed("onefile", groups);
