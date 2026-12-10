// remote: A REMOTE NAMED HUB. Plain git talks to the hub through git-remote-hub, a remote
// helper git starts for any hub:// URL (cli/src/remote.ts:1-10; cli/package.json:11-14), on a
// remote named hub (cli/src/url.ts:11), so origin stays free for GitHub (README:37-44). The
// helper speaks list, fetch and push (remote.ts:9, 305-309) and moves objects in the code's own
// sizes: pushes in batches of up to 4 MiB or 2,000 objects, fetches in 8 MiB windows, objects
// over 1 MiB stored in 1 MiB chunks (remote.ts:18-21; module/src/store.ts:9), 100 MiB per
// object at most (module/src/index.ts:37). The working copy, git and the hub engrave first;
// then, keyed on the words: the helper and its numbers (K-2, "helper"), the remote named hub
// (K-5, the accent, "hub") and origin to GitHub (K-3, "origin").
//
//   node assets/plates/src/remote.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrowHead, hatch, folder, arrow } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

function drum(cx, top, rx, ry, bot) {
  let back = "", front = "", base = "";
  for (let i = 0; i <= 36; i++) {
    const a = Math.PI + (i / 36) * Math.PI, b = (i / 36) * Math.PI;
    back += `${i ? "L" : "M"}${P(cx + rx * Math.cos(a), top + ry * Math.sin(a))}`;
    front += `${i ? "L" : "M"}${P(cx + rx * Math.cos(b), top + ry * Math.sin(b))}`;
    base += `${i ? "L" : "M"}${P(cx + rx * Math.cos(b), bot + ry * Math.sin(b))}`;
  }
  return [path_(back), path_(front), line(cx - rx, top, cx - rx, bot), line(cx + rx, top, cx + rx, bot), path_(base)];
}

const Y = 470; // the line the push travels along

// ---------------------------------------------------------------- construction
con.push(centreLine(110, Y, 1490, Y, [10, 8]));
con.push(line(110, 800, 1490, 800));
con.push(ticks(110, 800, 1490, 800, 46, 5, 5, 1));
for (const x of [260, 615, 995, 1350]) con.push(centreLine(x, 300, x, 780));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the working copy: notes/
main.push(folder(130, 360, 260, 200, 0.34));
lbl.push(mono(152, 424, "notes/", { size: 22, ls: 0, weight: 600 }));
lbl.push(mono(152, 456, ".git", { size: 16, ls: 0 }));
for (let i = 0; i < 4; i++) det.push(circle(170 + i * 46, 512, 8));
for (let i = 0; i < 3; i++) det.push(line(178 + i * 46, 512, 208 + i * 46, 512));
lbl.push(mono(260, 600, "A WORKING COPY", { anchor: "middle", size: 17, ls: 3 }));

// ---------------------------------------------------------------- plain git
main.push(rect(480, 400, 270, 140, 10));
det.push(line(480, 426, 750, 426));
for (const dx of [16, 30, 44]) det.push(circle(480 + dx, 413, 4));
lbl.push(mono(615, 380, "PLAIN GIT", { anchor: "middle", size: 19, ls: 4 }));
lbl.push(mono(498, 470, "$ git push hub main", { size: 16, ls: 0 }));
lbl.push(mono(498, 502, "$ git pull hub main", { size: 16, ls: 0 }));

// ---------------------------------------------------------------- the hub
main.push(...drum(1350, 392, 125, 28, 560));
det.push(hatch(1350 + 125 - 20, 424, 16, 136, 6, -60));
lbl.push(mono(1350, 360, "THE HUB", { anchor: "middle", size: 19, ls: 4 }));
lbl.push(mono(1350, 470, "git_ref", { anchor: "middle", size: 16, ls: 0 }));
lbl.push(mono(1350, 502, "git_object", { anchor: "middle", size: 16, ls: 0 }));

writePlate("remote", "A remote named hub: plain git, a small helper, origin left for GitHub", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed groups
const groups = {};
// K-2 · helper: git-remote-hub, its verbs, and the sizes it moves objects in
{
  const x = 860, w = 270;
  groups[2] = {
    w: 2.4,
    items: [
      rect(x, 400, w, 140, 10),
      line(x, 426, x + w, 426),
      mono(x + w / 2, 380, "git-remote-hub", { anchor: "middle", size: 19, ls: 1, weight: 600 }),
      mono(x + w / 2, 486, "list · fetch · push", { anchor: "middle", size: 16, ls: 0 }),
      note(x + w / 2, 584, "git starts it for any hub:// URL", { anchor: "middle", size: 21 }),
      // the way back: fetches
      path_(`M${P(1222, 512)}L${P(x + w + 8, 512)}` + arrowHead(x + w + 8, 512, Math.PI, 11)),
      mono(860, 664, "PUSH", { size: 16, ls: 3 }),
      note(960, 664, "batches of up to 4 MiB or 2,000 objects", { size: 22 }),
      mono(860, 704, "FETCH", { size: 16, ls: 3 }),
      note(960, 704, "windows of 8 MiB", { size: 22 }),
      mono(860, 744, "STORE", { size: 16, ls: 3 }),
      note(960, 744, "1 MiB chunks, 100 MiB per object at most", { size: 22 }),
      line(860, 636, 1490, 636),
    ],
  };
}
// K-5 · the accent: the remote named hub, from the working copy through git and the helper
{
  groups[5] = {
    w: 3.2,
    items: [
      path_(`M${P(392, Y)}L${P(472, Y)}` + arrowHead(472, Y, 0, 12)),
      path_(`M${P(752, Y)}L${P(852, Y)}` + arrowHead(852, Y, 0, 12)),
      path_(`M${P(1132, Y)}L${P(1218, Y)}` + arrowHead(1218, Y, 0, 12)),
      mono(431, Y - 14, "hub", { anchor: "middle", size: 21, ls: 0, weight: 600 }),
      mono(130, 650, "remote hub", { size: 17, ls: 0, weight: 600 }),
      mono(130, 680, "hub://data.quirq.dev/notes", { size: 16, ls: 0 }),
    ],
  };
}
// K-3 · origin: left for GitHub
{
  groups[3] = {
    w: 2.4,
    items: [
      rect(130, 170, 260, 76, 12),
      mono(260, 216, "GITHUB", { anchor: "middle", size: 20, ls: 4 }),
      path_(`M${P(260, 360)}L${P(260, 254)}` + arrowHead(260, 254, -Math.PI / 2, 12)),
      mono(276, 300, "origin", { size: 19, ls: 0, weight: 600 }),
      note(276, 330, "stays free", { size: 22 }),
    ],
  };
}
appendKeyed("remote", groups);
