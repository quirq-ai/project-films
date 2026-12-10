// stack: UNDERNEATH. The deployment (deploy/README.md:3-8, deploy/docker-compose.yml,
// deploy/Caddyfile, deploy/headscale/config.yaml:14-27) as an engraved section: one server
// running Caddy (TLS) in front of lan-server (its one state.json) and Headscale (the control
// plane, with its own DERP relay and STUN on udp/3478); the lan CLI on each machine; the
// WireGuard path between the machines, which does not pass through the server. Keyed: the two
// Go programs on "programs", the JSON file on "JSON", Headscale on "Headscale", its relay
// (the accent) on "relay", the one server on "server".
//
//   node assets/plates/src/stack.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrow, arrowHead, file, writing, hatch, dimLine } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { laptop, box2, server } from "./glyphs.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
// (no centre line: it would run through the labels)
con.push(line(90, 880, 1520, 880));
con.push(ticks(90, 880, 1520, 880, 71, 6, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the two machines, each running lan
const A = laptop(110, 200, 170), B = laptop(110, 600, 170);
main.push(...A.main, ...B.main);
det.push(...A.det, ...B.det);
lbl.push(mono(195, 348, "alice", { anchor: "middle", size: 19, ls: 1 }));
lbl.push(mono(195, 748, "bob", { anchor: "middle", size: 19, ls: 1 }));
for (const [y] of [[252], [652]]) lbl.push(mono(195, y + 8, "lan", { anchor: "middle", size: 24, ls: 1, weight: 600 }));

// ---------------------------------------------------------------- the server
main.push(rect(560, 150, 960, 650, 24));
det.push(rect(572, 162, 936, 626, 16));
lbl.push(mono(580, 132, "docker compose", { size: 18, ls: 1 }));
// Caddy
{
  const c = box2(610, 340, 210, 250, 12, 7);
  main.push(...c.main); det.push(...c.det);
  lbl.push(mono(715, 392, "CADDY", { anchor: "middle", size: 21, ls: 3 }));
  lbl.push(mono(715, 426, "TLS", { anchor: "middle", size: 18, ls: 1 }));
  lbl.push(mono(715, 456, "tcp 80 · 443", { anchor: "middle", size: 16, ls: 0 }));
  det.push(writing(640, 500, 150, 4, 18, 9));
}
// lan-server and its state.json
{
  const s = box2(900, 200, 300, 220, 12, 7);
  main.push(...s.main); det.push(...s.det);
  const r = server(930, 300, 120, 90, 3);
  det.push(...r.main, ...r.det);
  main.push(file(1300, 236, 62, 80));
  det.push(writing(1311, 268, 38, 3, 12, 4));
  lbl.push(mono(1050, 250, "LAN-SERVER", { anchor: "middle", size: 21, ls: 3 }));
  lbl.push(mono(1066, 330, "Go", { size: 18, ls: 1 }));
  lbl.push(mono(1066, 362, ":8443", { size: 18, ls: 0 }));
  lbl.push(mono(1331, 354, "state.json", { anchor: "middle", size: 16, ls: 0 }));
}
// Headscale with its relay
{
  const h = box2(900, 480, 580, 280, 12, 7);
  main.push(...h.main); det.push(...h.det);
  lbl.push(mono(930, 528, "HEADSCALE", { size: 21, ls: 3 }));
  lbl.push(mono(930, 560, "v0.29.5 · :8080", { size: 17, ls: 0 }));
  lbl.push(note(930, 600, "the control plane", { size: 22 }));
  det.push(rect(1210, 520, 240, 200, 10));
  det.push(line(930, 640, 1170, 640));
}
// routes through Caddy (deploy/Caddyfile)
main.push(arrow(820, 400, 892, 320, 10));
main.push(arrow(820, 530, 892, 600, 10));
// lan-server drives Headscale with an API key
main.push(arrow(1050, 420, 1050, 474, 10));
lbl.push(mono(1064, 456, "API key", { size: 15, ls: 0 }));
// each machine talks to the server over HTTPS
main.push(path_(`M${P(300, 270)}Q${P(470, 300)} ${P(602, 420)}` + arrowHead(602, 420, Math.atan2(420 - 300, 602 - 470), 11)));
main.push(path_(`M${P(300, 670)}Q${P(470, 640)} ${P(602, 520)}` + arrowHead(602, 520, Math.atan2(520 - 640, 602 - 470), 11)));
lbl.push(mono(452, 266, "https", { anchor: "middle", size: 16, ls: 1 }));
lbl.push(mono(452, 690, "https", { anchor: "middle", size: 16, ls: 1 }));

const DY = -40;
const shift = (items) => [`<g transform="translate(0,${DY})">`, ...items, `</g>`];
const regs = con.splice(con.length - 4, 4);
writePlate("stack", "Underneath: one server", { con: [...regs, ...shift(con)], main: shift(main), det: shift(det), acc, lbl: shift(lbl) });

const groups = {};
// programs: lan on each machine, lan-server on the server
groups.programs = {
  w: 2.4,
  items: [
    rect(160, 234, 70, 36, 6),
    rect(160, 634, 70, 36, 6),
    line(975, 264, 1125, 264),
    mono(90, 150, "TWO GO PROGRAMS · lan · lan-server", { size: 18, ls: 2 }),
  ],
};
// JSON: the one file of state
groups.json = {
  w: 2.4,
  items: [
    circle(1331, 276, 54),
    mono(1331, 390, "networks · members", { anchor: "middle", size: 15, ls: 0 }),
    mono(1331, 412, "invite hashes", { anchor: "middle", size: 15, ls: 0 }),
  ],
};
// Headscale: users, keys and the policy
groups.headscale = {
  w: 2.2,
  items: [
    mono(944, 666, "users", { size: 16, ls: 0 }),
    mono(944, 692, "pre-auth keys", { size: 16, ls: 0 }),
    mono(944, 718, "the policy", { size: 16, ls: 0 }),
  ],
};
// relay (accent): its own DERP relay and STUN; no third-party relays
{
  const r = server(1270, 548, 120, 76, 2);
  groups.relay = {
    w: 3.0,
    items: [
      rect(1210, 520, 240, 200, 10),
      ...r.main,
      ...r.det,
      mono(1330, 656, "ITS OWN RELAY", { anchor: "middle", size: 17, ls: 2 }),
      mono(1330, 684, "DERP · region lan", { anchor: "middle", size: 15, ls: 0 }),
      mono(1330, 708, "STUN udp 3478", { anchor: "middle", size: 15, ls: 0 }),
    ],
  };
}
// the WireGuard path between the machines, which skips the server
groups.direct = {
  w: 3.0,
  items: [
    path_(`M${P(180, 352)}L${P(180, 590)}` + arrowHead(180, 590, Math.PI / 2, 11) + `M${P(210, 588)}L${P(210, 356)}` + arrowHead(210, 356, -Math.PI / 2, 11)),
    note(236, 452, "WireGuard,", { size: 22 }),
    note(236, 480, "direct when it can", { size: 22 }),
  ],
};
// server: one of them
groups.server = {
  w: 2.2,
  items: [dimLine(560, 822, 1520, 822), mono(1040, 852, "ONE SERVER", { anchor: "middle", size: 20, ls: 5 })],
};
for (const g of Object.values(groups)) g.items = shift(g.items);
appendKeyed("stack", groups);
