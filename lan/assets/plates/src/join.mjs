// join: JOINING. `lan join <code>` as a sequence plate (server/main.go:136-166 and 209-242,
// server/headscale.go:84-98): Bob, lan-server with its state.json, and Headscale. The three
// heads engrave first; each step is a keyed group the scene draws on the word that names it:
// the request on "joins", the hash on "hash", the code marked used on "used", the Headscale
// user and the policy on "Headscale", the five minute key (the accent) on "key", and the
// answer saved as net.json after it. Values are the LOCAL RUN's (FACTS.md).
//
//   node assets/plates/src/join.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrowHead, file, writing, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";
import { terminal, server } from "./glyphs.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const X = { B: 230, S: 760, H: 1330 };
const TOP = 262, BOT = 850;

// ---------------------------------------------------------------- construction
for (const x of Object.values(X)) con.push(centreLine(x, TOP, x, BOT));
con.push(line(90, 250, 1500, 250));
con.push(ticks(90, 250, 1500, 250, 47, 5, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the heads
{ // Bob: a terminal
  const t = terminal(X.B - 80, 104, 160, 100);
  main.push(...t.main); det.push(...t.det);
}
{ // lan-server, with state.json beside it
  const s = server(X.S - 70, 100, 140, 108, 3);
  main.push(...s.main); det.push(...s.det);
  main.push(file(X.S + 110, 114, 58, 74));
  det.push(writing(X.S + 120, 146, 34, 3, 12, 2));
}
{ // Headscale: a control plane drawn as a hub with five spokes
  const cx = X.H, cy = 154;
  main.push(circle(cx, cy, 52));
  det.push(circle(cx, cy, 16));
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    det.push(line(cx + 16 * Math.cos(a), cy + 16 * Math.sin(a), cx + 52 * Math.cos(a), cy + 52 * Math.sin(a)));
    det.push(circle(cx + 66 * Math.cos(a), cy + 66 * Math.sin(a), 7));
  }
}
lbl.push(mono(X.B, 238, "BOB · lan join", { anchor: "middle", size: 20, ls: 3 }));
lbl.push(mono(X.S, 238, "LAN-SERVER", { anchor: "middle", size: 20, ls: 3 }));
lbl.push(mono(X.S + 139, 212, "state.json", { anchor: "middle", size: 15, ls: 0.5 }));
lbl.push(mono(X.H, 238, "HEADSCALE", { anchor: "middle", size: 20, ls: 3 }));

writePlate("join", "Joining: Bob, lan-server and Headscale", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the steps (keyed)
const msg = (x1, x2, y, top, under, { r = 15, num, dash = false } = {}) => {
  const dir = Math.sign(x2 - x1), a = x1 + dir * (num ? r + 4 : 6), b = x2 - dir * 8;
  const items = [];
  if (num) items.push(circle(x1, y, r));
  if (dash) {
    let d = "";
    for (let x = a; dir > 0 ? x < b - 12 : x > b + 12; x += dir * 22) d += `M${P(x, y)}L${P(x + dir * 12, y)}`;
    items.push(path_(d + arrowHead(b, y, dir > 0 ? 0 : Math.PI, 12)));
  } else items.push(path_(`M${P(a, y)}L${P(b, y)}` + arrowHead(b, y, dir > 0 ? 0 : Math.PI, 12)));
  if (num) items.push(mono(x1, y + 6, String(num), { anchor: "middle", size: 16, ls: 0, weight: 600 }));
  const mid = (x1 + x2) / 2;
  if (top) items.push(mono(mid, y - 14, top, { anchor: "middle", size: 19, ls: 2 }));
  if (under) items.push(mono(mid, y + 30, under, { anchor: "middle", size: 17, ls: 0.5 }));
  return items;
};
const groups = {};
// joins: the request, with the code and Bob's token
groups.joins = { w: 2.4, items: msg(X.B, X.S, 300, "POST /join", "lan_koq7w3…  +  Bob's token", { num: 1 }) };
// hash: the server hashes the code and finds it in state.json
{
  const y = 382, x0 = 800, w = 300;
  groups.hash = {
    w: 2.2,
    items: [
      rect(X.S - 10, 350, 20, 130, 3),
      circle(X.S - 34, 366, 15),
      mono(X.S - 34, 372, "2", { anchor: "middle", size: 16, ls: 0, weight: 600 }),
      path_(`M${P(X.S - 30, 408)}L${P(X.S - 120, 408)}`),
      mono(X.S - 128, 402, "SHA-256", { anchor: "end", size: 18, ls: 2 }),
      mono(X.S - 128, 428, "of the code", { anchor: "end", size: 16, ls: 0.5 }),
      rect(x0, y - 30, w, 132, 6),
      line(x0, y + 4, x0 + w, y + 4),
      mono(x0 + 16, y - 6, "state.json · invites", { size: 16, ls: 1 }),
      mono(x0 + 16, y + 32, "hash", { size: 17, ls: 0 }),
      mono(x0 + 120, y + 32, "d77039c1ac52…", { size: 17, ls: 0 }),
      mono(x0 + 16, y + 58, "network", { size: 17, ls: 0 }),
      mono(x0 + 120, y + 58, "68sd6m", { size: 17, ls: 0 }),
      mono(x0 + 16, y + 84, "used", { size: 17, ls: 0 }),
      path_(`M${P(X.S + 12, 408)}L${P(x0 - 8, 408)}` + arrowHead(x0 - 8, 408, 0, 10)),
      note(x0 + w + 24, y + 22, "the code itself", { size: 22 }),
      note(x0 + w + 24, y + 50, "is never saved", { size: 22 }),
    ],
  };
  // used: false, struck, then true
  groups.used = {
    w: 2.4,
    items: [
      mono(x0 + 120, y + 84, "false", { size: 17, ls: 0 }),
      line(x0 + 116, y + 78, x0 + 176, y + 78),
      mono(x0 + 196, y + 84, "true", { size: 17, ls: 0, weight: 700 }),
    ],
  };
}
// Headscale: a user for Bob in this network, and the policy rewritten
groups.headscale = {
  w: 2.4,
  items: [
    ...msg(X.S, X.H, 540, "CREATE USER", "bob-68sd6m", { num: 3 }),
    ...msg(X.S, X.H, 622, "SET POLICY", "group:68sd6m  +  bob", { num: 4 }),
    // Headscale's users after the join (headscale users list, LOCAL RUN)
    line(X.H + 26, 520, X.H + 210, 520),
    mono(X.H + 26, 548, "USERS", { size: 16, ls: 3 }),
    mono(X.H + 26, 578, "alice-68sd6m", { size: 17, ls: 0 }),
    mono(X.H + 26, 604, "bob-68sd6m", { size: 17, ls: 0 }),
  ],
};
// key (accent): a pre-auth key, single use, five minutes
groups.key = {
  w: 3.2,
  items: [
    ...msg(X.S, X.H, 704, "PRE-AUTH KEY", null, { num: 5 }),
    ...msg(X.H, X.S, 742, null, null, { dash: true }),
    mono((X.S + X.H) / 2, 774, "single use · expires in 5 minutes", { anchor: "middle", size: 18, ls: 0.5 }),
  ],
};
// answer: back to Bob, saved as net.json
groups.answer = {
  w: 2.4,
  items: [
    ...msg(X.S, X.B, 808, null, null, { num: 6 }),
    mono((X.S + X.B) / 2, 792, "network · handle · key", { anchor: "middle", size: 17, ls: 0.5 }),
    file(X.B - 160, 772, 46, 60),
    writing(X.B - 151, 793, 26, 3, 10, 7),
    mono((X.S + X.B) / 2, 840, "saved: ~/.lan/networks/68sd6m/net.json", { anchor: "middle", size: 17, ls: 0 }),
  ],
};
appendKeyed("join", groups);
