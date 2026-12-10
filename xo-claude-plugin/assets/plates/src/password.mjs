// password: SHOWN ONCE, NEVER PRINTED. How a new app's one-time push password reaches Docker
// without passing through the conversation, from xo_app.py (FACTS.md "F10"):
//   `lp("app", "create", ..., secret=True)` captures xo-launchpad's JSON reply, which holds the
//   registry password (46-63, 288-294); `docker_dir` makes ~/.config/xo-plugin/docker/<app id>
//   (0700) with a config.json that keeps your Docker context and drops credsStore and
//   credHelpers (86-109); `save_login` writes auths[server] = {"auth": base64(user:password)}
//   with `write_private` (0600) (121-125, 138-155); `result = None` drops the only reference
//   (301-302); buildx pushes with DOCKER_CONFIG set to that folder (132-135, 170-191);
//   `docker login` is not used: it would fall back to the macOS keychain (139-143). Only the
//   JSON summary (stdout) and progress lines (stderr) come back to the conversation (9-12, 417).
// Keyed: K-1 Launchpad and the password, K-2 the helper, K-3 the file, K-4 the lock (accent),
// K-5 Docker reading it, K-6 the conversation, K-7 "never printed" (accent).
//
//   node assets/plates/src/password.mjs

import { W, H, line, circle, rect, path_, centreLine, register, mono, note, writePlate, P, arrowHead, folder, file } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const RY = 202; // the password's path, left to right
const FX = 1090, FY = 130, FW = 450, FH = 300; // the folder
const fx = 1116, fy = 198, fw = 398, fh = 212; // config.json
const CX = 70, CY = 486, CW = 940, CH = 354; // the conversation

// ---------------------------------------------------------------- construction
con.push(centreLine(80, RY, 1080, RY));
con.push(line(60, 458, 1060, 458));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

