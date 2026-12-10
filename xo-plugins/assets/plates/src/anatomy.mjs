// anatomy: inside a plugin (FACTS.md "F05"). The folder plugins/xo/ as the repo holds it: the
// manifest .claude-plugin/plugin.json (name xo, version 0.1.0), .mcp.json (one server, xo, type
// http, https://app.xo.builders/mcp), skills/launchpad/SKILL.md and skills/agents-hub/ (SKILL.md
// and connect-hub.mjs). Each part, and what Claude Code makes of it (public docs, FACTS.md "What a
// Claude Code marketplace is"): the server's tools (the repo names one, list_apps, AH:18-19), and
// a skill per folder, /xo:launchpad and /xo:agents-hub. What each is for is the README's own
// (README.md:37-43). xo-dev holds the same three parts, its server at dev.xo.builders/mcp.
// The tree is the base layers; keyed: K-0 the three parts (accent), K-1 the MCP server, K-2 its
// tools (accent), K-3 the launchpad skill, K-4 the agents-hub skill.
//
//   node assets/plates/src/anatomy.mjs

import { line, circle, rect, path_, centreLine, register, mono, note, writePlate, P, arrowHead, ticks, hatch, writing, folder, file } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const TRX = 116; // the tree's trunk
const ROW = { man: 262, mcp: 410, lp: 560, ah: 712 }; // the rows' centre lines
const CX = 700, CW = 820; // the part cards

