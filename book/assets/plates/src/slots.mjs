// slots: OPEN SLOTS, WORKED OUT. One illustrative week under Book's example settings
// (config/booking.example.json): weekly hours mon to fri 10:00 to 13:00 and 15:00 to 18:00,
// a 30 minute grid, a 15 minute buffer around busy times, 12 hours' notice (now is Monday
// morning, so Monday is out), 21 days ahead. The open slots (the accent) are computed here
// with the rule in src/slots.js:88-112, so the drawing is the rule applied, not a guess.
// Keyed groups (K-hours, K-buffer, K-notice, K-weeks, K-open) land on the narrator's words.
//
//   node assets/plates/src/slots.mjs

import { W, H, line, rect, path_, P, hatch, ticks, register, mono, note, writePlate, dimLine } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const K = { hours: [], buffer: [], notice: [], weeks: [], open: [] };

const DAYS = ["MON", "TUE", "WED", "THU", "FRI"];
const X0 = 250, CW = 160, X1 = X0 + CW * 5;
const x = (d) => X0 + d * CW;
const y = (h) => 140 + (h - 9) * 56;
const HOURS = [[10, 13], [15, 18]];
const BUSY = [[1, 11, 12], [2, 15.5, 17], [3, 10, 11], [3, 16, 17], [4, 12, 13]]; // [day, from, to], illustrative
const BUF = 0.25, STEP = 0.5, DUR = 0.5;

// ---------------------------------------------------------------- construction
for (let h = 9; h <= 19; h++) con.push(line(X0, y(h), X1, y(h)));
for (let d = 0; d <= 5; d++) con.push(line(x(d), y(9), x(d), y(19)));
con.push(ticks(X0, y(9), X0, y(19), 20, 5, 2, 1));
for (const [px, py] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(px, py, 14));

// ---------------------------------------------------------------- the weekly hours (main)
for (let d = 0; d < 5; d++) for (const [a, b] of HOURS) main.push(rect(x(d) + 12, y(a), 136, y(b) - y(a), 6));

// ---------------------------------------------------------------- busy times from the calendar (detail)
for (const [d, a, b] of BUSY) {
  det.push(rect(x(d) + 12, y(a), 136, y(b) - y(a), 4));
  det.push(hatch(x(d) + 12, y(a), 136, y(b) - y(a), 8, -45));
}

// ---------------------------------------------------------------- the open slots (accent): the rule applied
let open = 0;
for (let d = 1; d < 5; d++) {
  for (const [a, b] of HOURS) {
    for (let s = a; s + DUR <= b; s += STEP) {
      const e = s + DUR;
      if (BUSY.some(([bd, bs, be]) => bd === d && s < be + BUF && e + BUF > bs)) continue;
      acc.push(rect(x(d) + 22, y(s) + 5, 116, 18, 5));
      open++;
    }
  }
}

// ---------------------------------------------------------------- labels (static)
DAYS.forEach((n, d) => lbl.push(mono(x(d) + CW / 2, 118, n, { anchor: "middle", size: 20, ls: 4 })));
for (let h = 10; h <= 19; h++) lbl.push(mono(X0 - 16, y(h) + 6, `${h}:00`, { anchor: "end", size: 16, ls: 1 }));
{
  // busy: Friday's block
  const bx = x(4) + 148, by = (y(12) + y(13)) / 2;
  det.push(path_(`M${P(bx, by)}L${P(1092, 352)}L${P(1112, 352)}`));
  lbl.push(mono(1124, 358, "BUSY, FROM YOUR CALENDAR", { size: 19, ls: 2 }));
}
lbl.push(mono(1124, 806, "EXAMPLE SETTINGS", { size: 15, ls: 3 }));

