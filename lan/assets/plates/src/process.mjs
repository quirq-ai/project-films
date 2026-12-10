// process: INSIDE lan up. One machine in section (README.md:11, DESIGN.md:50, cli/up.go:87-187):
// the `lan up` process holds its own tsnet node, WireGuard included, and serves the manifest
// and the shares itself; the operating system is asked for neither root nor a system VPN.
// Drawn in the right part of the sheet; the scene sets the two real `lan up` outputs on the
// left. Keyed: the node (the accent) on "WireGuard", the parts on "itself", the strikes on
// "root" and "VPN".
//
//   node assets/plates/src/process.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { padlock } from "./glyphs.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
con.push(centreLine(800, 590, 1560, 590));
con.push(line(800, 860, 1540, 860));
con.push(ticks(800, 860, 1540, 860, 37, 6, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the machine, the process, the OS
main.push(rect(800, 150, 740, 680, 24));
det.push(rect(812, 162, 716, 656, 16));
lbl.push(mono(820, 132, "ONE MACHINE", { size: 20, ls: 4 }));
// the process
main.push(rect(850, 214, 640, 350, 18));
det.push(rect(860, 224, 620, 330, 12));
lbl.push(mono(878, 258, "lan up", { size: 22, ls: 1, weight: 600 }));
lbl.push(note(1462, 258, "one process, no daemon", { anchor: "end", size: 22 }));
// the node inside it, faint until it is named
det.push(rect(880, 290, 300, 240, 12));
// the parts, faint until named
for (let i = 0; i < 4; i++) det.push(rect(1210, 290 + i * 62, 252, 50, 8));
// the operating system
main.push(rect(850, 612, 640, 170, 10));
det.push(hatch(852, 614, 636, 30, 9, -45));
lbl.push(mono(1170, 674, "THE OPERATING SYSTEM", { anchor: "middle", size: 18, ls: 3 }));
main.push(rect(890, 700, 250, 58, 8));
main.push(rect(1200, 700, 250, 58, 8));
lbl.push(mono(1015, 737, "root", { anchor: "middle", size: 20, ls: 1 }));
lbl.push(mono(1325, 737, "a system VPN", { anchor: "middle", size: 20, ls: 1 }));

writePlate("process", "Inside lan up", { con, main, det, acc, lbl });

const groups = {};
// WireGuard (accent): the node, in the process
{
  const lock = padlock(1030, 372, 40);
  groups.wg = {
    w: 3.2,
    items: [
      rect(880, 290, 300, 240, 12),
      ...lock.main,
      ...lock.det,
      mono(1030, 444, "WIREGUARD", { anchor: "middle", size: 20, ls: 4 }),
      mono(1030, 474, "tsnet", { anchor: "middle", size: 18, ls: 1 }),
      mono(1030, 504, "100.64.0.1", { anchor: "middle", size: 18, ls: 1 }),
    ],
  };
}
// itself: what the process serves on the network
groups.parts = {
  w: 2.2,
  items: [
    mono(1226, 322, ":7000", { size: 17, ls: 0 }),
    mono(1296, 322, "the manifest", { size: 17, ls: 0 }),
    mono(1226, 384, ":7001", { size: 17, ls: 0 }),
    mono(1296, 384, "web → :3000", { size: 17, ls: 0 }),
    mono(1226, 446, ":7002", { size: 17, ls: 0 }),
    mono(1296, 446, "assets", { size: 17, ls: 0 }),
    mono(1226, 508, "every 5 s", { size: 17, ls: 0 }),
    mono(1336, 508, "the roster", { size: 17, ls: 0 }),
  ],
};
// root, VPN: struck, not needed
groups.root = { w: 2.6, items: [line(900, 750, 1130, 708)] };
groups.vpn = { w: 2.6, items: [line(1210, 750, 1440, 708), note(1170, 804, "neither is needed", { anchor: "middle", size: 22 })] };
appendKeyed("process", groups);
