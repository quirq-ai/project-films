// fit: ONE PER CHAT. The README's "How it fits" (README.md:12-23) as a plate: the Agents Hub,
// the OpenAI Agents API session ("the agent's turns") and Launchpad ("a platform that runs
// apps on Kubernetes") engrave first. Then the README's four steps arrive as keyed groups on
// the words that name them: a chat in the hub (K-chat), 1 the hub opens a session (K-1),
// 2 it asks Launchpad for an app from the agents-executor template (K-2), 3 Launchpad starts
// this image: the supervisor and codex exec-server, with the health probe as the only call in
// (K-3; README.md:56, template.yaml:15), the accent DIALS OUT to the session (K-dial;
// README.md:13, 56), and 4 the hub deletes the app when the chat ends (K-4).
//
//   node assets/plates/src/fit.mjs

import { W, H, line, circle, rect, path_, centreLine, hatch, writing, register, mono, note, writePlate, P, arrowHead } from "./lib.mjs";
import { appendKeyed, dashed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const HUB = { x: 70, y: 190, w: 280, h: 220 };
const SES = { x: 1250, y: 190, w: 280, h: 220 };
const LP = { x: 560, y: 470, w: 620, h: 380 };
const EX = { x: 620, y: 572, w: 500, h: 186 };
const hx = HUB.x + HUB.w / 2, sx = SES.x + SES.w / 2;

// ---------------------------------------------------------------- construction
con.push(centreLine(60, 452, 1540, 452));
con.push(centreLine(LP.x + LP.w / 2, 360, LP.x + LP.w / 2, 446));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the Agents Hub (a chat window)
main.push(rect(HUB.x, HUB.y, HUB.w, HUB.h, 14));
det.push(line(HUB.x, HUB.y + 32, HUB.x + HUB.w, HUB.y + 32));
for (const dx of [22, 36, 50]) det.push(circle(HUB.x + dx, HUB.y + 16, 4));
det.push(hatch(HUB.x + HUB.w - 70, HUB.y + 6, 60, 20, 6, -45));
lbl.push(mono(hx, 170, "AGENTS HUB", { anchor: "middle", size: 20, ls: 4 }));

// ---------------------------------------------------------------- the session (the agent's turns)
main.push(rect(SES.x, SES.y, SES.w, SES.h, 14));
for (let i = 0; i < 3; i++) {
  det.push(rect(SES.x + 22, SES.y + 30 + i * 62, 236, 48, 8));
  det.push(path_(`M${P(SES.x + 38, SES.y + 46 + i * 62)}L${P(SES.x + 50, SES.y + 54 + i * 62)}L${P(SES.x + 38, SES.y + 62 + i * 62)}`));
  det.push(writing(SES.x + 62, SES.y + 54 + i * 62, 150, 1, 0, i + 4));
}
lbl.push(mono(sx, 118, "OPENAI AGENTS API", { anchor: "middle", size: 20, ls: 4 }));
lbl.push(mono(sx, 146, "SESSION", { anchor: "middle", size: 20, ls: 4 }));
lbl.push(note(sx, 176, "the agent's turns", { anchor: "middle", size: 21 }));

// ---------------------------------------------------------------- Launchpad (runs apps on Kubernetes)
main.push(rect(LP.x, LP.y, LP.w, LP.h, 16));
det.push(line(LP.x, LP.y + 52, LP.x + LP.w, LP.y + 52));
det.push(hatch(LP.x + 8, LP.y + 60, 14, LP.h - 70, 7, -45));
lbl.push(mono(LP.x + 26, LP.y + 35, "LAUNCHPAD", { size: 20, ls: 4 }));
lbl.push(note(LP.x + LP.w - 22, LP.y + 36, "runs apps on Kubernetes", { anchor: "end", size: 21 }));

writePlate("fit", "One per chat: the Agents Hub, the session, Launchpad and the executor that dials out", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the steps (keyed)
const arrowPath = (pts, s = 12) => {
  const [a, b] = pts.slice(-2);
  return path_(pts.map(([x, y], i) => `${i ? "L" : "M"}${P(x, y)}`).join("") + arrowHead(b[0], b[1], Math.atan2(b[1] - a[1], b[0] - a[0]), s));
};
const groups = {};

// a chat in the hub
groups.chat = {
  w: 2,
  items: [
    rect(HUB.x + 18, HUB.y + 48, 170, 50, 12),
    writing(HUB.x + 36, HUB.y + 70, 120, 2, 13, 2),
    rect(HUB.x + 92, HUB.y + 110, 170, 50, 12),
    writing(HUB.x + 110, HUB.y + 132, 120, 2, 13, 5),
    rect(HUB.x + 18, HUB.y + 176, 244, 28, 9),
    line(HUB.x + 32, HUB.y + 190, HUB.x + 44, HUB.y + 190),
  ],
};

// 1 · the hub opens a session and gets an environment id and address (README.md:17-18)
groups["1"] = {
  w: 2.4,
  items: [
    arrowPath([[HUB.x + HUB.w + 6, 300], [SES.x - 8, 300]], 13),
    mono(800, 282, "1 · OPENS A SESSION", { anchor: "middle", size: 19, ls: 2 }),
    note(800, 336, "and gets an environment id and address", { anchor: "middle", size: 22 }),
  ],
};

// 2 · the hub asks Launchpad to create an app from the template (README.md:19-20)
groups["2"] = {
  w: 2.4,
  items: [
    arrowPath([[hx, HUB.y + HUB.h + 6], [hx, 610], [LP.x - 6, 610]], 13),
    mono(hx + 18, 596, "2 · CREATES AN APP", { size: 18, ls: 2 }),
    note(hx + 18, 640, "from the agents-executor template", { size: 20 }),
  ],
};

// 3 · Launchpad starts this image: the supervisor starts codex exec-server (README.md:21-22)
const A = { x: EX.x + 26, y: EX.y + 52, w: 200, h: 108 };
const B = { x: EX.x + 274, y: EX.y + 52, w: 200, h: 108 };
groups["3"] = {
  w: 2.4,
  items: [
    mono(EX.x, EX.y - 16, "3 · STARTS THE IMAGE", { size: 18, ls: 2 }),
    rect(EX.x, EX.y, EX.w, EX.h, 12),
    mono(EX.x + 22, EX.y + 32, "LAUNCHPAD APP · THIS IMAGE", { size: 15, ls: 2 }),
    note(EX.x + EX.w - 20, EX.y + 33, "one per chat", { anchor: "end", size: 20 }),
    rect(A.x, A.y, A.w, A.h, 10),
    mono(A.x + A.w / 2, A.y + 44, "SUPERVISOR", { anchor: "middle", size: 16, ls: 3 }),
    mono(A.x + A.w / 2, A.y + 76, "executor.mjs", { anchor: "middle", size: 17, ls: 0 }),
    rect(B.x, B.y, B.w, B.h, 10),
    mono(B.x + B.w / 2, B.y + 44, "CODEX", { anchor: "middle", size: 16, ls: 3 }),
    mono(B.x + B.w / 2, B.y + 76, "exec-server", { anchor: "middle", size: 17, ls: 0 }),
    arrowPath([[A.x + A.w + 4, A.y + 54], [B.x - 6, A.y + 54]], 10),
    // the health probe: the only call in (README.md:56; template.yaml:15)
    arrowPath([[870, LP.y + LP.h - 4], [870, EX.y + EX.h + 8]], 11),
    mono(888, 806, "GET /healthz", { size: 16, ls: 1 }),
    note(888, 833, "the health probe, the only call in", { size: 19 }),
  ],
};

// DIALS OUT: the executor connects out to the session (README.md:13, 21-22, 56)
groups.dial = {
  w: 3.4,
  items: [
    arrowPath([[EX.x + EX.w + 6, 665], [sx, 665], [sx, SES.y + SES.h + 8]], 14),
    mono(sx + 18, 560, "DIALS OUT", { size: 20, ls: 4 }),
    note(sx + 18, 592, "outbound only", { size: 21 }),
  ],
};

// 4 · when the chat is torn down, the hub deletes the app (README.md:23)
const x4 = HUB.x + 60;
groups["4"] = {
  w: 2.2,
  items: [
    dashed(x4, HUB.y + HUB.h + 6, x4, 730, 12, 8),
    dashed(x4, 730, LP.x - 22, 730, 12, 8),
    path_(`M${P(LP.x - 26, 718)}L${P(LP.x - 2, 742)}M${P(LP.x - 26, 742)}L${P(LP.x - 2, 718)}`),
    mono(x4 + 18, 716, "4 · DELETES THE APP", { size: 18, ls: 2 }),
    note(x4 + 18, 762, "when the chat ends", { size: 20 }),
  ],
};
appendKeyed("fit", groups);