// ---------------------------------------------------------------- keyed: on the narrator's words
// "open": the slots' label
{
  const sx = x(4) + 138, sy = y(15) + 14;
  K.open.push(path_(`M${P(sx, sy)}L${P(1092, 478)}L${P(1112, 478)}`));
  K.open.push(mono(1124, 484, "OPEN, EVERY 30 MIN", { size: 19, ls: 2 }));
}
// "hours": the windows' label
{
  const hx = x(4) + 148, hy = y(17.25);
  K.hours.push(path_(`M${P(hx, hy)}L${P(1092, 604)}L${P(1112, 604)}`));
  K.hours.push(mono(1124, 610, "YOUR HOURS", { size: 19, ls: 2 }));
  K.hours.push(note(1124, 646, "Mon to Fri, 10:00 to 13:00", { size: 23 }));
  K.hours.push(note(1124, 676, "and 15:00 to 18:00", { size: 23 }));
}
// "buffer": a dashed margin around every busy block, and its label
const dashedRect = (x0, y0, w, h, dash = 7, gap = 5) => {
  let d = "";
  const edge = (ax, ay, bx, by) => {
    const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L;
    for (let t = 0; t < L; t += dash + gap) {
      const e = Math.min(L, t + dash);
      d += `M${P(ax + ux * t, ay + uy * t)}L${P(ax + ux * e, ay + uy * e)}`;
    }
  };
  edge(x0, y0, x0 + w, y0); edge(x0 + w, y0, x0 + w, y0 + h); edge(x0 + w, y0 + h, x0, y0 + h); edge(x0, y0 + h, x0, y0);
  return path_(d);
};
for (const [d, a, b] of BUSY) K.buffer.push(dashedRect(x(d) + 6, y(a - BUF), 148, y(b + BUF) - y(a - BUF)));
{
  const fx = x(4) + 154, fy = y(12 - BUF) + 6;
  K.buffer.push(path_(`M${P(fx, fy)}L${P(1092, 238)}L${P(1112, 238)}`));
  K.buffer.push(mono(1124, 244, "15 MIN BUFFER", { size: 19, ls: 2 }));
}
// "notice": now is Monday morning; twelve hours on, Monday's hours are gone
for (const [a, b] of HOURS) K.notice.push(hatch(x(0) + 12, y(a), 136, y(b) - y(a), 11, 45));
K.notice.push(mono(x(0) + CW / 2, (y(13) + y(15)) / 2 - 4, "12 H", { anchor: "middle", size: 21, ls: 3, weight: 600 }));
K.notice.push(mono(x(0) + CW / 2, (y(13) + y(15)) / 2 + 24, "NOTICE", { anchor: "middle", size: 19, ls: 3 }));
K.notice.push(path_(`M${P(X0 - 66, y(9) - 6)}L${P(X0 - 6, y(9) - 6)}L${P(X0 - 6, y(9) + 10)}`));
K.notice.push(mono(X0 - 72, y(9) - 1, "NOW", { anchor: "end", size: 16, ls: 2, weight: 600 }));
// "weeks": the 21-day horizon, three weeks of days under the grid
for (let i = 0; i < 21; i++) {
  const wx = X0 + i * 38, weekend = i % 7 >= 5;
  K.weeks.push(weekend ? rect(wx + 6, 748, 20, 20, 3) : rect(wx, 742, 32, 32, 4));
}
K.weeks.push(dimLine(X0, 796, X0 + 20 * 38 + 32, 796));
K.weeks.push(mono(X0 + (20 * 38 + 32) / 2, 830, "21 DAYS AHEAD", { anchor: "middle", size: 19, ls: 3 }));

writePlate("slots", `Open slots: hours, busy times, a buffer, notice and a horizon (${open} open in the example week)`, { con, main, det, acc, lbl });
appendKeyed("slots", {
  open: { w: 1.4, items: K.open },
  hours: { w: 1.4, items: K.hours },
  buffer: { w: 1.6, items: K.buffer },
  notice: { w: 1.3, items: K.notice },
  weeks: { w: 1.6, items: K.weeks },
});
console.log(`open slots in the example week: ${open}`);
