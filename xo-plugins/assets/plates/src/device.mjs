// device: connect once, with the hub's device login (FACTS.md "F10"), from the agents-hub skill
// and its script (AH:11-27; connect-hub.mjs). Four steps (AH:18-24): 1 find your hub (the
// launchpad tool list_apps, the app whose template is agents-hub, or the address you give);
// 2 `connect-hub.mjs start <hub>`: POST /api/connect/device with a PKCE challenge, and Claude
// shows the link and the code (CH:82-97, 139); 3 you open the link in any browser, sign in to
// your hub, check the same code and approve (README.md:51-52; the hub names the request "xo Claude
// Code plugin", marked unverified, CH:60-61); 4 `connect-hub.mjs wait` polls POST
// /api/connect/device/token (every 5 s by default) until it prints "Connected." (CH:103-132,
// 143). The script's own output strings, with placeholders, are an EXAMPLE: it was not run.
// The accent: the browser and the script never need to reach each other, only the hub (CH:2-3).
// Keyed: K-1 find, K-2 start, K-3 you and the browser, K-4 wait, K-5 the accent.
//
//   node assets/plates/src/device.mjs

import { line, circle, rect, path_, centreLine, register, mono, note, writePlate, P, arrowHead, ticks, hatch } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const CX = 70, BX = 1100, HX = 600, Y0 = 150, PW = 430, PH = 370, HW = 400;
const num = (x, y, n) => [circle(x, y, 15), mono(x, y + 6, String(n), { anchor: "middle", size: 17, ls: 0, weight: 600 })];
const dashed = (pts, end) => {
  // a dashed polyline: 16 on, 10 off; an arrowhead at the end if asked
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    for (let t = 0; t < L; t += 26) {
      const e = Math.min(t + 16, L);
      const last = i === pts.length - 2 && e >= L - 0.01;
      out.push(path_(`M${P(x1 + ux * t, y1 + uy * t)}L${P(x1 + ux * e, y1 + uy * e)}` + (last && end ? arrowHead(x2, y2, Math.atan2(uy, ux), 12) : "")));
    }
  }
  return out;
};
const shadow = (x, y, w, h) => [path_(`M${P(x + w, y + 14)}V${y + h}`), hatch(x + w + 2, y + 14, 10, h - 6, 5, -45)];
const right = (x1, x2, y) => path_(`M${P(x1, y)}H${x2}` + arrowHead(x2, y, 0, 11));
const left = (x1, x2, y) => path_(`M${P(x1, y)}H${x2}` + arrowHead(x2, y, Math.PI, 11));

