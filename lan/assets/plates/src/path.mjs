// path: THE PATH. What happens when Bob runs `curl localhost:8080` (cli/up.go:244-329 on his
// side, cli/up.go:154-227 on Alice's): his connect listener on 127.0.0.1:8080, his tsnet node,
// the manifest on :7000, the WireGuard path (direct, or through the relay), Alice's node, the
// WhoIs check, and her dev server on 127.0.0.1:3000. The two machines engrave first; the
// flow draws on in keyed groups as the narrator names each part. K-direct is the accent.
//
//   node assets/plates/src/path.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrow, arrowHead, file, writing } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { terminal, server, padlock, socket, box2 } from "./glyphs.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const Y = 455; // the line the request travels on

// ---------------------------------------------------------------- construction
// the centre line, broken where the nodes are, so it never runs through their labels
for (const [a, b] of [[70, 330], [530, 1070], [1260, 1530]]) con.push(centreLine(a, Y, b, Y));
con.push(line(70, 812, 1530, 812));
con.push(ticks(70, 812, 1530, 812, 73, 6, 5, 1));
for (const x of [540, 1060]) con.push(centreLine(x, 180, x, 800));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the two machines
main.push(rect(70, 170, 470, 600, 22));
main.push(rect(1060, 170, 470, 600, 22));
det.push(rect(82, 182, 446, 576, 14));
det.push(rect(1072, 182, 446, 576, 14));
lbl.push(mono(90, 150, "BOB'S MACHINE", { size: 22, ls: 4 }));
lbl.push(mono(1510, 150, "ALICE'S MACHINE", { anchor: "end", size: 22, ls: 4 }));

// Bob: a terminal, the connect listener, his node
{
  const t = terminal(100, 205, 210, 130);
  main.push(...t.main); det.push(...t.det);
  lbl.push(mono(205, 366, "curl localhost:8080", { anchor: "middle", size: 19, ls: 0.5 }));
  const s = socket(205, Y, 22);
  main.push(...s.main); det.push(...s.det);
  const n = box2(340, 380, 180, 150, 12, 7);
  main.push(...n.main); det.push(...n.det);
  lbl.push(mono(430, 424, "BOB'S NODE", { anchor: "middle", size: 18, ls: 2 }));
  lbl.push(mono(430, 456, "tsnet", { anchor: "middle", size: 18, ls: 1 }));
  lbl.push(mono(430, 486, "100.64.0.2", { anchor: "middle", size: 18, ls: 1 }));
}
// Alice: her node, the WhoIs check, her dev server
{
  const n = box2(1080, 380, 170, 150, 12, 7);
  main.push(...n.main); det.push(...n.det);
  lbl.push(mono(1165, 424, "ALICE'S NODE", { anchor: "middle", size: 17, ls: 1.5 }));
  lbl.push(mono(1165, 456, "tsnet", { anchor: "middle", size: 18, ls: 1 }));
  lbl.push(mono(1165, 486, "100.64.0.1", { anchor: "middle", size: 18, ls: 1 }));
  main.push(path_(`M${P(1305, Y - 26)}L${P(1331, Y)}L${P(1305, Y + 26)}L${P(1279, Y)}Z`));
  const s = server(1370, 385, 130, 140, 3);
  main.push(...s.main); det.push(...s.det);
  lbl.push(mono(1435, 362, "DEV SERVER", { anchor: "middle", size: 17, ls: 2 }));
}
lbl.push(mono(305, 848, "LOOPBACK · 127.0.0.1", { anchor: "middle", size: 18, ls: 2 }));
lbl.push(mono(800, 848, "THE NETWORK · 100.64.0.0/10", { anchor: "middle", size: 18, ls: 2 }));
lbl.push(mono(1295, 848, "LOOPBACK · 127.0.0.1", { anchor: "middle", size: 18, ls: 2 }));