// ---------------------------------------------------------------- construction
for (const y of [ROW.mcp, ROW.lp, ROW.ah]) con.push(centreLine(560, y, CX - 60, y, [10, 8]));
con.push(ticks(60, 150, 60, 800, 65, 7, 5, -1));
con.push(line(CX, 300, CX + CW, 300));
for (const [x, y] of [[40, 40], [1560, 40], [40, 960], [1560, 960]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the tree (base layers)
main.push(folder(84, 150, 72, 54));
main.push(path_(`M${P(TRX, 208)}V${ROW.ah}`));
for (const y of Object.values(ROW)) main.push(path_(`M${P(TRX, y)}H${TRX + 40}`));
main.push(file(166, ROW.man - 26, 38, 50));
main.push(file(166, ROW.mcp - 26, 38, 50));
main.push(file(166, ROW.lp - 26, 38, 50));
main.push(file(166, ROW.ah - 26, 38, 50));
main.push(file(182, ROW.ah - 16, 38, 50));
det.push(writing(174, ROW.man - 4, 20, 3, 8, 2));
det.push(writing(174, ROW.mcp - 4, 20, 3, 8, 4));
det.push(writing(174, ROW.lp - 4, 20, 3, 8, 6));
det.push(hatch(84, 194, 72, 10, 5, -45));
lbl.push(mono(172, 190, "plugins/xo/", { size: 30, ls: 0.5, weight: 600 }));
lbl.push(mono(230, ROW.man - 6, ".claude-plugin/", { size: 20, ls: 0.2 }));
lbl.push(mono(230, ROW.man + 22, "plugin.json", { size: 23, ls: 0.2, weight: 600 }));
lbl.push(note(230, ROW.man + 56, "the manifest: name xo, version 0.1.0", { size: 22 }));
lbl.push(mono(230, ROW.mcp + 8, ".mcp.json", { size: 23, ls: 0.2, weight: 600 }));
lbl.push(mono(230, ROW.lp - 6, "skills/launchpad/", { size: 20, ls: 0.2 }));
lbl.push(mono(230, ROW.lp + 22, "SKILL.md", { size: 23, ls: 0.2, weight: 600 }));
lbl.push(mono(246, ROW.ah - 6, "skills/agents-hub/", { size: 20, ls: 0.2 }));
lbl.push(mono(246, ROW.ah + 22, "SKILL.md", { size: 23, ls: 0.2, weight: 600 }));
lbl.push(mono(246, ROW.ah + 50, "connect-hub.mjs", { size: 20, ls: 0.2 }));
lbl.push(mono(CX, 282, "WHAT CLAUDE CODE GETS", { size: 18, ls: 4 }));
lbl.push(note(84, 840, "xo-dev holds the same three parts; its server is at dev.xo.builders/mcp", { size: 24 }));

writePlate("anatomy", "Inside a plugin: plugins/xo/ and its three parts", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed
const card = (y, h) => [rect(CX, y, CW, h, 12), path_(`M${P(CX + CW, y + 12)}V${y + h}`), hatch(CX + CW + 2, y + 12, 10, h - 6, 5, -45)];
const pointer = (y) => path_(`M${P(CX - 56, y)}H${CX - 8}` + arrowHead(CX - 8, y, 0, 11));

const groups = {
  // the three parts (the accent): a brace along the three rows
  0: {
    w: 3.0,
    items: [
      path_(`M${P(470, ROW.mcp - 34)}Q${P(500, ROW.mcp - 34)} ${P(500, ROW.mcp)}V${ROW.lp - 14}Q${P(500, ROW.lp + 6)} ${P(524, ROW.lp + 6)}Q${P(500, ROW.lp + 6)} ${P(500, ROW.lp + 26)}V${ROW.ah + 30}Q${P(500, ROW.ah + 62)} ${P(470, ROW.ah + 62)}`),
      mono(534, ROW.lp + 52, "3 PARTS", { size: 22, ls: 4, weight: 600 }),
    ],
  },
  // the XO MCP server
  1: {
    items: [
      pointer(ROW.mcp),
      ...card(ROW.mcp - 74, 148),
      ...[0, 1, 2].flatMap((i) => [rect(CX + 26, ROW.mcp - 54 + i * 38, 70, 30, 5), circle(CX + 42, ROW.mcp - 39 + i * 38, 4)]),
      mono(CX + 124, ROW.mcp - 30, "XO MCP SERVER", { size: 26, ls: 5, weight: 600 }),
      mono(CX + 124, ROW.mcp + 10, '"type": "http"', { size: 20, ls: 0 }),
      mono(CX + 124, ROW.mcp + 42, '"url": "https://app.xo.builders/mcp"', { size: 20, ls: 0 }),
    ],
  },
  // its tools, for your apps (the accent)
  2: {
    w: 2.8,
    items: [
      path_(`M${P(CX + CW - 214, ROW.mcp - 50)}H${CX + CW - 26}V${ROW.mcp + 58}H${CX + CW - 214}Z`),
      mono(CX + CW - 120, ROW.mcp - 18, "TOOLS", { anchor: "middle", size: 20, ls: 4, weight: 600 }),
      note(CX + CW - 120, ROW.mcp + 14, "for your apps", { anchor: "middle", size: 22 }),
      mono(CX + CW - 120, ROW.mcp + 42, "list_apps, …", { anchor: "middle", size: 17, ls: 0 }),
    ],
  },
  // the launchpad skill
  3: {
    items: [
      pointer(ROW.lp),
      ...card(ROW.lp - 58, 116),
      file(CX + 28, ROW.lp - 38, 52, 72),
      writing(CX + 38, ROW.lp - 8, 30, 4, 10, 9),
      mono(CX + 112, ROW.lp - 12, "SKILL", { size: 20, ls: 4, weight: 600 }),
      mono(CX + 200, ROW.lp - 12, "/xo:launchpad", { size: 24, ls: 0.2, weight: 600 }),
      note(CX + 112, ROW.lp + 30, "rules for changing apps: look up, ask, confirm, check", { size: 23 }),
    ],
  },
  // the agents-hub skill
  4: {
    items: [
      pointer(ROW.ah),
      ...card(ROW.ah - 58, 116),
      file(CX + 28, ROW.ah - 38, 52, 72),
      writing(CX + 38, ROW.ah - 8, 30, 4, 10, 12),
      mono(CX + 112, ROW.ah - 12, "SKILL", { size: 20, ls: 4, weight: 600 }),
      mono(CX + 200, ROW.ah - 12, "/xo:agents-hub", { size: 24, ls: 0.2, weight: 600 }),
      note(CX + 112, ROW.ah + 30, "hand coding tasks to your own Agents Hub", { size: 23 }),
    ],
  },
};
appendKeyed("anatomy", groups);
