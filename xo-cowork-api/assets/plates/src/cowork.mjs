// The four engraved plates of the XO Cowork API film, every label from FACTS.md.
//
//   node assets/plates/src/cowork.mjs
//
// Each plate is 1700x680, so it sits at 1:1 in the frame's safe area (x 110 to 1810) and its
// labels read at the size they are set. Besides the five standard layers (drawn by
// k.drawPlate), a plate carries keyed groups the scene draws on the narration's words:
//   X-ink (2.6) X-ink2 (1.3) X-acc (3.0) strokes, X-lbl / X-lbl-ink / X-lbl-acc text,
// each <g data-key="..."> so a scene can find the parts of one idea.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { line, rect, path_, mono, note, display, centreLine, arrow, arrowHead, curveArrow, hatch, ticks, folder, file, P } from "./lib.mjs";

const W = 1700, H = 680;
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Write a plate: L = the standard layers, X = keyed groups [{ cls, key, items, w }]. */
function plate(id, title, L, X = []) {
  const g = (cls, w, items, extra = "") => `<g class="${cls}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}>\n${items.join("\n")}\n</g>`;
  const xs = X.map(({ cls, key, items, w }) =>
    cls.startsWith("X-lbl")
      ? `<g class="${cls}" stroke="none" data-key="${key}">\n${items.join("\n")}\n</g>`
      : g(cls, w ?? (cls === "X-ink2" ? 1.3 : cls === "X-acc" ? 3.0 : 2.6), items, ` data-key="${key}"`),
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

/** A rounded pill outline as one closed path. */
const pill = (x, y, w, h) => {
  const r = h / 2;
  return path_(`M${P(x + r, y)}L${P(x + w - r, y)}A${r} ${r} 0 0 1 ${P(x + w - r, y + h)}L${P(x + r, y + h)}A${r} ${r} 0 0 1 ${P(x + r, y)}Z`);
};

// ================================================================== routers (frame 04)
// One process on port 5002 by default, and the routers it mounts, each with what it owns.
// routers/cowork_agent/__init__.py:50-75 (order), server.py:615-620 and 957-970.
{
  const con = [], lbl = [], X = [];
  con.push(ticks(40, 666, W - 40, 666, 81, 6, 5));
  // the server
  X.push({ cls: "X-ink", key: "server", items: [rect(40, 150, 380, 380, 10), line(60, 300, 400, 300)] });
  X.push({ cls: "X-ink2", key: "server-det", items: [hatch(422, 162, 14, 370, 7, -50)] });
  X.push({ cls: "X-lbl-ink", key: "server-lbl", items: [display(230, 236, "xo-cowork-api", { anchor: "middle", size: 46 }), mono(230, 274, "FASTAPI · VERSION 1.0.0", { anchor: "middle", size: 15, ls: 3 })] });
  X.push({ cls: "X-lbl-acc", key: "port", items: [display(230, 400, "5002", { anchor: "middle", size: 104 })] });
  X.push({ cls: "X-lbl", key: "port-lbl", items: [mono(230, 458, "PORT, BY DEFAULT", { anchor: "middle", size: 15, ls: 4 }), note(230, 504, "one process, 33 routers", { anchor: "middle", size: 22 })] });
  // the table of routers
  const ROWS = [
    ["sessions", "/api/sessions", "one index per project: .xo/sessions/sessionslist.json"],
    ["chat", "/api/chat", "an SSE stream, with a heartbeat after 20 s of quiet"],
    ["agents", "/api/agents", "the active backend's agents only; main is reserved"],
    ["files", "/api/files", "kept inside your home folder; uploads up to 100 MB"],
    ["memory", "/api/workspace-memory", "stubbed for now"],
    ["secrets", "/api/secrets", "the agent's .env file; /keys returns names only"],
    ["search", "/api/fts", "stubbed: always idle"],
    ["channels", "/api/channels", "bot tokens go into the agent's .env file"],
    ["auth", "/xo-auth", "browser sign-in; the token is held in memory"],
    ["+ agent", "/api/remote-control", "claude_code's own routes, mounted only while it is active"],
  ];
  const top = (i) => 58 + i * 60;
  lbl.push(mono(545, 38, "ROUTER", { size: 14, ls: 4 }), mono(715, 38, "PREFIX", { size: 14, ls: 4 }), mono(1015, 38, "WHAT IT OWNS", { size: 14, ls: 4 }));
  X.push({ cls: "X-ink", key: "bus", items: [line(422, 340, 470, 340), line(470, top(0) + 23, 470, top(9) + 23)] });
  ROWS.forEach(([name, prefix, own], i) => {
    const y = top(i), last = i === ROWS.length - 1;
    X.push({ cls: last ? "X-acc" : "X-ink", key: `row${i}`, w: last ? 2.2 : 2.0, items: [rect(520, y, 1160, 46, 8)] });
    X.push({ cls: "X-ink2", key: `pr${i}`, items: [line(470, y + 23, 520, y + 23)] });
    X.push({ cls: last ? "X-lbl-acc" : "X-lbl-ink", key: `rn${i}`, items: [mono(545, y + 30, name, { size: 19, ls: 1 })] });
    X.push({ cls: "X-lbl", key: `rp${i}`, items: [mono(715, y + 30, prefix, { size: 17, ls: 0 }), note(1015, y + 31, own, { size: 21 })] });
  });
  plate("routers", "One FastAPI process on port 5002 by default, and the routers it mounts", { con, lbl }, X);
}

// ================================================================== skills (frame 07)
// agent_type from the front end, spelled for each agent: /name for Claude Code (its manifest's
// skills map), $name for Codex. adapters/claude_code/adapter.py:239-244,
// adapters/codex/adapter.py:293-302, config/agents/claude_code/manifest.json:25-31.
{
  const con = [], lbl = [], X = [];
  con.push(ticks(40, 666, W - 40, 666, 81, 6, 5));
  // the request
  X.push({ cls: "X-ink", key: "req", items: [rect(40, 196, 450, 200, 10), line(40, 248, 490, 248)] });
  X.push({ cls: "X-lbl-ink", key: "req-lbl", items: [mono(62, 232, "POST /api/chat/prompt", { size: 18, ls: 1 }), mono(62, 300, "\"text\": \"fix the login bug\",", { size: 17, ls: 0 }), mono(62, 346, "\"agent_type\": \"Code_Writer\"", { size: 17, ls: 0 })] });
  X.push({ cls: "X-acc", key: "atype", w: 2.4, items: [line(62, 360, 330, 360)] });
  X.push({ cls: "X-lbl", key: "req-note", items: [note(265, 440, "from the front end", { anchor: "middle", size: 22 }), mono(265, 470, "SAMPLE TEXT, MADE UP", { anchor: "middle", size: 12, ls: 3 })] });
  // the rule
  X.push({ cls: "X-ink", key: "a1", items: [arrow(500, 296, 552, 296, 11)] });
  X.push({ cls: "X-ink", key: "rule", items: [rect(560, 214, 320, 164, 10)] });
  X.push({ cls: "X-ink2", key: "rule-det", items: [hatch(882, 226, 12, 154, 7, -50)] });
  X.push({ cls: "X-lbl", key: "rule-head", items: [mono(720, 250, "SPELL THE NAME", { anchor: "middle", size: 14, ls: 4 })] });
  X.push({ cls: "X-lbl-ink", key: "rule-lbl", items: [mono(720, 300, ".lower()", { anchor: "middle", size: 21, ls: 0 }), mono(720, 344, "\"_\" becomes \"-\"", { anchor: "middle", size: 19, ls: 0 })] });
  X.push({ cls: "X-ink", key: "a2", items: [arrow(892, 296, 924, 296, 10)] });
  X.push({ cls: "X-acc", key: "pill", w: 2.4, items: [pill(930, 268, 196, 56)] });
  X.push({ cls: "X-lbl-acc", key: "pill-lbl", items: [mono(1028, 304, "code-writer", { anchor: "middle", size: 21, ls: 0 })] });
  // the fork
  X.push({ cls: "X-ink", key: "fork", items: [curveArrow(1128, 284, 1150, 170, 1196, 168, 11), curveArrow(1128, 308, 1150, 476, 1196, 478, 11)] });
  // Claude Code
  X.push({ cls: "X-ink", key: "cc", items: [rect(1204, 62, 476, 226, 10)] });
  X.push({ cls: "X-lbl-ink", key: "cc-lbl", items: [mono(1228, 102, "CLAUDE CODE", { size: 18, ls: 4 })] });
  X.push({ cls: "X-lbl", key: "cc-how", items: [note(1228, 140, "looked up in its manifest's skills map", { size: 20 })] });
  X.push({ cls: "X-lbl-acc", key: "cc-acc", items: [mono(1228, 204, "/code-writer", { size: 38, ls: 0 })] });
  X.push({ cls: "X-ink2", key: "cc-dir", items: [folder(1228, 236, 34, 28)] });
  X.push({ cls: "X-lbl", key: "cc-dir-lbl", items: [mono(1276, 258, "in the repo: .claude/skills/code-writer/", { size: 16, ls: 0 })] });
  // Codex
  X.push({ cls: "X-ink", key: "cx", items: [rect(1204, 364, 476, 226, 10)] });
  X.push({ cls: "X-lbl-ink", key: "cx-lbl", items: [mono(1228, 404, "CODEX", { size: 18, ls: 4 })] });
  X.push({ cls: "X-lbl", key: "cx-how", items: [note(1228, 442, "a dollar sign, then the name", { size: 20 })] });
  X.push({ cls: "X-lbl-acc", key: "cx-acc", items: [mono(1228, 506, "$code-writer", { size: 38, ls: 0 })] });
  X.push({ cls: "X-ink2", key: "cx-dir", items: [folder(1228, 538, 34, 28)] });
  X.push({ cls: "X-lbl", key: "cx-dir-lbl", items: [mono(1276, 560, "in the repo: .agents/skills/code-writer/", { size: 16, ls: 0 })] });
  lbl.push(note(720, 430, "the same rule for both agents", { anchor: "middle", size: 21 }));
  plate("skills", "agent_type spelled as /code-writer for Claude Code and $code-writer for Codex", { con, lbl }, X);
}

// ================================================================== ids (frame 10)
// XO's own session ID (chat.py:262-273) and the agent's own (nativeSessionId), paired in
// sessionslist.json; the conversation itself stays in the agent's files.
// adapters/claude_code/adapter.py:109-139, adapters/codex/adapter.py:104-131.
{
  const con = [], lbl = [], X = [];
  con.push(ticks(40, 666, W - 40, 666, 81, 6, 5));
  // the front end
  X.push({ cls: "X-ink", key: "fe", items: [rect(40, 196, 410, 290, 10), line(40, 250, 450, 250)] });
  X.push({ cls: "X-lbl-ink", key: "fe-lbl", items: [mono(62, 232, "FRONT END", { size: 18, ls: 4 })] });
  X.push({ cls: "X-lbl", key: "fe-how", items: [note(62, 292, "POST /api/chat/prompt answers", { size: 20 }), mono(62, 340, "\"session_id\":", { size: 17, ls: 0 })] });
  X.push({ cls: "X-lbl-acc", key: "fe-id", items: [mono(62, 378, "\"bbefa2d7-7ab7-4b4b-...\"", { size: 17, ls: 0 })] });
  X.push({ cls: "X-lbl", key: "fe-note", items: [note(62, 440, "XO's own ID: a fresh uuid4", { size: 21 })] });
  // the index
  X.push({ cls: "X-ink", key: "idx", items: [file(560, 120, 580, 470, 0.07)] });
  X.push({ cls: "X-ink2", key: "idx-det", items: [line(584, 196, 1116, 196)] });
  X.push({ cls: "X-lbl-ink", key: "idx-lbl", items: [mono(584, 166, "sessionslist.json", { size: 21, ls: 0 })] });
  X.push({ cls: "X-lbl", key: "idx-path", items: [mono(584, 228, "~/xo-projects/main/.xo/sessions/", { size: 15, ls: 0 })] });
  X.push({ cls: "X-lbl-ink", key: "idx-key", items: [mono(584, 290, "\"claude:main:web:529ddf14\": {", { size: 18, ls: 0 })] });
  X.push({ cls: "X-lbl-acc", key: "row-xo", items: [mono(616, 350, "\"sessionId\": \"bbefa2d7-...\"", { size: 18, ls: 0 })] });
  X.push({ cls: "X-lbl-acc", key: "row-native", items: [mono(616, 410, "\"nativeSessionId\": \"10f943ad-...\"", { size: 18, ls: 0 })] });
  X.push({ cls: "X-lbl", key: "row-rest", items: [mono(616, 466, "\"backend\": \"claude_code\", ...", { size: 18, ls: 0 }), mono(584, 520, "}", { size: 18, ls: 0 })] });
  X.push({ cls: "X-lbl", key: "idx-note", items: [note(850, 630, "metadata only: no messages in this file", { anchor: "middle", size: 21 })] });
  // the agent's own store
  X.push({ cls: "X-ink", key: "ag", items: [rect(1250, 150, 430, 180, 10), rect(1250, 380, 430, 180, 10)] });
  X.push({ cls: "X-lbl-ink", key: "ag-lbl", items: [mono(1272, 188, "CLAUDE CODE", { size: 18, ls: 4 }), mono(1272, 418, "CODEX", { size: 18, ls: 4 })] });
  X.push({ cls: "X-lbl", key: "ag-where", items: [mono(1272, 236, "~/.claude/projects/", { size: 16, ls: 0 }), mono(1272, 270, "one .jsonl file per session", { size: 16, ls: 0 }), mono(1272, 466, "~/.codex/sessions/", { size: 16, ls: 0 }), mono(1272, 500, "its rollout files", { size: 16, ls: 0 })] });
  X.push({ cls: "X-lbl", key: "ag-note", items: [note(1465, 610, "the conversation itself", { anchor: "middle", size: 21 })] });
  // the pairing
  X.push({ cls: "X-acc", key: "link-l", w: 2.4, items: [path_(`M${P(340, 372)}L${P(500, 372)}L${P(500, 344)}L${P(604, 344)}`)] });
  X.push({ cls: "X-acc", key: "link-r", w: 2.4, items: [path_(`M${P(1000, 404)}L${P(1200, 404)}L${P(1200, 262)}L${P(1244, 262)}`) + "", path_(arrowHead(1244, 262, 0, 10))] });
  lbl.push(mono(245, 170, "XO'S SIDE", { anchor: "middle", size: 14, ls: 4 }), mono(1465, 122, "THE AGENT'S SIDE", { anchor: "middle", size: 14, ls: 4 }));
  plate("ids", "XO's own session ID and the agent's own, paired in sessionslist.json", { con, lbl }, X);
}

// ================================================================== signin (frame 12)
// The browser poll-token flow, routers/auth/auth.py:16-27 and 145-250: start, sign in, poll the
// status, consume; the access token lands in auth_state in memory and the reply carries none.
{
  const con = [], X = [];
  const FE = 190, API = 850, PF = 1490;
  con.push(ticks(40, 666, W - 40, 666, 81, 6, 5));
  for (const [x, y2] of [[FE, 644], [API, 534], [PF, 644]]) con.push(centreLine(x, 104, x, y2, [10, 8]));
  X.push({ cls: "X-ink", key: "heads", items: [rect(FE - 150, 36, 300, 60, 8), rect(API - 170, 36, 340, 60, 8), rect(PF - 170, 36, 340, 60, 8)] });
  X.push({ cls: "X-lbl-ink", key: "heads-lbl", items: [mono(FE, 73, "FRONT END", { anchor: "middle", size: 18, ls: 4 }), mono(API, 73, "XO COWORK API", { anchor: "middle", size: 18, ls: 4 }), mono(PF, 73, "XO PLATFORM", { anchor: "middle", size: 18, ls: 4 })] });
  X.push({ cls: "X-lbl", key: "heads-sub", items: [mono(PF, 122, "api-swarm-beta.xo.builders", { anchor: "middle", size: 14, ls: 0 })] });
  // 1 start, and what comes back
  X.push({ cls: "X-ink", key: "s1", items: [arrow(FE + 8, 166, API - 8, 166, 11), arrow(API + 8, 166, PF - 8, 166, 11)] });
  X.push({ cls: "X-lbl-ink", key: "s1-lbl", items: [mono(FE + 24, 154, "POST /xo-auth/start", { size: 18, ls: 0 }), mono(API + 24, 154, "/auth/browser/start", { size: 16, ls: 0 })] });
  X.push({ cls: "X-ink2", key: "s1r", items: [arrow(PF - 8, 206, API + 8, 206, 10), arrow(API - 8, 206, FE + 8, 206, 10)] });
  X.push({ cls: "X-lbl", key: "s1r-lbl", items: [mono(FE + 24, 232, "authorize_url, auth_session_id,", { size: 16, ls: 0 })] });
  X.push({ cls: "X-lbl-acc", key: "s1r-acc", items: [mono(FE + 24, 256, "poll_token", { size: 16, ls: 0 })] });
  // 2 sign in, in the browser
  X.push({ cls: "X-acc", key: "s2", w: 2.4, items: [curveArrow(FE + 10, 318, (FE + PF) / 2, 288, PF - 10, 318, 11)] });
  X.push({ cls: "X-lbl", key: "s2-lbl", items: [note((FE + PF) / 2, 334, "you sign in at authorize_url, in the browser", { anchor: "middle", size: 22 })] });
  // 3 poll the status
  X.push({ cls: "X-ink", key: "s3", items: [arrow(FE + 8, 396, API - 8, 396, 11), arrow(API + 8, 396, PF - 8, 396, 11)] });
  X.push({ cls: "X-ink2", key: "s3-loop", items: [path_(`M${P(FE - 12, 408)}C${P(FE - 70, 408)} ${P(FE - 70, 368)} ${P(FE - 22, 372)}` + arrowHead(FE - 22, 372, -0.2, 9))] });
  X.push({ cls: "X-lbl-ink", key: "s3-lbl", items: [mono(FE + 24, 384, "GET /xo-auth/status/{id}", { size: 18, ls: 0 }), mono(API + 24, 384, "/auth/browser/status/{id}", { size: 16, ls: 0 })] });
  X.push({ cls: "X-lbl", key: "s3-note", items: [mono(FE + 24, 422, "?poll_token=...", { size: 15, ls: 0 }), note(FE - 130, 446, "until you finish", { size: 19 })] });
  // 4 consume: the token comes back to the API and stops there
  X.push({ cls: "X-ink", key: "s4", items: [arrow(FE + 8, 478, API - 8, 478, 11), arrow(API + 8, 478, PF - 8, 478, 11)] });
  X.push({ cls: "X-lbl-ink", key: "s4-lbl", items: [mono(FE + 24, 466, "POST /xo-auth/consume", { size: 18, ls: 0 }), mono(API + 24, 466, "/auth/browser/consume", { size: 16, ls: 0 })] });
  X.push({ cls: "X-acc", key: "s4r", w: 2.4, items: [arrow(PF - 8, 518, API + 8, 518, 11)] });
  X.push({ cls: "X-lbl-acc", key: "s4r-lbl", items: [mono(PF - 24, 508, "access_token", { anchor: "end", size: 17, ls: 0 })] });
  // 5 kept in memory; the reply carries no token
  X.push({ cls: "X-acc", key: "tok", w: 2.4, items: [rect(API - 150, 542, 300, 68, 10)] });
  X.push({ cls: "X-lbl-acc", key: "tok-lbl", items: [mono(API, 572, "auth_state", { anchor: "middle", size: 19, ls: 0 }), mono(API, 596, "IN MEMORY", { anchor: "middle", size: 13, ls: 4 })] });
  X.push({ cls: "X-ink2", key: "s5", items: [arrow(API - 158, 576, FE + 8, 576, 10)] });
  X.push({ cls: "X-lbl", key: "s5-lbl", items: [mono(FE + 24, 564, "{ success, user_id, ... }", { size: 16, ls: 0 }), note(FE + 24, 604, "and no token", { size: 20 })] });
  plate("signin", "The browser poll-token sign-in: start, sign in, poll, consume; the token stays in memory", { con }, X);
}
