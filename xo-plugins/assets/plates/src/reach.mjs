// reach: the hook. From Claude Code with the xo plugin, two reaches (FACTS.md "F05"): through
// XO's MCP server to your Launchpad apps (README.md:39-40; LP:3 "reading, creating, changing or
// fixing them"), and through the agents-hub skill to your own Agents Hub, where a coding task
// runs as a chat with its own sandbox and Claude checks back later (README.md:43, AH:3, 8-9).
// Keyed: K-1 Claude Code and the plugin, K-2 Launchpad and your apps, K-3 a coding task handed
// off, K-4 your own Agents Hub, K-5 check back later (accent).
//
//   node assets/plates/src/reach.mjs

import { line, circle, rect, path_, centreLine, register, mono, note, writePlate, P, arrowHead, ticks, hatch, writing, dimLine } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const TX = 90, TY = 330, TW = 440, TH = 300; // Claude Code
const JX = 700, JY = 480; // the plugin, where the two reaches part
const LX = 880, LY = 150, LW = 640, LH = 290; // Launchpad
const AX = 880, AY = 530, AW = 640, AH = 290; // Agents Hub

// ---------------------------------------------------------------- construction
con.push(centreLine(TX + TW + 6, JY, JX - 34, JY));
con.push(centreLine(JX, 170, JX, 800));
con.push(dimLine(LX, LY - 18, LX + LW, LY - 18));
con.push(ticks(56, 170, 56, 800, 63, 7, 7, -1));
con.push(line(TX, TY + TH + 112, TX + TW, TY + TH + 112));
for (const [x, y] of [[40, 40], [1560, 40], [40, 960], [1560, 960]]) con.push(register(x, y, 14));

writePlate("reach", "From Claude Code, two reaches: your Launchpad apps and your own Agents Hub", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const shadow = (x, y, w, h) => [path_(`M${P(x + w, y + 14)}V${y + h}`), hatch(x + w + 2, y + 14, 12, h - 4, 6, -45), hatch(x + 14, y + h + 2, w - 12, 12, 6, -45)];

const groups = {
  // Claude Code, with the xo plugin
  1: {
    items: [
      rect(TX, TY, TW, TH, 14),
      line(TX, TY + 42, TX + TW, TY + 42),
      circle(TX + 24, TY + 21, 5.5),
      circle(TX + 44, TY + 21, 5.5),
      circle(TX + 64, TY + 21, 5.5),
      ...shadow(TX, TY, TW, TH),
      rect(TX + 58, TY + 80, 15, 28, 2),
      writing(TX + 30, TY + 150, TW - 90, 5, 26, 3),
      mono(TX + 96, TY + 28, "claude", { size: 18, ls: 1 }),
      mono(TX + 30, TY + 103, ">", { size: 28, ls: 0, weight: 600 }),
      mono(TX + TW / 2, TY + TH + 56, "CLAUDE CODE", { anchor: "middle", size: 28, ls: 6, weight: 600 }),
      note(TX + TW / 2, TY + TH + 94, "with the xo plugin", { anchor: "middle", size: 26 }),
      // the plugin: where the two reaches part
      path_(`M${P(TX + TW, JY)}H${JX - 30}`),
      circle(JX, JY, 30),
      circle(JX, JY, 9),
      path_(`M${P(JX - 12, JY - 30)}V${JY - 44}M${P(JX + 12, JY - 30)}V${JY - 44}`),
      mono(JX - 92, JY - 16, "xo", { anchor: "middle", size: 22, ls: 2, weight: 600 }),
    ],
  },
  // through XO's MCP server, to your Launchpad apps
  2: {
    items: [
      path_(`M${P(JX, JY - 30)}V${LY + 180}Q${P(JX, LY + 150)} ${P(JX + 30, LY + 150)}H${LX - 8}` + arrowHead(LX - 8, LY + 150, 0, 12)),
      rect(LX, LY, LW, LH, 14),
      ...shadow(LX, LY, LW, LH),
      ...[0, 1, 2].flatMap((i) => {
        const x = LX + 32 + i * 200, y = LY + 112;
        return [rect(x, y, 176, 112, 10), line(x, y + 30, x + 176, y + 30), circle(x + 18, y + 15, 5), writing(x + 18, y + 58, 130, 3, 18, i + 7)];
      }),
      mono(LX + 32, LY + 50, "LAUNCHPAD", { size: 28, ls: 6, weight: 600 }),
      note(LX + 32, LY + 88, "your apps, through XO's MCP server", { size: 26 }),
      ...[0, 1, 2].map((i) => mono(LX + 70 + i * 200, LY + 128, "app", { size: 16, ls: 1 })),
      mono(LX + 32, LY + LH - 22, "read · create · change · fix", { size: 20, ls: 1 }),
    ],
  },
  // a coding task, handed off
  3: {
    items: [
      path_(`M${P(JX, JY + 30)}V${AY + 90}Q${P(JX, AY + 120)} ${P(JX + 30, AY + 120)}H${LX - 8}` + arrowHead(LX - 8, AY + 120, 0, 12)),
      rect(JX + 44, AY + 92, 100, 56, 8),
      writing(JX + 60, AY + 112, 68, 2, 16, 11),
      note(JX + 94, AY + 186, "a coding task", { anchor: "middle", size: 25 }),
    ],
  },
  // your own Agents Hub: the task is a chat, with its own sandbox
  4: {
    items: [
      rect(AX, AY, AW, AH, 14),
      ...shadow(AX, AY, AW, AH),
      rect(AX + 32, AY + 112, 250, 140, 10),
      path_(`M${P(AX + 52, AY + 150)}H${AX + 200}M${P(AX + 52, AY + 176)}H${AX + 250}M${P(AX + 52, AY + 202)}H${AX + 170}`),
      path_(`M${P(AX + 292, AY + 182)}H${AX + 330}` + arrowHead(AX + 330, AY + 182, 0, 10)),
      rect(AX + 340, AY + 112, 268, 140, 10),
      hatch(AX + 340, AY + 112, 268, 24, 7, -45),
      line(AX + 340, AY + 136, AX + 608, AY + 136),
      mono(AX + 32, AY + 50, "AGENTS HUB", { size: 28, ls: 6, weight: 600 }),
      note(AX + 32, AY + 88, "your own", { size: 26 }),
      mono(AX + 52, AY + 138, "TASK · a chat", { size: 17, ls: 2, weight: 600 }),
      mono(AX + 358, AY + 168, "ITS OWN", { size: 17, ls: 2, weight: 600 }),
      mono(AX + 358, AY + 192, "SANDBOX", { size: 17, ls: 2, weight: 600 }),
      note(AX + 358, AY + 232, "works on GitHub as you", { size: 21 }),
    ],
  },
  // check back later (the accent)
  5: {
    w: 3.0,
    items: [
      ...[0, 1, 2, 3, 4, 5, 6].map((i) => {
        // a dashed return from the hub to Claude Code, along a quadratic curve
        const q = (t) => {
          const x0 = AX - 6, y0 = AY + AH - 40, cx = 650, cy = 940, x1 = TX + TW - 30, y1 = TY + TH + 8;
          return [(1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1];
        };
        const t0 = i / 7, t1 = t0 + 0.09;
        const [a, b] = q(t0), [c, d] = q(t1);
        const head = i === 6 ? arrowHead(c, d, Math.atan2(d - b, c - a), 12) : "";
        return path_(`M${P(a, b)}L${P(c, d)}` + head);
      }),
      note(JX + 40, 790, "check back later", { anchor: "middle", size: 30 }),
    ],
  },
};
appendKeyed("reach", groups);
