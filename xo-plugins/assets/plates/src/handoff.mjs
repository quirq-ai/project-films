// handoff: hand a task off (FACTS.md "F09"), from the agents-hub skill (AH:8-9, 30-86). Claude
// Code starts a task with POST $HUB/api/tasks and an Idempotency-Key, the body the skill's own
// example (AH:38-41, so an EXAMPLE here); every task is a chat on your hub with its own sandbox
// (AH:8-9), a cloud sandbox that can work on GitHub as you (AH:3); later, when you ask (AH:74),
// Claude reads it with GET $HUB/api/tasks/ID: {task: {status ...}, result: {summary, links,
// error}} (AH:49-52, 78-79). Under them, the skill's seven calls (AH:38-67): the base layers.
// Keyed: K-1 Claude Code, K-2 the start call, K-3 your hub, K-4 the task, K-5 its sandbox,
// K-6 the read, later, K-7 the result (accent).
//
//   node assets/plates/src/handoff.mjs

import { line, circle, rect, path_, centreLine, register, mono, note, writePlate, P, arrowHead, ticks, hatch, writing } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const CX = 70, CY = 150, CW = 500, CH = 300; // Claude Code
const HX = 700, HY = 150, HW = 830, HH = 400; // your hub
const RX = 70, RY = 560, RW = 500, RH = 250; // the result, later
const TX = 700, TY = 624; // the seven calls

