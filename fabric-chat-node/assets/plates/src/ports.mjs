// ports: CLOSED, THEN THREE PORTS. One company's server with the template's own example
// names (company.json: Aster Labs, aster.example). Inside, the ports the chat command never
// opens (README.md:126: 7054, 5984, 7053, 9443, 8080) and the node's peer and orderer. As it
// comes the node is closed to every other server (README.md:37): a wall (keyed K-wall, the
// scene fades it). Keyed groups: K-names (the three names pointed at the server,
// README.md:105), K-set (the one setting, README.md:37, 110), K-open (the node's three ports,
// README.md:122-124, in the accent).
//
//   node assets/plates/src/ports.mjs

import { W, H, line, rect, path_, hatch, arrow, register, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the server, its right edge broken by three doors
const S = { x: 380, y: 200, r: 960, b: 760 };
const DOORS = [366, 476, 586];
const GAP = 17;
{
  let d = `M${P(S.r, S.y + 14)}`;
  for (const y of DOORS) d += `L${P(S.r, y - GAP)}M${P(S.r, y + GAP)}`;
  d += `L${P(S.r, S.b - 14)}`;
  main.push(path_(`M${P(S.r - 14, S.y)}L${P(S.x + 14, S.y)}Q${P(S.x, S.y)} ${P(S.x, S.y + 14)}L${P(S.x, S.b - 14)}Q${P(S.x, S.b)} ${P(S.x + 14, S.b)}L${P(S.r - 14, S.b)}`));
  main.push(path_(`M${P(S.r - 14, S.y)}Q${P(S.r, S.y)} ${P(S.r, S.y + 14)}`));
  main.push(path_(`M${P(S.r, S.b - 14)}Q${P(S.r, S.b)} ${P(S.r - 14, S.b)}`));
  main.push(path_(d));
  for (const y of DOORS) det.push(path_(`M${P(S.r - 12, y - GAP)}L${P(S.r + 12, y - GAP)}M${P(S.r - 12, y + GAP)}L${P(S.r + 12, y + GAP)}`));
}
lbl.push(mono(S.x + 24, S.y + 44, "ASTER LABS' SERVER", { size: 19, ls: 4 }));
det.push(line(S.x + 24, S.y + 62, S.r - 24, S.y + 62));

// never opened
lbl.push(mono(S.x + 24, 306, "NEVER OPENED", { size: 15, ls: 3 }));
const NEVER = ["7054 · CA", "5984 · COUCHDB", "7053 · ORDERER ADMIN", "9443 · ORDERER STATUS", "8080 · THE APP"];
NEVER.forEach((s, i) => {
  const y = 324 + i * 54;
  main.push(rect(S.x + 24, y, 292, 40, 6));
  det.push(hatch(S.x + 284, y + 6, 26, 28, 6, -45));
  lbl.push(mono(S.x + 38, y + 26, s, { size: 16, ls: 1 }));
});
lbl.push(note(S.x + 24, 638, "./chat never opens these", { size: 21 }));

// the node
lbl.push(mono(736, 306, "THE NODE", { size: 15, ls: 3 }));
main.push(rect(736, 336, 160, 60, 8));
lbl.push(mono(816, 372, "PEER", { anchor: "middle", size: 18, ls: 2 }));
main.push(rect(736, 446, 160, 170, 8));
lbl.push(mono(816, 537, "ORDERER", { anchor: "middle", size: 18, ls: 2 }));
det.push(line(896, DOORS[0], S.r - 14, DOORS[0]));
det.push(line(896, DOORS[1], S.r - 14, DOORS[1]));
det.push(line(896, DOORS[2], S.r - 14, DOORS[2]));

// ---------------------------------------------------------------- other companies' servers
lbl.push(mono(1425, 292, "OTHER COMPANIES' SERVERS", { anchor: "middle", size: 15, ls: 2 }));
for (const y of DOORS) {
  main.push(rect(1330, y - 32, 190, 64, 9));
  det.push(path_(`M${P(1350, y - 8)}L${P(1352, y - 8)}M${P(1350, y + 10)}L${P(1352, y + 10)}M${P(1372, y - 8)}L${P(1490, y - 8)}M${P(1372, y + 10)}L${P(1460, y + 10)}`));
}

writePlate("ports", "The node's ports: closed as it comes, three open with node.address", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
appendKeyed("ports", {
  wall: {
    w: 1.4,
    items: [hatch(986, 214, 28, 532, 8, -45), path_(`M${P(986, 214)}L${P(986, 746)}M${P(1014, 214)}L${P(1014, 746)}`), mono(1000, 778, "CLOSED", { anchor: "middle", size: 15, ls: 4 })],
  },
  names: {
    items: [
      mono(64, 362, "THREE NAMES", { size: 15, ls: 3 }),
      mono(64, 404, "chat.aster.example", { size: 18, ls: 0.5 }),
      mono(64, 444, "peer.aster.example", { size: 18, ls: 0.5 }),
      mono(64, 484, "orderer.aster.example", { size: 18, ls: 0.5 }),
      path_(`M${P(318, 386)}L${P(326, 386)}L${P(326, 492)}L${P(318, 492)}`),
      arrow(332, 439, 374, 439, 10),
      note(64, 530, "all three lead", { size: 21 }),
      note(64, 556, "to the same server", { size: 21 }),
    ],
  },
  set: {
    items: [
      mono(1086, 690, "company.json", { size: 14, ls: 3 }),
      rect(1080, 704, 452, 50, 8),
      mono(1100, 736, '"node": { "address": "0.0.0.0" }', { size: 17, ls: 0 }),
    ],
  },
  open: {
    w: 3,
    items: [
      arrow(1322, DOORS[0], S.r + 8, DOORS[0], 12),
      arrow(1322, DOORS[1], S.r + 8, DOORS[1], 12),
      arrow(1322, DOORS[2], S.r + 8, DOORS[2], 12),
      mono(1030, DOORS[0] - 14, "7051 · THE PEER", { size: 16, ls: 1 }),
      mono(1030, DOORS[1] - 14, "7050 · THE ORDERER", { size: 16, ls: 1 }),
      mono(1030, DOORS[2] - 14, "7055 · ORDERER TO ORDERER", { size: 16, ls: 1 }),
    ],
  },
});
