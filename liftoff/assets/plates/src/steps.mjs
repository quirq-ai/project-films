// steps: FOUR STEPS. One deploy (src/pipeline.js:10-21, README:166-176): checks first, then
// login, build, push and verify, each with what stops the deploy (README:170-174). Across
// the top runs the password: piped from the vault into docker login over stdin, never on a
// command line (pipeline.js:14, 92, 304; vault.js:16-17), and written into the push's own
// config.json (docker.js:162-166, pipeline.js:347). Each of those two commands gets a
// private, throwaway Docker config folder that is deleted right after it (docker.js:149-176,
// pipeline.js:19-20, 100, 361; README:154). Your own docker login is never changed
// (README:154); the build runs with your normal Docker settings (README:164). Output is
// scrubbed of the password in its three forms (pipeline.js:37-45, README:162).
//
// The four stations, their commands and their stop conditions engrave first; the password's
// path, the two throwaway folders, their deletion, your own login and the scrubber are
// keyed groups the scene reveals on the narrator's words.
//
//   node assets/plates/src/steps.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, folder, arrow, register, mono, note, writePlate, P, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], lbl = [];
const CY = 440, BT = 365, BB = 515, BWD = 210;
const ST = [
  { x: 335, n: "1", name: "LOGIN", cmd: ["docker login <registry>", "-u <user> --password-stdin"], stop: ["login rejected:", "nothing is built"] },
  { x: 665, n: "2", name: "BUILD", cmd: ["docker build --platform", "linux/amd64 -t <image> ."], stop: ["fails, or wrong platform:", "nothing is pushed"] },
  { x: 995, n: "3", name: "PUSH", cmd: ["docker push <image>"], stop: ["the registry refuses it"] },
  { x: 1325, n: "4", name: "VERIFY", cmd: ["HEAD /v2/<repo>/", "manifests/<tag>"], stop: ["tag missing, or", "another image"] },
];

