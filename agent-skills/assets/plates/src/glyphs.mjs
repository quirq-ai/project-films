// The ten steps of the skill's run (SKILL.md:87-142 on main), shortened to one word each, and
// a small engraved glyph for each: the rail in 01 and 13, the stepper in 08 to 11. Helpers
// only: this file writes no plate.

import { line, circle, rect, path_, file, writing, ticks, centreLine, P } from "./lib.mjs";

export const STEPS = ["READ", "BRIEF", "FACTS", "STORYBOARD", "VOICE", "PLATES", "SCENES", "MUSIC", "GATE", "RENDER"];

/** Glyph n (1 to 10) centred on cx, cy, in a box about 96 x 80. Returns { main, det }. */
export function glyph(n, cx, cy) {
  const main = [], det = [];
  const X = (d) => cx + d, Y = (d) => cy + d;
  switch (n) {
    case 1: {
      // read the product: a browser window inside a viewfinder
      main.push(rect(X(-46), Y(-36), 92, 72, 6));
      main.push(line(X(-46), Y(-22), X(46), Y(-22)));
      for (const d of [-38, -30, -22]) det.push(circle(X(d), Y(-29), 2.4));
      const c = (x, y, sx, sy) => path_(`M${P(X(x), Y(y + 9 * sy))}L${P(X(x), Y(y))}L${P(X(x + 9 * sx), Y(y))}`);
      det.push(c(-30, -13, 1, 1), c(30, -13, -1, 1), c(30, 28, -1, -1), c(-30, 28, 1, -1));
      det.push(circle(X(0), Y(7), 7));
      break;
    }
    case 2: {
      // brief: a page with a title, lines and a quoted passage
      main.push(file(X(-30), Y(-40), 60, 80, 0.3));
      det.push(line(X(-20), Y(-25), X(2), Y(-25)));
      det.push(writing(X(-20), Y(-12), 40, 2, 10, 2));
      det.push(line(X(-20), Y(10), X(-20), Y(30)));
      det.push(writing(X(-14), Y(13), 34, 2, 13, 5));
      break;
    }
    case 3: {
      // facts: a ledger with a tick against every row
      main.push(rect(X(-42), Y(-36), 84, 72, 4));
      for (const d of [-18, 0, 18]) det.push(line(X(-42), Y(d), X(42), Y(d)));
      det.push(line(X(14), Y(-36), X(14), Y(36)));
      for (const r of [-27, -9, 9, 27]) {
        det.push(line(X(-34), Y(r), X(4), Y(r)));
        det.push(path_(`M${P(X(21), Y(r))}L${P(X(26), Y(r + 4))}L${P(X(35), Y(r - 5))}`));
      }
      break;
    }
    case 4: {
      // storyboard: six frame panels with a caption line under each
      for (let r = 0; r < 2; r++)
        for (let c = 0; c < 3; c++) {
          const x = X(-44 + c * 31), y = Y(-32 + r * 34);
          main.push(rect(x, y, 26, 20, 2));
          det.push(line(x, y + 26, x + 18, y + 26));
          det.push((r + c) % 2 ? circle(x + 13, y + 10, 4.5) : line(x + 5, y + 15, x + 21, y + 5));
        }
      break;
    }
    case 5: {
      // voice: a waveform
      const hs = [8, 18, 30, 22, 40, 28, 14, 32, 22, 36, 16, 24, 10];
      hs.forEach((h, i) => main.push(line(X(-42 + i * 7), Y(-h / 2), X(-42 + i * 7), Y(h / 2))));
      break;
    }
    case 6: {
      // plates: three sheets in an exploded stack
      for (const y0 of [-22, 0, 22]) main.push(path_(`M${P(X(-44), Y(y0))}L${P(X(0), Y(y0 - 12))}L${P(X(44), Y(y0))}L${P(X(0), Y(y0 + 12))}Z`));
      det.push(line(X(-44), Y(-22), X(-44), Y(22)));
      det.push(line(X(44), Y(-22), X(44), Y(22)));
      break;
    }
    case 7: {
      // scenes: a timeline of clips with a playhead
      main.push(rect(X(-46), Y(-30), 92, 60, 5));
      for (const [x, y, w] of [[-40, -20, 24], [-12, -20, 30], [22, -20, 18], [-40, 2, 36], [0, 2, 40]]) det.push(rect(X(x), Y(y), w, 14, 2));
      det.push(line(X(8), Y(-27), X(8), Y(27)));
      break;
    }
    case 8: {
      // music: a bed that swells twice, over a baseline with two cues
      main.push(path_(`M${P(X(-46), Y(16))}Q${P(X(-30), Y(16))} ${P(X(-22), Y(-6))}Q${P(X(-16), Y(-26))} ${P(X(-8), Y(4))}Q${P(X(0), Y(18))} ${P(X(12), Y(12))}Q${P(X(22), Y(8))} ${P(X(26), Y(-20))}Q${P(X(32), Y(-32))} ${P(X(38), Y(0))}Q${P(X(42), Y(14))} ${P(X(46), Y(16))}`));
      det.push(line(X(-46), Y(26), X(46), Y(26)));
      det.push(centreLine(X(-15), Y(-32), X(-15), Y(26), [4, 4]));
      det.push(centreLine(X(30), Y(-34), X(30), Y(26), [4, 4]));
      break;
    }
    case 9: {
      // gate: a check inside a ring of ticks
      main.push(circle(X(0), Y(0), 30));
      det.push(path_(`M${P(X(-14), Y(1))}L${P(X(-4), Y(11))}L${P(X(15), Y(-11))}`));
      let d = "";
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        d += `M${P(X(35 * Math.cos(a)), Y(35 * Math.sin(a)))}L${P(X(40 * Math.cos(a)), Y(40 * Math.sin(a)))}`;
      }
      det.push(path_(d));
      break;
    }
    case 10: {
      // render: a film frame with sprocket holes and a play mark
      main.push(rect(X(-46), Y(-32), 92, 64, 4));
      for (let i = 0; i < 7; i++) {
        det.push(rect(X(-40 + i * 13), Y(-28), 7, 5, 1));
        det.push(rect(X(-40 + i * 13), Y(23), 7, 5, 1));
      }
      det.push(rect(X(-36), Y(-18), 72, 36, 2));
      det.push(path_(`M${P(X(-6), Y(-9))}L${P(X(10), Y(0))}L${P(X(-6), Y(9))}Z`));
      break;
    }
  }
  return { main, det };
}

/** Approximate width of a JetBrains Mono label (advance 0.6 em plus letter-spacing). */
export const monoW = (s, size, ls = 0) => s.length * size * 0.6 + (s.length - 1) * ls;

export { ticks };