writePlate("password", "Shown once, never printed: the push password's path from Launchpad to Docker", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const right = (x1, x2, y) => path_(`M${P(x1, y)}L${P(x2, y)}` + arrowHead(x2, y, 0, 12));
const down = (x, y1, y2) => path_(`M${P(x, y1)}L${P(x, y2)}` + arrowHead(x, y2, Math.PI / 2, 12));

const groups = {
  // Launchpad answers app create with the push password, once
  1: {
    items: [
      rect(130, 146, 140, 48, 8),
      rect(130, 204, 140, 48, 8),
      circle(152, 170, 5),
      circle(152, 228, 5),
      line(172, 170, 248, 170),
      line(172, 228, 248, 228),
      mono(200, 296, "LAUNCHPAD", { anchor: "middle", size: 24, ls: 4, weight: 600 }),
      mono(200, 330, "app create NAME", { anchor: "middle", size: 20, ls: 0.2 }),
      mono(200, 360, "--template blank …", { anchor: "middle", size: 20, ls: 0.2 }),
      right(292, 556, RY),
      note(424, RY - 22, "the push password", { anchor: "middle", size: 25 }),
      mono(424, RY + 40, "SHOWN ONCE", { anchor: "middle", size: 23, ls: 4, weight: 600 }),
    ],
  },
  // the helper holds it in memory only
  2: {
    items: [
      rect(570, 130, 370, 150, 12),
      line(570, 160, 940, 160),
      circle(588, 145, 3.6),
      circle(602, 145, 3.6),
      circle(616, 145, 3.6),
      mono(596, 200, "xo_app.py up", { size: 24, ls: 0.5, weight: 600 }),
      mono(596, 238, "lp(…, secret=True)", { size: 20, ls: 0.2 }),
      mono(596, 266, "save_login(…)", { size: 20, ls: 0.2 }),
      mono(576, 326, "result = None", { size: 21, ls: 0.2, weight: 600 }),
      note(576, 360, "the only reference, dropped", { size: 23 }),
    ],
  },
  // written straight into the app's own Docker config
  3: {
    items: [
      right(950, 1076, RY),
      note(1013, RY - 22, "writes", { anchor: "middle", size: 24 }),
      folder(FX, FY, FW, FH),
      file(fx, fy, fw, fh, 0.1),
      mono(FX + 24, FY + 56, "~/.config/xo-plugin/docker/<app id>/", { size: 18, ls: 0 }),
      mono(fx + 22, fy + 38, "config.json", { size: 21, ls: 0.3, weight: 600 }),
      mono(fx + 22, fy + 86, '"auths": {', { size: 19, ls: 0 }),
      mono(fx + 46, fy + 118, '"registry.xo.builders": {', { size: 19, ls: 0 }),
      mono(fx + 70, fy + 150, '"auth": "…" } }', { size: 19, ls: 0 }),
      note(fx + 22, fy + 196, "auth: base64 of username:password", { size: 21 }),
    ],
  },
  // the lock: folder 0700, file 0600 (the accent)
  4: {
    w: 3.0,
    items: [
      rect(FX + 4, FY + FH + 26, 26, 22, 4),
      path_(`M${P(FX + 9, FY + FH + 26)}V${FY + FH + 17}A8 8 0 0 1 ${P(FX + 25, FY + FH + 17)}V${FY + FH + 26}`),
      mono(FX + 44, FY + FH + 46, "folder 0700 · file 0600", { size: 22, ls: 1, weight: 600 }),
    ],
  },
  // docker reads the login from that folder, never from the keychain
  5: {
    items: [
      down(1315, FY + FH + 66, 532),
      mono(1330, 506, "DOCKER_CONFIG", { size: 18, ls: 1 }),
      rect(FX, 540, FW, 104, 12),
      mono(FX + 24, 582, "docker buildx build --push", { size: 20, ls: 0.2, weight: 600 }),
      note(FX + 24, 620, "reads the login from that folder", { size: 22 }),
      down(1315, 650, 700),
      mono(1315, 730, "registry.xo.builders", { anchor: "middle", size: 20, ls: 0.3 }),
      mono(FX + 8, 790, "docker login", { size: 20, ls: 0.2 }),
      right(FX + 170, FX + 224, 784),
      mono(FX + 236, 790, "macOS keychain", { size: 20, ls: 0.2 }),
      line(FX, 784, FX + 420, 784),
      note(FX + 8, 828, "not used: it would keep the password there", { size: 21 }),
    ],
  },
  // what comes back to the conversation
  6: {
    items: [
      down(880, 290, CY - 8),
      mono(896, 420, "stdout, stderr", { size: 18, ls: 0.5 }),
      rect(CX, CY, CW, CH, 16),
      path_(`M${P(CX + 32, CY + 30)}H${CX + 82}A8 8 0 0 1 ${P(CX + 90, CY + 38)}V${CY + 62}A8 8 0 0 1 ${P(CX + 82, CY + 70)}H${CX + 52}L${P(CX + 40, CY + 82)}V${CY + 70}H${CX + 32}A8 8 0 0 1 ${P(CX + 24, CY + 62)}V${CY + 38}A8 8 0 0 1 ${P(CX + 32, CY + 30)}Z`),
      mono(CX + 112, CY + 50, "THE CONVERSATION", { size: 24, ls: 4, weight: 600 }),
      note(CX + 112, CY + 82, "what Claude sees", { size: 23 }),
      mono(CX + 32, CY + 140, "stdout", { size: 20, ls: 0.5, weight: 600 }),
      mono(CX + 150, CY + 140, '{"ok": true, "url": …, "status": …, "release": …}', { size: 20, ls: 0 }),
      mono(CX + 32, CY + 180, "stderr", { size: 20, ls: 0.5, weight: 600 }),
      note(CX + 150, CY + 180, "progress lines: creating, building, pushed, waiting", { size: 22 }),
    ],
  },
  // the password: never printed (the accent)
  7: {
    w: 3.0,
    items: [
      line(CX + 32, CY + 222, CX + CW - 32, CY + 222),
      mono(CX + 32, CY + 280, "THE PASSWORD: NEVER PRINTED", { size: 30, ls: 4, weight: 600 }),
      note(CX + 32, CY + 320, "so it never enters the conversation", { size: 25 }),
    ],
  },
};
appendKeyed("password", groups);