// ---------------------------------------------------------------- construction
con.push(centreLine(60, CY, 1500, CY));
for (const s of ST) con.push(centreLine(s.x, BT - 22, s.x, BB + 14));
con.push(ticks(60, 724, 1500, 724, 48, 5, 4, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- checks: a gate
main.push(line(84, 380, 84, 505));
main.push(line(136, 380, 136, 505));
main.push(rect(72, 424, 76, 24, 3));
det.push(hatch(72, 424, 76, 24, 7, -45));
lbl.push(mono(110, 552, "CHECKS", { anchor: "middle", size: 18, ls: 3 }));
lbl.push(note(110, 668, "anything", { anchor: "middle", size: 21 }));
lbl.push(note(110, 694, "missing", { anchor: "middle", size: 21 }));

// ---------------------------------------------------------------- the four stations
for (const s of ST) {
  main.push(rect(s.x - BWD / 2, BT, BWD, BB - BT, 12));
  lbl.push(mono(s.x, 552, `${s.n} · ${s.name}`, { anchor: "middle", size: 23, ls: 3, weight: 600 }));
  s.cmd.forEach((c, i) => lbl.push(mono(s.x, 586 + i * 24, c, { anchor: "middle", size: 16.5, ls: 0 })));
  s.stop.forEach((c, i) => lbl.push(note(s.x, 668 + i * 26, c, { anchor: "middle", size: 21 })));
}
lbl.push(mono(60, 640, "STOPS IF", { size: 15, ls: 3 }));
// arrows between them
main.push(arrow(150, CY, ST[0].x - BWD / 2 - 6, CY, 11));
for (let i = 0; i < 3; i++) main.push(arrow(ST[i].x + BWD / 2 + 6, CY, ST[i + 1].x - BWD / 2 - 6, CY, 11));

// glyphs inside: a key, a cube, an upload, a lens
{
  const x = ST[0].x;
  det.push(circle(x - 42, CY, 20));
  det.push(circle(x - 42, CY, 7));
  det.push(path_(`M${P(x - 22, CY)}L${P(x + 52, CY)}M${P(x + 30, CY)}L${P(x + 30, CY + 18)}M${P(x + 44, CY)}L${P(x + 44, CY + 13)}`));
}
{
  const x = ST[1].x, y = CY - 8, s = 44;
  det.push(path_(`M${P(x, y - s * 0.6)}L${P(x + s, y - s * 0.1)}L${P(x, y + s * 0.4)}L${P(x - s, y - s * 0.1)}Z`));
  det.push(path_(`M${P(x - s, y - s * 0.1)}L${P(x - s, y + s * 0.9)}L${P(x, y + s * 1.4)}L${P(x + s, y + s * 0.9)}L${P(x + s, y - s * 0.1)}M${P(x, y + s * 0.4)}L${P(x, y + s * 1.4)}`));
}
{
  const x = ST[2].x;
  det.push(path_(`M${P(x - 46, CY + 18)}L${P(x - 46, CY + 44)}L${P(x + 46, CY + 44)}L${P(x + 46, CY + 18)}`));
  det.push(arrow(x, CY + 30, x, CY - 50, 14));
}
{
  const x = ST[3].x - 14, y = CY - 12;
  det.push(circle(x, y, 34));
  det.push(path_(`M${P(x + 24, y + 24)}L${P(x + 56, y + 56)}`));
  det.push(path_(`M${P(x - 15, y + 1)}L${P(x - 4, y + 12)}L${P(x + 17, y - 12)}`));
}

// the vault, where the password waits (see FIG. 5)
main.push(rect(70, 150, 104, 88, 8));
det.push(circle(122, 194, 22));
det.push(circle(122, 194, 6));
det.push(path_(`M${P(122, 172)}L${P(122, 178)}M${P(144, 194)}L${P(138, 194)}M${P(122, 216)}L${P(122, 210)}M${P(100, 194)}L${P(106, 194)}`));
lbl.push(mono(122, 266, "VAULT", { anchor: "middle", size: 16, ls: 3 }));

writePlate("steps", "Four steps: login, build, push, verify, and where the password goes", { con, main, det, acc: [], lbl });

// ---------------------------------------------------------------- keyed groups
const T1 = { x: ST[0].x + 18, y: 196 }, T2 = { x: ST[2].x, y: 196 };
const groups = {};

// K-stdin: the password piped into docker login over stdin
groups.stdin = {
  w: 3.2,
  items: [
    path_(`M${P(174, 194)}L${P(262, 194)}L${P(262, BT - 8)}`),
    path_(`M${P(255, BT - 20)}L${P(262, BT - 8)}L${P(269, BT - 20)}`),
    mono(276, 330, "STDIN", { size: 18, ls: 3, weight: 600 }),
  ],
};
groups.never = {
  w: 1.2,
  items: [note(70, 312, "over stdin, never", { size: 20 }), note(70, 336, "on a command line", { size: 20 })],
};
// K-write: written into the push's own config.json
groups.write = {
  w: 3.2,
  items: [
    path_(`M${P(122, 150)}L${P(122, 124)}L${P(T2.x, 124)}L${P(T2.x, T2.y - 8)}`),
    path_(`M${P(T2.x - 7, T2.y - 20)}L${P(T2.x, T2.y - 8)}L${P(T2.x + 7, T2.y - 20)}`),
    mono(560, 110, "FOR THE PUSH: WRITTEN INTO ITS OWN config.json, MODE 0600", { anchor: "middle", size: 16, ls: 1 }),
  ],
};
// K-tmp: the two throwaway Docker config folders, wired to their steps
const tmpFolder = (c) => [
  folder(c.x - 52, c.y, 104, 72, 0.4),
  path_(`M${P(c.x, c.y + 76)}L${P(c.x, BT - 8)}`),
  mono(c.x + 66, c.y + 20, "THROWAWAY CONFIG", { size: 16, ls: 2 }),
  mono(c.x + 66, c.y + 43, "liftoff-docker-…", { size: 16, ls: 0 }),
];
groups.tmp = { w: 2.2, items: [...tmpFolder(T1), ...tmpFolder(T2)] };
// K-del: each is deleted right after its one command
const strike = (c) => path_(`M${P(c.x - 40, c.y + 6)}L${P(c.x + 40, c.y + 66)}M${P(c.x + 40, c.y + 6)}L${P(c.x - 40, c.y + 66)}`);
groups.del = {
  w: 3.2,
  items: [strike(T1), strike(T2), mono(T1.x + 66, T1.y + 70, "DELETED", { size: 17, ls: 3, weight: 600 }), mono(T2.x + 66, T2.y + 70, "DELETED", { size: 17, ls: 3, weight: 600 })],
};
// K-own: your own docker login is never changed
{
  const x = ST[1].x, y = 228;
  groups.own = {
    w: 2.2,
    items: [
      rect(x - 22, y, 44, 34, 5),
      path_(`M${P(x - 13, y)}L${P(x - 13, y - 12)}A13 13 0 0 1 ${P(x + 13, y - 12)}L${P(x + 13, y)}`),
      path_(`M${P(x, y + 12)}L${P(x, y + 22)}`),
      mono(x, y + 66, "YOUR OWN DOCKER LOGIN", { anchor: "middle", size: 16, ls: 2 }),
      mono(x, y + 90, "NEVER CHANGED", { anchor: "middle", size: 16, ls: 2, weight: 600 }),
    ],
  };
}
// K-scrub: every output line is scrubbed of it, in three forms
groups.scrub = {
  w: 1.4,
  items: [
    note(800, 784, "and every line of output is scrubbed of it, in all three forms:", { anchor: "middle", size: 23 }),
    mono(800, 820, "password · base64(password) · base64(user:password) → [hidden]", { anchor: "middle", size: 18, ls: 0 }),
  ],
};

appendKeyed("steps", groups);