writePlate("path", "The path: Bob's local port, the tunnel, Alice's node and her dev server", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: the flow
const groups = {};
// port: Bob's local port, loopback only
groups.port = {
  w: 2.4,
  items: [
    arrow(205, 380, 205, Y - 30, 11),
    circle(205, Y, 30),
    arrow(235, Y, 332, Y, 11),
    mono(205, 512, "127.0.0.1:8080", { anchor: "middle", size: 19, ls: 0.5 }),
    note(205, 542, "loopback only", { anchor: "middle", size: 23 }),
    // bob's connects, as his `lan up` printed them (LOCAL RUN)
    line(100, 600, 420, 600),
    mono(100, 630, "CONNECTS", { size: 16, ls: 3 }),
    mono(100, 662, "alice/web", { size: 17, ls: 0 }),
    mono(236, 662, "→ localhost:8080", { size: 17, ls: 0 }),
    mono(100, 690, "alice/assets", { size: 17, ls: 0 }),
    mono(236, 690, "→ localhost:8081", { size: 17, ls: 0 }),
  ],
};
// leads: first ask Alice's node what it shares (the manifest on :7000)
groups.leads = {
  w: 2.0,
  items: [
    path_(`M${P(430, 372)}Q${P(800, 150)} ${P(1158, 372)}` + arrowHead(1158, 372, Math.atan2(372 - 150, 1158 - 800), 11)),
    mono(800, 196, "GET /shares  on :7000", { anchor: "middle", size: 19, ls: 0.5 }),
    note(800, 228, "web is on :7001", { anchor: "middle", size: 22 }),
  ],
};
// tunnel: the WireGuard tube between the two nodes, a padlock over it
{
  const lock = padlock(800, 388, 30);
  groups.tunnel = {
    w: 2.4,
    items: [
      line(520, Y - 24, 1080, Y - 24),
      line(520, Y + 24, 1080, Y + 24),
      ...lock.main,
      ...lock.det,
      mono(800, 340, "WIREGUARD", { anchor: "middle", size: 20, ls: 4 }),
    ],
  };
}
// direct (accent): the request rides straight through
groups.direct = {
  w: 3.4,
  items: [
    path_(`M${P(522, Y)}L${P(1072, Y)}` + arrowHead(1072, Y, 0, 13)),
    mono(800, 516, "DIRECT", { anchor: "middle", size: 20, ls: 5 }),
  ],
};
// can: when there is no direct path, through the relay
{
  const r = server(762, 628, 76, 64, 2);
  groups.relay = {
    w: 2.0,
    items: [
      path_(`M${P(470, 532)}Q${P(560, 664)} ${P(754, 660)}`),
      path_(`M${P(846, 660)}Q${P(1040, 664)} ${P(1130, 538)}` + arrowHead(1130, 538, Math.atan2(538 - 664, 1130 - 1040), 10)),
      ...r.main,
      ...r.det,
      mono(800, 728, "OR THROUGH THE RELAY", { anchor: "middle", size: 18, ls: 2 }),
      note(800, 758, "relay(lan), when no direct path is found", { anchor: "middle", size: 21 }),
    ],
  };
}
// machine: into Alice's node, past the WhoIs check
groups.machine = {
  w: 2.4,
  items: [
    arrow(1250, Y, 1276, Y, 9),
    mono(1305, 512, "WHOIS", { anchor: "middle", size: 18, ls: 2 }),
    note(1305, 540, "a member?", { anchor: "middle", size: 21 }),
    // alice's shares and the ports they got (cli/up.go:57-76, LOCAL RUN)
    line(1090, 600, 1500, 600),
    mono(1090, 630, "SHARES ON HER NODE", { size: 16, ls: 3 }),
    mono(1090, 662, ":7000", { size: 17, ls: 0 }),
    mono(1160, 662, "the manifest", { size: 17, ls: 0 }),
    mono(1090, 690, ":7001", { size: 17, ls: 0 }),
    mono(1160, 690, "web", { size: 17, ls: 0 }),
    mono(1240, 690, "→ :3000", { size: 17, ls: 0 }),
    mono(1090, 718, ":7002", { size: 17, ls: 0 }),
    mono(1160, 718, "assets", { size: 17, ls: 0 }),
    mono(1240, 718, "→ ./build, read-only", { size: 17, ls: 0 }),
  ],
};
// server: on to her dev server, and the page comes back
groups.server = {
  w: 2.4,
  items: [
    arrow(1333, Y, 1366, Y, 9),
    mono(1435, 566, "127.0.0.1:3000", { anchor: "middle", size: 18, ls: 0.5 }),
    // and what bob's curl printed
    file(100, 712, 40, 52),
    writing(108, 732, 22, 2, 11, 5),
    mono(156, 746, "hello from alice's dev server", { size: 17, ls: 0 }),
  ],
};
appendKeyed("path", groups);