// ---------------------------------------------------------------- construction
con.push(ticks(40, 160, 40, 820, 66, 6, 5, 1));
con.push(centreLine(HX + HW / 2, 120, HX + HW / 2, Y0 - 8, [10, 8]));
con.push(centreLine(HX + HW / 2, Y0 + PH + 8, HX + HW / 2, 840, [10, 8]));
for (const [x, y] of [[40, 40], [1560, 40], [40, 960], [1560, 960]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the three places (base layers)
main.push(rect(CX, Y0, PW, PH, 14), line(CX, Y0 + 40, CX + PW, Y0 + 40));
main.push(rect(HX, Y0, HW, PH, 14));
main.push(rect(BX, Y0, PW, PH, 14), line(BX, Y0 + 40, BX + PW, Y0 + 40), rect(BX + 90, Y0 + 10, 320, 20, 10));
for (const x of [CX, BX]) for (const k of [0, 1, 2]) det.push(circle(x + 22 + k * 18, Y0 + 20, 5));
det.push(...shadow(CX, Y0, PW, PH), ...shadow(HX, Y0, HW, PH), ...shadow(BX, Y0, PW, PH));
lbl.push(mono(CX + 86, Y0 + 27, "CLAUDE CODE", { size: 18, ls: 3, weight: 600 }));
lbl.push(note(CX + 20, Y0 + 74, "your computer, a cloud workspace or SSH", { size: 21 }));
lbl.push(mono(HX + 22, Y0 + 46, "YOUR HUB", { size: 26, ls: 5, weight: 600 }));
lbl.push(mono(BX + 108, Y0 + 25, "<link>", { size: 15, ls: 0 }));
lbl.push(mono(BX + 22, Y0 + 82, "ANY BROWSER", { size: 24, ls: 5, weight: 600 }));

writePlate("device", "Connect once: the hub's device login, a link and a code", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const groups = {
  // 1 find your hub
  1: {
    items: [
      ...num(CX + 34, Y0 + 110, 1),
      mono(CX + 62, Y0 + 117, "find your hub", { size: 20, ls: 0.3, weight: 600 }),
      mono(CX + 62, Y0 + 145, "list_apps: template agents-hub", { size: 16, ls: 0 }),
      note(CX + 62, Y0 + 171, "or the address you give", { size: 20 }),
    ],
  },
  // 2 start: a link and a code
  2: {
    items: [
      ...num(CX + 34, Y0 + 200, 2),
      mono(CX + 62, Y0 + 207, "connect-hub.mjs start <hub>", { size: 17, ls: 0, weight: 600 }),
      mono(CX + 62, Y0 + 235, "Open <link> and approve", { size: 17, ls: 0 }),
      mono(CX + 62, Y0 + 259, "the code <code>.", { size: 17, ls: 0 }),
      mono(CX + 62, Y0 + 283, "Then run: … wait", { size: 17, ls: 0 }),
      mono(CX + PW - 16, Y0 + 259, "EXAMPLE", { anchor: "end", size: 13, ls: 3 }),
      right(CX + PW + 8, HX - 8, Y0 + 190),
      left(HX - 8, CX + PW + 8, Y0 + 226),
      mono(CX + PW + 50, Y0 + 180, "start", { anchor: "middle", size: 14, ls: 0.5 }),
      mono(CX + PW + 54, Y0 + 248, "link, code", { anchor: "middle", size: 13, ls: 0 }), // clear of the shadow
      mono(HX + 22, Y0 + 116, "POST /api/connect/device", { size: 17, ls: 0, weight: 600 }),
      note(HX + 22, Y0 + 144, "a PKCE challenge in: the login is bound", { size: 19 }),
      note(HX + 22, Y0 + 168, "to the script, so only it gets the token", { size: 19 }),
    ],
  },
  // 3 you carry the link and the code to any browser, and approve
  3: {
    items: [
      ...dashed([[CX + 230, Y0 + PH + 8], [CX + 230, 760], [HX + HW / 2 - 40, 760]], true),
      circle(HX + HW / 2, 722, 18),
      path_(`M${P(HX + HW / 2 - 30, 776)}Q${P(HX + HW / 2 - 30, 746)} ${P(HX + HW / 2, 746)}Q${P(HX + HW / 2 + 30, 746)} ${P(HX + HW / 2 + 30, 776)}`),
      ...dashed([[HX + HW / 2 + 40, 760], [BX + 200, 760], [BX + 200, Y0 + PH + 8]], true),
      ...num(BX + 34, Y0 + 130, 3),
      left(BX - 8, HX + HW + 8, Y0 + 250),
      note(HX + HW / 2, 810, "you", { anchor: "middle", size: 23 }),
      note(CX + 470, 746, "the link and the code", { anchor: "middle", size: 22 }),
      note(BX - 60, 746, "you open the link", { anchor: "middle", size: 22 }),
      mono(BX + 62, Y0 + 137, "open the link", { size: 19, ls: 0.3 }),
      mono(BX + 62, Y0 + 169, "sign in to your hub", { size: 19, ls: 0.3 }),
      mono(BX + 62, Y0 + 201, "check the same code", { size: 19, ls: 0.3 }),
      mono(BX + 62, Y0 + 233, "approve", { size: 19, ls: 0.3, weight: 600 }),
      mono(BX + 22, Y0 + 300, '"xo Claude Code plugin"', { size: 16, ls: 0 }),
      note(BX + 22, Y0 + 326, "named on the approval page, as unverified", { size: 19 }),
      mono(HX + HW + 50, Y0 + 240, "approve", { anchor: "middle", size: 15, ls: 0.3 }),
    ],
  },
  // 4 wait: Connected.
  4: {
    items: [
      ...num(CX + 34, Y0 + 318, 4),
      mono(CX + 62, Y0 + 325, "connect-hub.mjs wait", { size: 17, ls: 0, weight: 600 }),
      mono(CX + 62, Y0 + 355, "Connected.", { size: 20, ls: 0.3, weight: 600 }),
      right(CX + PW + 8, HX - 8, Y0 + 298),
      left(HX - 8, CX + PW + 8, Y0 + 334),
      mono(CX + PW + 50, Y0 + 288, "wait", { anchor: "middle", size: 14, ls: 0.5 }),
      mono(CX + PW + 50, Y0 + 356, "token", { anchor: "middle", size: 14, ls: 0.5 }),
      mono(HX + 22, Y0 + 304, "POST /api/connect/device/token", { size: 16, ls: 0, weight: 600 }),
      note(HX + 22, Y0 + 332, "every 5 s, until you approve", { size: 19 }),
    ],
  },
  // the accent: they never need to reach each other, only the hub
  5: {
    w: 3.0,
    items: [
      ...dashed([[CX + PW + 10, 590], [BX - 10, 590]], false),
      path_(`M${P(HX + HW / 2 - 14, 576)}L${P(HX + HW / 2 + 14, 604)}M${P(HX + HW / 2 + 14, 576)}L${P(HX + HW / 2 - 14, 604)}`),
      note(HX + HW / 2, 646, "they never need to reach each other, only the hub", { anchor: "middle", size: 25 }),
    ],
  },
};
appendKeyed("device", groups);