// ---------------------------------------------------------------- construction
con.push(centreLine(CX + CW + 8, 290, HX - 8, 290, [10, 8]));
con.push(line(TX, TY - 14, 1530, TY - 14));
con.push(ticks(40, 160, 40, 820, 66, 6, 5, 1));
for (const [x, y] of [[40, 40], [1560, 40], [40, 960], [1560, 960]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the seven calls (base layers)
const CALLS = [
  ["start", "POST", "/api/tasks"],
  ["list", "GET", "/api/tasks"],
  ["read", "GET", "/api/tasks/ID"],
  ["follow up", "POST", "/api/tasks/ID/messages"],
  ["stop", "POST", "/api/tasks/ID/stop"],
  ["events", "GET", "/api/tasks/ID/events?after=0"],
  ["tear down", "DELETE", "/api/tasks/ID"],
];
const rowY = (i) => TY + 40 + i * 28;
lbl.push(mono(TX, TY - 26, "THE SKILL'S SEVEN CALLS", { size: 19, ls: 4, weight: 600 }));
lbl.push(note(TX + 372, TY - 26, "each one Bash command, with the saved token", { size: 21 }));
CALLS.forEach(([n, m, p], i) => {
  lbl.push(mono(TX, rowY(i), n, { size: 19, ls: 0.2, weight: 600 }));
  lbl.push(mono(TX + 132, rowY(i), m, { size: 19, ls: 0.2 }));
  lbl.push(mono(TX + 222, rowY(i), "$HUB" + p, { size: 19, ls: 0 }));
});
det.push(path_(`M${P(TX + 400, rowY(0) - 6)}H${TX + 444}`));
lbl.push(note(TX + 456, rowY(0), "a retry can't start it twice", { size: 21 }));
det.push(path_(`M${P(TX + 420, rowY(6) - 6)}H${TX + 444}`));
lbl.push(note(TX + 456, rowY(6), "deletes its sandbox and history", { size: 21 }));

writePlate("handoff", "Hand a task off: start it on your hub, read the result later", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const shadow = (x, y, w, h) => [path_(`M${P(x + w, y + 14)}V${y + h}`), hatch(x + w + 2, y + 14, 10, h - 6, 5, -45)];
const groups = {
  // Claude Code
  1: {
    items: [
      rect(CX, CY, CW, CH, 14),
      line(CX, CY + 40, CX + CW, CY + 40),
      circle(CX + 22, CY + 20, 5),
      circle(CX + 40, CY + 20, 5),
      circle(CX + 58, CY + 20, 5),
      ...shadow(CX, CY, CW, CH),
      mono(CX + 88, CY + 27, "CLAUDE CODE", { size: 18, ls: 3, weight: 600 }),
    ],
  },
  // the start call, the skill's own example
  2: {
    items: [
      path_(`M${P(CX + CW + 8, 290)}H${HX - 10}` + arrowHead(HX - 10, 290, 0, 12)),
      mono(CX + 26, CY + 84, "POST $HUB/api/tasks", { size: 21, ls: 0, weight: 600 }),
      mono(CX + 26, CY + 114, "Idempotency-Key: …", { size: 18, ls: 0 }),
      mono(CX + 26, CY + 156, '{"title": "Fix issue 12",', { size: 18, ls: 0 }),
      mono(CX + 40, CY + 184, '"text": "Fix issue 12 in owner/repo', { size: 18, ls: 0 }),
      mono(CX + 40, CY + 212, '  and open a pull request.",', { size: 18, ls: 0 }),
      mono(CX + 40, CY + 240, '"repo": "owner/repo"}', { size: 18, ls: 0 }),
      mono(CX + CW - 18, CY + 27, "EXAMPLE", { anchor: "end", size: 15, ls: 3 }),
      mono(CX + CW + 66, 276, "start", { anchor: "middle", size: 18, ls: 1 }),
    ],
  },
  // your hub
  3: {
    items: [
      rect(HX, HY, HW, HH, 14),
      ...shadow(HX, HY, HW, HH),
      mono(HX + 30, HY + 48, "YOUR AGENTS HUB", { size: 27, ls: 5, weight: 600 }),
      note(HX + 30, HY + 84, "every task is a chat, with its own sandbox", { size: 24 }),
    ],
  },
  // the task: a chat, running
  4: {
    items: [
      rect(HX + 30, HY + 112, 360, 262, 12),
      line(HX + 30, HY + 150, HX + 390, HY + 150),
      path_(`M${P(HX + 52, HY + 172)}H${HX + 300}A10 10 0 0 1 ${P(HX + 310, HY + 182)}V${HY + 218}A10 10 0 0 1 ${P(HX + 300, HY + 228)}H${HX + 52}A10 10 0 0 1 ${P(HX + 42, HY + 218)}V${HY + 182}A10 10 0 0 1 ${P(HX + 52, HY + 172)}Z`),
      path_(`M${P(HX + 120, HY + 244)}H${HX + 368}A10 10 0 0 1 ${P(HX + 378, HY + 254)}V${HY + 280}A10 10 0 0 1 ${P(HX + 368, HY + 290)}H${HX + 120}A10 10 0 0 1 ${P(HX + 110, HY + 280)}V${HY + 254}A10 10 0 0 1 ${P(HX + 120, HY + 244)}Z`),
      writing(HX + 62, HY + 192, 220, 2, 18, 4),
      writing(HX + 132, HY + 262, 220, 2, 14, 8),
      rect(HX + 52, HY + 316, 136, 36, 18),
      mono(HX + 48, HY + 140, "TASK · Fix issue 12", { size: 18, ls: 1, weight: 600 }),
      mono(HX + 120, HY + 340, "running", { anchor: "middle", size: 18, ls: 1 }),
    ],
  },
  // its own sandbox
  5: {
    items: [
      path_(`M${P(HX + 398, HY + 243)}H${HX + 432}` + arrowHead(HX + 432, HY + 243, 0, 10)),
      rect(HX + 440, HY + 112, 360, 262, 12),
      hatch(HX + 440, HY + 112, 360, 24, 7, -45),
      line(HX + 440, HY + 136, HX + 800, HY + 136),
      circle(HX + 482, HY + 236, 8),
      circle(HX + 482, HY + 320, 8),
      circle(HX + 552, HY + 282, 8),
      path_(`M${P(HX + 482, HY + 244)}V${HY + 312}M${P(HX + 482, HY + 260)}Q${P(HX + 482, HY + 282)} ${P(HX + 544, HY + 282)}`),
      mono(HX + 462, HY + 176, "ITS OWN SANDBOX", { size: 20, ls: 3, weight: 600 }),
      note(HX + 462, HY + 208, "can work on GitHub as you", { size: 23 }),
      mono(HX + 580, HY + 288, "owner/repo", { size: 18, ls: 0 }),
      note(HX + 580, HY + 324, "a pull request", { size: 21 }),
    ],
  },
  // later, when you ask: Claude reads it
  6: {
    items: [
      ...[0, 1, 2, 3, 4].map((i) => {
        // dashed, from the hub's left edge down into the result
        const x0 = HX - 8, y0 = HY + HH - 70, cx = RX + RW - 40, cy = HY + HH - 70, x1 = RX + RW - 70, y1 = RY - 10;
        const q = (t) => [(1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1];
        const t0 = i / 5, t1 = t0 + 0.13;
        const [a, b] = q(t0), [c, d] = q(t1);
        return path_(`M${P(a, b)}L${P(c, d)}` + (i === 4 ? arrowHead(c, d, Math.atan2(d - b, c - a), 12) : ""));
      }),
      rect(RX, RY, RW, RH, 14),
      ...shadow(RX, RY, RW, RH),
      mono(RX + 26, RY + 46, "GET $HUB/api/tasks/ID", { size: 21, ls: 0, weight: 600 }),
      note(RX + 220, RY - 34, "later, when you ask", { anchor: "middle", size: 25 }),
    ],
  },
  // the result (the accent)
  7: {
    w: 2.8,
    items: [
      line(RX + 26, RY + 66, RX + RW - 26, RY + 66),
      mono(RX + 26, RY + 104, '{"task": {"status": "done", …},', { size: 18, ls: 0 }),
      mono(RX + 40, RY + 134, '"result": {"summary": …,', { size: 18, ls: 0 }),
      mono(RX + 156, RY + 164, '"links": […]}}', { size: 18, ls: 0 }),
      note(RX + 26, RY + 214, "done: its summary and links · failed: its error", { size: 22 }),
    ],
  },
};
appendKeyed("handoff", groups);
