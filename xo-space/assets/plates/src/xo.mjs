// The six engraved plates of the XO Space film, every label from FACTS.md.
//
//   node assets/plates/src/xo.mjs
//
// Each plate is 1700x680, so it sits at 1:1 in the frame's safe area (x 110 to 1810) and
// its 18 px labels read at 18 px. Besides the five standard layers (drawn by k.drawPlate),
// a plate carries keyed groups the scene draws on the narration's words:
//   X-ink (2.6) X-ink2 (1.3) X-acc (3.4) strokes, X-lbl / X-lbl-ink / X-lbl-acc text,
// each <g data-key="..."> so a scene can find the parts of one idea.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { line, circle, ellipse, rect, path_, polyline, mono, note, display, centreLine, arrowHead, arrow, curveArrow, hatch, ticks, folder, file, writing, P } from "./lib.mjs";

const W = 1700, H = 680;
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Write a plate: L = the standard layers, X = keyed groups [{ cls, key, items, w }]. */
function plate(id, title, L, X = []) {
  const g = (cls, w, items, extra = "") => `<g class="${cls}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}>\n${items.join("\n")}\n</g>`;
  const xs = X.map(({ cls, key, items, w }) =>
    cls.startsWith("X-lbl")
      ? `<g class="${cls}" stroke="none" data-key="${key}">\n${items.join("\n")}\n</g>`
      : g(cls, w ?? (cls === "X-ink2" ? 1.3 : cls === "X-acc" ? 3.4 : 2.6), items, ` data-key="${key}"`),
  );
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" fill="none" stroke="currentColor" data-plate="${id}" aria-label="${esc(title)}">
${g("L-con", 1.2, L.con || [])}
${g("L-main", 2.6, L.main || [])}
${g("L-det", 1.3, L.det || [])}
${g("L-acc", 3.4, L.acc || [])}
<g class="L-lbl" stroke="none">
${(L.lbl || []).join("\n")}
</g>
${xs.join("\n")}
</svg>
`;
  fs.writeFileSync(path.join(OUT, `${id}.svg`), svg);
  console.log(`${id}.svg  ${(svg.length / 1024).toFixed(1)} KB`);
}

const AGENTS = [
  { name: "CLAUDE CODE", home: "~/.claude", kind: "JSONL" },
  { name: "CODEX", home: "~/.codex", kind: "JSONL" },
  { name: "OPENCLAW", home: "~/.openclaw", kind: "JSONL" },
  { name: "HERMES", home: "~/.hermes", kind: "SQLITE" },
  { name: "ANTIGRAVITY", home: "~/.gemini/antigravity-cli", kind: "JSONL" },
];

// ================================================================== stores (frame 01)
// Five agents, five cabinets, each walled off on its own: sessions, todos, its own bill.
{
  const con = [], X = [];
  con.push(centreLine(30, 556, W - 30, 556));
  con.push(ticks(40, 640, W - 40, 640, 81, 6, 5));
  const DR = ["SESSIONS", "TODOS", "BILL"];
  const drawerLbl = [[], [], []];
  AGENTS.forEach((a, i) => {
    const cx = 170 + i * 340, x0 = cx - 115;
    X.push({ cls: "X-ink", key: `cab${i}`, items: [rect(x0, 140, 230, 380, 6), rect(x0 - 8, 124, 246, 16, 4), line(x0 + 18, 520, x0 + 18, 538), line(x0 + 212, 520, x0 + 212, 538)] });
    X.push({ cls: "X-ink", key: `dr${i}`, items: [0, 1, 2].map((j) => rect(x0 + 15, 156 + j * 120, 200, 104, 5)) });
    X.push({ cls: "X-ink2", key: `det${i}`, items: [hatch(x0 + 234, 146, 16, 372, 7, -50), ...[0, 1, 2].map((j) => path_(`M${P(cx - 26, 156 + j * 120 + 30)}L${P(cx + 26, 156 + j * 120 + 30)}`))] });
    X.push({ cls: "X-lbl-ink", key: `nm${i}`, items: [mono(cx, 98, a.name, { anchor: "middle", size: 20, ls: 4 })] });
    X.push({ cls: "X-lbl", key: `pt${i}`, items: [note(cx, 590, a.home, { anchor: "middle", size: i === 4 ? 21 : 24 })] });
    X.push({ cls: "X-acc", key: `wall${i}`, w: 2.4, items: [rect(x0 - 32, 60, 294, 556, 18)] });
    [0, 1, 2].forEach((j) => drawerLbl[j].push(mono(cx, 156 + j * 120 + 74, DR[j], { anchor: "middle", size: 17, ls: 4 })));
  });
  drawerLbl.forEach((items, j) => X.push({ cls: "X-lbl-ink", key: `dl${j}`, items }));
  plate("stores", "Five coding agents, each with its own sessions, todos and bill", { con }, X);
}

// ================================================================== broker (frame 04)
// Clients, one local server, an adapter per agent, the agents you already have.
{
  const con = [], main = [], det = [], lbl = [], X = [];
  con.push(centreLine(30, 608, W - 30, 608));
  con.push(ticks(40, 650, W - 40, 650, 81, 6, 5));
  // clients
  const CL = ["SPACE UI · /space/", "XO DESKTOP APP", "ANY HTTP CLIENT"];
  CL.forEach((c, i) => {
    main.push(rect(40, 170 + i * 104, 270, 64, 8));
    lbl.push(mono(175, 170 + i * 104 + 39, c, { anchor: "middle", size: 15, ls: 2 }));
  });
  lbl.push(note(175, 140, "clients", { anchor: "middle", size: 24 }));
  det.push(path_(`M${P(312, 202)}L${P(340, 202)}L${P(340, 410)}L${P(312, 410)}M${P(312, 306)}L${P(340, 306)}`));
  // the server
  X.push({ cls: "X-ink", key: "server", items: [rect(560, 100, 420, 470, 10), line(580, 238, 960, 238)] });
  X.push({ cls: "X-ink2", key: "server-det", items: [hatch(982, 112, 14, 460, 7, -50), ...[0, 1, 2, 3].map((k) => circle(604, 291 + k * 56, 4))] });
  X.push({ cls: "X-lbl-ink", key: "server-lbl", items: [display(770, 172, "xo-space", { anchor: "middle", size: 46 }), mono(770, 212, "127.0.0.1:5002", { anchor: "middle", size: 19, ls: 2 })] });
  X.push({ cls: "X-lbl", key: "routes", items: ["/api/chat", "/api/sessions", "/api/files", "/api/usage"].map((r, k) => mono(622, 298 + k * 56, r, { size: 20, ls: 1 })) });
  X.push({ cls: "X-lbl", key: "server-note", items: [note(770, 540, "runs no model of its own", { anchor: "middle", size: 22 })] });
  // the call and its stream
  X.push({ cls: "X-acc", key: "call", items: [arrow(352, 278, 552, 278, 13)] });
  X.push({ cls: "X-acc", key: "stream", w: 2.4, items: [arrow(552, 334, 352, 334, 12)] });
  X.push({ cls: "X-lbl-acc", key: "call-lbl", items: [mono(452, 262, "POST /api/chat/prompt", { anchor: "middle", size: 14, ls: 1 })] });
  X.push({ cls: "X-lbl-acc", key: "stream-lbl", items: [mono(452, 362, "SSE STREAM", { anchor: "middle", size: 14, ls: 3 })] });
  // bus, adapters, agents
  const ys = [0, 1, 2, 3, 4].map((k) => 112 + k * 96);
  X.push({ cls: "X-ink", key: "bus", items: [line(982, 300, 1020, 300), line(1020, ys[0] + 28, 1020, ys[4] + 28), ...ys.map((y) => line(1020, y + 28, 1046, y + 28))] });
  X.push({ cls: "X-acc", key: "adapters", items: ys.map((y) => path_(`M${P(1066, y)}L${P(1196, y)}Q${P(1206, y)} ${P(1206, y + 10)}L${P(1206, y + 46)}Q${P(1206, y + 56)} ${P(1196, y + 56)}L${P(1066, y + 56)}Q${P(1056, y + 56)} ${P(1056, y + 46)}L${P(1056, y + 10)}Q${P(1056, y)} ${P(1066, y)}Z`)) });
  X.push({ cls: "X-ink2", key: "prongs", items: ys.map((y) => path_(`M${P(1056, y + 19)}L${P(1046, y + 19)}M${P(1056, y + 37)}L${P(1046, y + 37)}`)) });
  X.push({ cls: "X-lbl-acc", key: "adapter-lbl", items: ys.map((y) => mono(1131, y + 34, "ADAPTER", { anchor: "middle", size: 14, ls: 3 })) });
  X.push({ cls: "X-acc", key: "fan", w: 2.4, items: ys.map((y) => path_(`M${P(990, 300)}L${P(1020, 300)}L${P(1020, y + 28)}L${P(1046, y + 28)}`)) });
  X.push({ cls: "X-ink2", key: "links", items: ys.map((y) => line(1208, y + 28, 1250, y + 28)) });
  X.push({ cls: "X-lbl-ink", key: "agents", items: ys.map((y, k) => mono(1262, y + 22, AGENTS[k].name, { size: 18, ls: 3 })) });
  X.push({ cls: "X-lbl", key: "homes", items: ys.map((y, k) => note(1262, y + 48, AGENTS[k].home, { size: 20 })) });
  X.push({ cls: "X-lbl", key: "heads", items: [note(1131, 86, "one adapter each", { anchor: "middle", size: 22 }), note(1262, 86, "the agents you already have", { size: 22 })] });
  plate("broker", "One local server in front of five agents, one adapter each", { con, main, det, lbl }, X);
}

// ================================================================== watcher (frame 05)
// Session files in, one tick a second, the redactor; tokens, tool names, touched files out.
{
  const con = [], X = [];
  con.push(ticks(40, 650, W - 40, 650, 81, 6, 5));
  const ys = [0, 1, 2, 3, 4].map((k) => 96 + k * 104);
  X.push({ cls: "X-ink", key: "files", items: ys.map((y) => file(52, y, 42, 54)) });
  X.push({ cls: "X-ink2", key: "files-det", items: ys.map((y, k) => writing(60, y + 22, 22, 3, 9, k + 2)) });
  X.push({ cls: "X-lbl-ink", key: "names", items: ys.map((y, k) => mono(112, y + 20, AGENTS[k].name, { size: 16, ls: 3 })) });
  X.push({ cls: "X-lbl", key: "homes", items: ys.map((y, k) => note(112, y + 46, `${AGENTS[k].home}`, { size: 19 })) });
  // the reads: five curves converging on the dial
  X.push({ cls: "X-ink2", key: "reads", items: ys.map((y) => path_(`M${P(392, y + 27)}Q${P(500, y + 27)} ${P(590, 330)}`)) });
  X.push({ cls: "X-ink", key: "reads-head", items: [path_(`M${P(568, 330)}L${P(594, 330)}` + arrowHead(594, 330, 0, 12))] });
  // the watcher's dial
  const DX = 700, DY = 330;
  X.push({ cls: "X-ink", key: "dial", items: [circle(DX, DY, 96)] });
  let tk = "";
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, r0 = i % 5 === 0 ? 74 : 80;
    tk += `M${P(DX + Math.cos(a) * r0, DY + Math.sin(a) * r0)}L${P(DX + Math.cos(a) * 87, DY + Math.sin(a) * 87)}`;
  }
  X.push({ cls: "X-ink2", key: "dial-det", items: [circle(DX, DY, 87), path_(tk), circle(DX, DY, 5)] });
  X.push({ cls: "X-acc", key: "hand", items: [path_(`M${P(DX, DY)}L${P(DX, DY - 64)}`)] });
  X.push({ cls: "X-lbl-ink", key: "dial-lbl", items: [mono(DX, 208, "WATCHER", { anchor: "middle", size: 19, ls: 5 })] });
  X.push({ cls: "X-lbl", key: "tick-lbl", items: [mono(DX, 384, "1 S", { anchor: "middle", size: 18, ls: 3 }), note(DX, 466, "one tick a second", { anchor: "middle", size: 22 })] });
  // the redactor
  X.push({ cls: "X-ink", key: "grate", items: [path_(`M${P(796, DY)}L${P(866, DY)}` + arrowHead(866, DY, 0, 12)), rect(872, 236, 72, 188, 8)] });
  X.push({ cls: "X-ink2", key: "grate-det", items: [path_([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((b) => `M${P(882, 252 + b * 15.5)}L${P(934, 252 + b * 15.5)}`).join(""))] });
  X.push({ cls: "X-lbl", key: "grate-lbl", items: [mono(908, 456, "REDACTOR", { anchor: "middle", size: 15, ls: 3 })] });
  // kept
  const KX = 1110, KY = [244, 320, 396];
  X.push({ cls: "X-ink", key: "kept-arrows", items: KY.map((y) => path_(`M${P(948, DY)}Q${P(1010, DY)} ${P(1040, y - 10)}L${P(1070, y - 10)}` + arrowHead(1070, y - 10, 0, 11))) });
  X.push({ cls: "X-lbl-ink", key: "kept-head", items: [mono(KX, 168, "KEPT", { size: 18, ls: 6 })] });
  X.push({ cls: "X-ink2", key: "kept-rule", items: [line(KX, 184, 1640, 184)] });
  const KEPT = [["tokens", "PER TURN, PER MODEL"], ["tool names", "THE NAME ONLY, NEVER ITS INPUTS"], ["touched files", "PATHS INSIDE THE PROJECT"]];
  KEPT.forEach(([w, sub], k) => {
    X.push({ cls: "X-acc", key: `check${k}`, items: [path_(`M${P(KX + 2, KY[k] - 16)}L${P(KX + 12, KY[k] - 6)}L${P(KX + 30, KY[k] - 28)}`)] });
    X.push({ cls: "X-lbl-ink", key: `kept${k}`, items: [note(KX + 50, KY[k] - 4, w, { size: 34 }), mono(KX + 52, KY[k] + 22, sub, { size: 13, ls: 2 })] });
  });
  // never kept
  X.push({ cls: "X-lbl-ink", key: "never-head", items: [mono(KX, 478, "NEVER KEPT", { size: 18, ls: 6 })] });
  X.push({ cls: "X-ink2", key: "never-rule", items: [line(KX, 494, 1640, 494)] });
  X.push({ cls: "X-lbl-ink", key: "never", items: [note(KX + 50, 556, "the conversation", { size: 34 }), mono(KX + 52, 582, "PROMPTS, REPLIES, TOOL INPUTS", { size: 13, ls: 2 })] });
  X.push({ cls: "X-acc", key: "strike", items: [line(KX + 40, 546, KX + 316, 546)] });
  X.push({ cls: "X-ink2", key: "never-path", items: [path_(`M${P(946, 410)}Q${P(990, 546)} ${P(1080, 546)}`)] });
  X.push({ cls: "X-acc", key: "never-x", w: 2.6, items: [path_(`M${P(990, 501)}L${P(1012, 523)}M${P(1012, 501)}L${P(990, 523)}`)] });
  plate("watcher", "The watcher reads each agent's session files once a second and keeps no conversation", { con }, X);
}

// ================================================================== local (frame 06)
// This machine, walled; a loopback server; an optional account outside a closed gate.
{
  const con = [], main = [], det = [], lbl = [], X = [];
  con.push(ticks(40, 656, W - 40, 656, 81, 6, 5));
  con.push(centreLine(1090, 610, W - 30, 610));
  // inside: browser, server, the loop between them, the agents' stores
  main.push(rect(110, 170, 330, 220, 10));
  det.push(line(110, 208, 440, 208));
  lbl.push(note(275, 197, "your browser", { anchor: "middle", size: 20 }));
  lbl.push(mono(275, 296, "localhost:5002/space/", { anchor: "middle", size: 18, ls: 1 }));
  main.push(rect(600, 150, 360, 260, 10));
  det.push(hatch(962, 162, 14, 250, 7, -50));
  lbl.push(display(780, 218, "xo-space", { anchor: "middle", size: 42 }));
  lbl.push(mono(780, 256, "127.0.0.1:5002", { anchor: "middle", size: 19, ls: 2 }));
  lbl.push(note(780, 372, "loopback only", { anchor: "middle", size: 22 }));
  main.push(curveArrow(444, 254, 522, 214, 596, 254, 12));
  main.push(curveArrow(596, 330, 522, 370, 444, 330, 12));
  [0, 1, 2, 3, 4].forEach((k) => {
    const x = 130 + k * 178;
    main.push(rect(x, 470, 74, 92, 5));
    det.push(path_(`M${P(x + 10, 500)}L${P(x + 64, 500)}M${P(x + 10, 530)}L${P(x + 64, 530)}`));
    lbl.push(mono(x + 37, 590, AGENTS[k].home.replace("~/.gemini/antigravity-cli", "~/.gemini/…"), { anchor: "middle", size: 13, ls: 1 }));
  });
  det.push(path_(`M${P(780, 412)}L${P(780, 440)}M${P(167, 440)}L${P(879, 440)}` + [0, 1, 2, 3, 4].map((k) => `M${P(167 + k * 178, 440)}L${P(167 + k * 178, 468)}`).join("")));
  // the wall around this machine, with its gate at y 272 to 336
  X.push({ cls: "X-acc", key: "wall", items: [path_(`M${P(1050, 272)}L${P(1050, 60)}Q${P(1050, 44)} ${P(1034, 44)}L${P(76, 44)}Q${P(60, 44)} ${P(60, 60)}L${P(60, 600)}Q${P(60, 616)} ${P(76, 616)}L${P(1034, 616)}Q${P(1050, 616)} ${P(1050, 600)}L${P(1050, 336)}`)] });
  X.push({ cls: "X-lbl-ink", key: "here", items: [mono(92, 92, "THIS MACHINE", { size: 18, ls: 5 })] });
  // outside: an account that is not required
  X.push({ cls: "X-ink2", key: "acct", w: 1.8, items: [rect(1300, 220, 330, 132, 12)] });
  X.push({ cls: "X-lbl", key: "acct-lbl", items: [note(1465, 276, "an XO account", { anchor: "middle", size: 28 }), mono(1465, 316, "NOT REQUIRED", { anchor: "middle", size: 15, ls: 4 })] });
  // the outward call, stopped at the gate
  X.push({ cls: "X-ink", key: "out", items: [path_(`M${P(962, 304)}L${P(1036, 304)}`)] });
  X.push({ cls: "X-ink2", key: "out-beyond", w: 1.6, items: [path_(`M${P(1064, 304)}L${P(1290, 304)}` + arrowHead(1290, 304, 0, 11))] });
  X.push({ cls: "X-lbl", key: "until", items: [note(1225, 410, "until you sign in", { anchor: "middle", size: 26 }), mono(1225, 446, "THEN A DAILY USAGE SUMMARY", { anchor: "middle", size: 13, ls: 2 }), mono(1225, 468, "NO PROMPTS, NO FILES", { anchor: "middle", size: 13, ls: 2 })] });
  plate("local", "XO Space listens only on this machine, needs no account, and sends nothing until you sign in", { con, main, det, lbl }, X);
}

// ================================================================== graph (frame 08)
// The workspace root, every folder a project, its folders and files, ties between files.
{
  const con = [], X = [];
  con.push(ticks(40, 656, W - 40, 656, 81, 6, 5));
  const CX = [215, 640, 1060, 1485];
  con.push(centreLine(30, 346, W - 30, 346));
  // root
  X.push({ cls: "X-ink", key: "root", items: [folder(800, 30, 100, 70)] });
  X.push({ cls: "X-lbl-ink", key: "root-lbl", items: [mono(918, 62, "YOUR WORKSPACE", { size: 18, ls: 4 })] });
  X.push({ cls: "X-lbl", key: "root-note", items: [note(918, 92, "the xo-projects root", { size: 21 })] });
  // projects
  X.push({ cls: "X-ink2", key: "branches", items: CX.map((cx) => path_(`M${P(850, 102)}L${P(850, 140)}L${P(cx, 140)}L${P(cx, 176)}`)) });
  X.push({ cls: "X-ink", key: "projects", items: CX.map((cx) => folder(cx - 56, 178, 112, 80)) });
  X.push({ cls: "X-lbl-ink", key: "proj-lbl", items: CX.map((cx) => mono(cx, 292, "PROJECT", { anchor: "middle", size: 17, ls: 4 })) });
  X.push({ cls: "X-lbl", key: "proj-note", items: CX.map((cx) => note(cx, 318, "with its .xo/", { anchor: "middle", size: 19 })) });
  // folders and files beneath
  const FX = (cx) => [cx - 76, cx - 17, cx + 42];
  X.push({ cls: "X-ink2", key: "stems", items: CX.map((cx) => path_(`M${P(cx, 326)}L${P(cx, 364)}` + `M${P(cx, 412)}L${P(cx, 432)}M${P(cx - 59, 432)}L${P(cx + 59, 432)}` + FX(cx).map((fx) => `M${P(fx + 17, 432)}L${P(fx + 17, 452)}`).join(""))) });
  X.push({ cls: "X-ink", key: "folders", items: CX.map((cx) => folder(cx - 30, 366, 60, 44)) });
  X.push({ cls: "X-ink", key: "files", items: CX.flatMap((cx) => FX(cx).map((fx) => file(fx, 454, 34, 44))) });
  X.push({ cls: "X-lbl", key: "files-lbl", items: [mono(CX[0] - 120, 392, "FOLDER", { anchor: "end", size: 14, ls: 3 }), mono(CX[0] - 120, 482, "FILES", { anchor: "end", size: 14, ls: 3 })] });
  // ties, within a project, beneath its files
  const tie = (x1, x2, depth) => path_(`M${P(x1, 502)}C${P(x1, 502 + depth)} ${P(x2, 502 + depth)} ${P(x2, 502)}`);
  X.push({ cls: "X-acc", key: "tie0", w: 2.8, items: [tie(FX(CX[0])[0] + 17, FX(CX[0])[2] + 17, 74), circle(FX(CX[0])[0] + 17, 502, 4), circle(FX(CX[0])[2] + 17, 502, 4)] });
  X.push({ cls: "X-acc", key: "tie1", w: 2.8, items: [tie(FX(CX[2])[0] + 17, FX(CX[2])[1] + 17, 56), circle(FX(CX[2])[0] + 17, 502, 4), circle(FX(CX[2])[1] + 17, 502, 4)] });
  X.push({ cls: "X-acc", key: "tie2", w: 2.8, items: [tie(FX(CX[3])[1] + 17, FX(CX[3])[2] + 17, 56), circle(FX(CX[3])[1] + 17, 502, 4), circle(FX(CX[3])[2] + 17, 502, 4)] });
  X.push({ cls: "X-lbl-acc", key: "tie-lbl", items: [note(CX[0], 612, "changed together ×3", { anchor: "middle", size: 23 }), note(CX[2] - 30, 600, "references", { anchor: "middle", size: 23 }), note(CX[3] + 29, 600, "tests", { anchor: "middle", size: 23 })] });
  plate("graph", "The workspace map: every folder a project, its files beneath it, ties between files", { con }, X);
}

// ================================================================== ledger (frame 13)
// Five agents' usage, one service, one ledger: tokens and cost, per model and per tool.
{
  const con = [], X = [];
  con.push(ticks(40, 656, W - 40, 656, 81, 6, 5));
  const ys = [0, 1, 2, 3, 4].map((k) => 150 + k * 90);
  X.push({ cls: "X-lbl-ink", key: "names", items: ys.map((y, k) => mono(50, y + 6, AGENTS[k].name, { size: 17, ls: 3 })) });
  X.push({ cls: "X-ink2", key: "flows", items: ys.map((y) => path_(`M${P(290, y)}Q${P(420, y)} ${P(512, 330)}`)) });
  X.push({ cls: "X-ink", key: "flows-head", items: [path_(`M${P(488, 330)}L${P(514, 330)}` + arrowHead(514, 330, 0, 12))] });
  X.push({ cls: "X-ink", key: "service", items: [rect(520, 210, 300, 240, 10)] });
  X.push({ cls: "X-ink2", key: "db", items: [ellipse(670, 324, 66, 15), path_(`M${P(604, 324)}L${P(604, 386)}A66 15 0 0 0 ${P(736, 386)}L${P(736, 324)}`), path_(`M${P(604, 355)}A66 15 0 0 0 ${P(736, 355)}`), hatch(822, 222, 14, 240, 7, -50)] });
  X.push({ cls: "X-lbl-ink", key: "service-lbl", items: [display(670, 268, "usage service", { anchor: "middle", size: 34 }), mono(670, 432, "TELEMETRY.DB", { anchor: "middle", size: 15, ls: 3 })] });
  X.push({ cls: "X-ink", key: "to-ledger", items: [path_(`M${P(822, 330)}L${P(892, 330)}` + arrowHead(892, 330, 0, 12))] });
  // the ledger page
  const LX = 900, LY = 110, LW = 740, LH = 470;
  const COLS = [{ x: LX + 30, h: "MODEL" }, { x: LX + 220, h: "TOOL" }, { x: LX + 410, h: "TOKENS" }, { x: LX + 590, h: "COST" }];
  X.push({ cls: "X-ink", key: "page", items: [rect(LX, LY, LW, LH, 8), line(LX + 16, LY + 76, LX + LW - 16, LY + 76)] });
  X.push({ cls: "X-ink2", key: "cols", items: [LX + 200, LX + 390, LX + 570].map((x) => line(x, LY + 24, x, LY + LH - 24)) });
  X.push({ cls: "X-lbl-ink", key: "heads", items: COLS.map((c) => mono(c.x, LY + 52, c.h, { size: 19, ls: 4 })) });
  COLS.forEach((c, i) => {
    const w = i === 0 ? 150 : i === 1 ? 140 : i === 2 ? 120 : 110;
    X.push({ cls: "X-ink2", key: `rows${i}`, items: [writing(c.x, LY + 118, w, 6, 56, i * 3 + 1)] });
    X.push({ cls: "X-acc", key: `ul${i}`, items: [line(c.x - 4, LY + 64, c.x + c.h.length * 15.4, LY + 64)] });
  });
  X.push({ cls: "X-lbl", key: "cost-note", items: [note(LX + LW / 2, 626, "cost as each agent reports it, or estimated from a price list", { anchor: "middle", size: 21 })] });
  plate("ledger", "Every agent's usage in one ledger: tokens and cost, per model and per tool", { con }, X);
}
