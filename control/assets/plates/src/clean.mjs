// clean: A CLEAN RUN (F11). How an allowed job runs (src/executor.js:1-2, 13-23, 37-54;
// src/policy.js:84-93; src/redact.js:1-23): argv goes straight to the program, no shell; the
// environment starts empty (PATH, HOME, and only what the policy passes); a timeout (300 s by
// default, 3600 s at most) that sends SIGTERM to the job's own process group, then SIGKILL 3 s
// later; the output masked for known token formats before it leaves the node, capped at
// 1 MiB. Keyed groups, each on its word: K-shell, K-env, K-timer, K-redact, K-out. The log
// strip is drawn, not a real log.
//
//   node assets/plates/src/clean.mjs

import { W, H, line, circle, rect, path_, hatch, ticks, writing, register, mono, note, file, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

const B = { x: 580, y: 312, w: 360, h: 200 }; // the job's process
const bx = B.x + B.w / 2;

const dashed = (x1, y1, x2, y2, dash = 14, gap = 11) => {
  const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
  let d = "";
  for (let t = 0; t < len; t += dash + gap) {
    const e = Math.min(t + dash, len);
    d += `M${P(x1 + ux * t, y1 + uy * t)}L${P(x1 + ux * e, y1 + uy * e)}`;
  }
  return path_(d);
};

// ---------------------------------------------------------------- construction
con.push(line(110, 770, 1490, 770));
con.push(ticks(110, 770, 1490, 770, 56, 5, 4, 1));
con.push(line(bx, 250, bx, 306));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the job: its own process group
main.push(rect(B.x, B.y, B.w, B.h, 16));
det.push(circle(bx, 432, 12));
det.push(circle(bx - 54, 482, 9));
det.push(circle(bx + 54, 482, 9));
det.push(path_(`M${P(bx - 8, 441)}L${P(bx - 47, 475)}M${P(bx + 8, 441)}L${P(bx + 47, 475)}`));
lbl.push(mono(bx, B.y + 44, "THE JOB", { anchor: "middle", size: 22, ls: 5 }));
lbl.push(note(bx, B.y + 78, "in its own process group", { anchor: "middle", size: 21 }));

writePlate("clean", "How an allowed job runs: no shell, a fresh environment, a timeout, masked output", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const groups = {};
// no shell: argv straight to the program; the shell struck out
{
  const words = ["echo", "hello", "from", "box"];
  const items = [];
  let x = 112;
  for (const w of words) {
    const wd = 24 + w.length * 13;
    items.push(rect(x, 392, wd, 40, 6));
    items.push(mono(x + wd / 2, 419, w, { anchor: "middle", size: 19, ls: 1 }));
    x += wd + 10;
  }
  items.push(path_(`M${P(x + 4, 412)}L${P(B.x - 10, 412)}` + arrowHead(B.x - 10, 412, 0, 13)));
  items.push(mono(112, 472, "ARGV, STRAIGHT TO", { size: 16, ls: 2 }));
  items.push(mono(112, 496, "THE PROGRAM", { size: 16, ls: 2 }));
  // the shell, struck out
  const sx = 210, sy = 218;
  items.push(rect(sx, sy, 150, 76, 10));
  items.push(path_(`M${P(sx + 18, sy + 30)}L${P(sx + 32, sy + 40)}L${P(sx + 18, sy + 50)}`));
  items.push(line(sx + 42, sy + 52, sx + 70, sy + 52));
  items.push(mono(sx + 75, sy - 16, "A SHELL", { anchor: "middle", size: 16, ls: 3 }));
  items.push(path_(`M${P(sx - 14, sy - 6)}L${P(sx + 164, sy + 82)}`));
  groups.shell = { w: 2.4, items };
}
// a fresh environment
{
  const C = { x: 600, y: 96, w: 320, h: 146 };
  const items = [
    rect(C.x, C.y, C.w, C.h, 10),
    line(C.x, C.y + 36, C.x + C.w, C.y + 36),
    mono(C.x + 18, C.y + 25, "ENVIRONMENT", { size: 15, ls: 3 }),
    mono(C.x + 18, C.y + 66, "PATH", { size: 17, ls: 2 }),
    mono(C.x + 18, C.y + 92, "HOME", { size: 17, ls: 2 }),
    mono(C.x + 18, C.y + 118, "+ WHAT THE POLICY PASSES", { size: 15, ls: 1 }),
    writing(C.x + 120, C.y + 60, 180, 2, 26, 6),
    path_(`M${P(bx, C.y + C.h + 6)}L${P(bx, B.y - 8)}` + arrowHead(bx, B.y - 8, Math.PI / 2, 12)),
    note(C.x + C.w + 18, C.y + 72, "nothing else", { size: 20 }),
    note(C.x + C.w + 18, C.y + 96, "from the host", { size: 20 }),
  ];
  groups.env = { w: 2.2, items };
}
// the timeout
{
  const cx = 1110, cy = 320, r = 58;
  let tk = "";
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2, l = i % 6 === 0 ? 13 : 7;
    tk += `M${P(cx + Math.cos(a) * (r - l), cy + Math.sin(a) * (r - l))}L${P(cx + Math.cos(a) * r, cy + Math.sin(a) * r)}`;
  }
  const items = [
    circle(cx, cy, r),
    path_(tk),
    rect(cx - 12, cy - r - 22, 24, 14, 3),
    path_(`M${P(cx, cy)}L${P(cx + 30, cy - 34)}`),
    circle(cx, cy, 5),
    path_(`M${P(B.x + B.w + 6, 360)}L${P(cx - r - 8, cy + 14)}`),
    mono(cx, cy - r - 40, "TIMEOUT", { anchor: "middle", size: 18, ls: 4 }),
    note(cx, cy + r + 40, "300 s by default, 3600 s at most,", { anchor: "middle", size: 20 }),
    note(cx, cy + r + 66, "then SIGTERM, and SIGKILL 3 s later", { anchor: "middle", size: 20 }),
  ];
  groups.timer = { w: 2.4, items };
}
// the output, masked before it leaves
{
  const S = { x: 520, y: 578, w: 480, h: 64 };
  const items = [
    path_(`M${P(S.x + 110, B.y + B.h + 6)}L${P(S.x + 110, S.y - 8)}` + arrowHead(S.x + 110, S.y - 8, Math.PI / 2, 12)),
    rect(S.x, S.y, S.w, S.h, 8),
    path_(`M${P(S.x + 20, S.y + 22)}L${P(S.x + 170, S.y + 22)}M${P(S.x + 340, S.y + 22)}L${P(S.x + 456, S.y + 22)}M${P(S.x + 20, S.y + 44)}L${P(S.x + 380, S.y + 44)}`),
    mono(S.x + S.w / 2, S.y + S.h + 34, "OUTPUT, KNOWN TOKEN FORMATS MASKED", { anchor: "middle", size: 16, ls: 2 }),
  ];
  groups.log = { w: 2.2, items };
  groups.redact = {
    w: 2,
    items: [
      hatch(S.x + 184, S.y + 12, 144, 22, 3.2, -45),
      rect(S.x + 184, S.y + 12, 144, 22, 3),
      mono(S.x + 256, S.y - 12, "[REDACTED]", { anchor: "middle", size: 16, ls: 1 }),
    ],
  };
  // out of the node, to the queue
  const ex = 1200;
  groups.out = {
    w: 2.4,
    items: [
      dashed(ex, 520, ex, 720),
      mono(ex - 14, 548, "THE NODE", { anchor: "end", size: 15, ls: 3 }),
      mono(ex + 14, 548, "THE QUEUE", { size: 15, ls: 3 }),
      path_(`M${P(S.x + S.w + 8, S.y + S.h / 2)}L${P(1318, S.y + S.h / 2)}` + arrowHead(1318, S.y + S.h / 2, 0, 13)),
      file(1334, S.y - 18, 76, 98),
      writing(1348, S.y + 22, 46, 3, 16, 3),
      note(1372, S.y + S.h + 62, "capped at 1 MiB", { anchor: "middle", size: 20 }),
    ],
  };
}
appendKeyed("clean", groups);
