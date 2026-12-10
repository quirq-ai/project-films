// route: ONE SENTENCE TO A URL. The six steps of the README's own sentence (README.md:3-5):
// "it writes a Dockerfile if needed, creates the app, builds for linux/amd64, pushes to
// registry.xo.builders, waits for the release and gives you the URL." The upper half stays
// empty: the scene sets the sentence there. Keyed: K-1 to K-6, one station each (with the
// arrow into it); the URL (K-6) is the accent. 01 draws it station by station; 02 and 13 show
// it whole, as a ghost.
//
//   node assets/plates/src/route.mjs

import { W, H, line, circle, ellipse, rect, path_, centreLine, ticks, register, mono, note, writePlate, P, arrowHead, file, writing } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const Y = 560; // the route's centre line
const XS = [160, 416, 672, 928, 1184, 1440];

// ---------------------------------------------------------------- construction
con.push(centreLine(60, Y, 1540, Y));
con.push(line(90, 790, 1510, 790));
con.push(ticks(90, 790, 1510, 790, 60, 5, 5, -1));
for (const x of XS) con.push(line(x, 660, x, 676));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

writePlate("route", "One sentence to a URL: the six steps the README promises", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: the six stations
const into = (i) => path_(`M${P(XS[i - 1] + 78, Y)}L${P(XS[i] - 80, Y)}` + arrowHead(XS[i] - 80, Y, 0, 12));
const title = (x, s) => mono(x, 712, s, { anchor: "middle", size: 26, ls: 4, weight: 600 });
const sub = (x, s) => note(x, 748, s, { anchor: "middle", size: 25 });
const subMono = (x, s, size = 21) => mono(x, 746, s, { anchor: "middle", size, ls: 0.5 });

const groups = {};
// 1 · a Dockerfile, if needed
{
  const x = XS[0];
  groups[1] = {
    items: [
      file(x - 48, Y - 64, 96, 128, 0.28),
      writing(x - 30, Y - 14, 60, 4, 17, 3),
      title(x, "DOCKERFILE"),
      sub(x, "if needed"),
    ],
  };
}
// 2 · the app: one container
{
  const x = XS[1];
  groups[2] = {
    items: [
      into(1),
      path_(`M${P(x, Y - 62)}L${P(x + 58, Y - 32)}L${P(x + 58, Y + 34)}L${P(x, Y + 64)}L${P(x - 58, Y + 34)}L${P(x - 58, Y - 32)}Z`),
      path_(`M${P(x - 58, Y - 32)}L${P(x, Y - 2)}L${P(x + 58, Y - 32)}M${P(x, Y - 2)}L${P(x, Y + 64)}`),
      title(x, "THE APP"),
      sub(x, "created"),
    ],
  };
}
// 3 · build for linux/amd64: image layers
{
  const x = XS[2];
  groups[3] = {
    items: [
      into(2),
      path_(`M${P(x - 64, Y - 26)}L${P(x, Y - 56)}L${P(x + 64, Y - 26)}L${P(x, Y + 4)}Z`),
      path_(`M${P(x - 64, Y)}L${P(x, Y + 30)}L${P(x + 64, Y)}`),
      path_(`M${P(x - 64, Y + 26)}L${P(x, Y + 56)}L${P(x + 64, Y + 26)}`),
      title(x, "BUILD"),
      subMono(x, "linux/amd64"),
    ],
  };
}
// 4 · push to the registry: a rack
{
  const x = XS[3];
  groups[4] = {
    items: [
      into(3),
      rect(x - 62, Y - 56, 124, 112, 9),
      line(x - 62, Y - 19, x + 62, Y - 19),
      line(x - 62, Y + 18, x + 62, Y + 18),
      rect(x - 48, Y - 48, 24, 22, 3),
      rect(x - 18, Y - 48, 24, 22, 3),
      rect(x - 48, Y - 11, 24, 22, 3),
      rect(x + 12, Y + 26, 24, 22, 3),
      title(x, "PUSH"),
      subMono(x, "registry.xo.builders", 19),
    ],
  };
}
// 5 · the release, waited for: a clock
{
  const x = XS[4];
  const tk = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    tk.push(`M${P(x + Math.cos(a) * 46, Y + Math.sin(a) * 46)}L${P(x + Math.cos(a) * 54, Y + Math.sin(a) * 54)}`);
  }
  groups[5] = {
    items: [
      into(4),
      circle(x, Y, 58),
      path_(tk.join("")),
      path_(`M${P(x, Y)}L${P(x, Y - 38)}`),
      path_(`M${P(x, Y)}L${P(x + 26, Y + 14)}`),
      title(x, "RELEASE"),
      sub(x, "waited for"),
    ],
  };
}
// 6 · the URL: a globe (the accent)
{
  const x = XS[5];
  groups[6] = {
    w: 3.0,
    items: [
      into(5),
      circle(x, Y, 58),
      ellipse(x, Y, 26, 58),
      line(x - 58, Y, x + 58, Y),
      path_(`M${P(x - 50, Y - 29)}Q${P(x, Y - 20)} ${P(x + 50, Y - 29)}`),
      path_(`M${P(x - 50, Y + 29)}Q${P(x, Y + 38)} ${P(x + 50, Y + 29)}`),
      title(x, "URL"),
      sub(x, "given to you"),
    ],
  };
}
appendKeyed("route", groups);
