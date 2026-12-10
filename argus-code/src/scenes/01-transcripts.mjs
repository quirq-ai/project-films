// 01 · Transcripts (open). The hook: the files the agents already write. The plate engraves
// the two trees Argus reads (~/.claude/projects and ~/.codex/sessions); its accent, line 10
// of the session file, draws on "transcript" and leads to a code card: that line, trimmed,
// from the made-up LOCAL RUN session (localrun/make-sessions.py). On "turn", "tool" and
// "token" the card marks the parts the narrator names.

import { PL } from "./_mount.mjs";

const X = 108; // the plate sits left of the usual placement so the card has the right
const L = [
  ["{", 0],
  ['  "type": "assistant",', 1],
  ['  "timestamp": "2026-12-10T14:07:24.000Z",', 1],
  ['  "message": {', 0],
  ['    "model": "claude-opus-5-5",', 0],
  ['    "content": [', 0],
  ["      …,", 0, "m"],
  ['      { "type": "tool_use", "name": "Edit", … }', 2],
  ["    ],", 0],
  ['    "usage": {', 3],
  ['      "input_tokens": 1500,', 3],
  ['      "output_tokens": 900,', 3],
  ['      "cache_read_input_tokens": 40000,', 3],
  ['      "cache_creation_input_tokens": 2000,', 3],
  ["      …", 3, "m"],
  ["    }", 3],
  ["  },", 0],
  ["  …", 0, "m"],
  ["}", 0],
];
const TAGS = { 1: "A TURN", 2: "A TOOL CALL", 3: "TOKENS" };

export default {
  id: "01",
  css: `
#s01 .pw { position: absolute; left: ${X}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s01 .code { position: absolute; left: 1062px; top: 236px; width: 748px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
#s01 .bar { height: 50px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s01 .bar b { font-weight: 500; color: var(--ink2); letter-spacing: 1px; }
#s01 .bar em { margin-left: auto; font-style: normal; color: var(--link); }
#s01 .body { padding: 18px 30px 20px; font: 400 18px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s01 .ln { height: 28px; line-height: 28px; white-space: pre; }
#s01 .m { color: var(--muted); }
#s01 .grp { position: relative; }
#s01 .grp .ln { position: relative; }
#s01 .grp .bg { position: absolute; left: -30px; right: -30px; top: 0; bottom: 0; background: color-mix(in oklab, var(--link) 13%, transparent); border-left: 4px solid var(--link); transform-origin: 0 50%; }
#s01 .grp .tag { position: absolute; right: 0; top: 50%; margin-top: -9px; font: 500 15px/18px "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--link); }
`,
  html(ctx) {
    const e = ctx.esc;
    // group consecutive lines that share a highlight
    const blocks = [];
    for (const [s, g, c] of L) {
      const last = blocks[blocks.length - 1];
      if (last && last.g === g && g) last.lines.push([s, c]);
      else blocks.push({ g, lines: [[s, c]] });
    }
    const body = blocks
      .map(({ g, lines }) => {
        const inner = lines.map(([s, c]) => `<div class="ln${c ? " " + c : ""}">${e(s)}</div>`).join("");
        return g ? `<div class="grp" id="s01-g${g}"><div class="bg" id="s01-b${g}"></div>${inner}<span class="tag" id="s01-t${g}">${TAGS[g]}</span></div>` : inner;
      })
      .join("");
    return `${ctx.fig(1, "TRANSCRIPTS ON DISK · A MADE-UP SESSION")}
<div class="pw" id="s01-pw">${ctx.plate("transcripts")}</div>
<div class="code" id="s01-code">
  <div class="bar"><span>LINE 10 OF</span><b>&lt;session&gt;.jsonl</b><em>MADE-UP · TRIMMED</em></div>
  <div class="body" id="s01-body">${body}</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    const tr = k.word(seg, "transcript");
    k.drawPlate(svg, S, T, { acc: tr - 0.2, lbl: 0.7, mainSpread: 0.2, detSpread: 0.24 });
    tl.fromTo($("#s01-pw"), { scale: 1.03, transformOrigin: "30% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo($("#s01-code"), { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, tr + 0.35);
    tl.fromTo(el.querySelectorAll("#s01-body .ln"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.035 }, tr + 0.55);
    const beats = [[1, "turn"], [2, "tool"], [3, "token"]];
    for (const [g, w] of beats) {
      const t = k.word(seg, w) - 0.12;
      tl.fromTo($(`#s01-b${g}`), { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power3.out" }, t);
      tl.fromTo($(`#s01-t${g}`), { opacity: 0, x: 12 }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }, t + 0.2);
    }
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.12 },
      { name: "page", at: ctx.word("transcript") + 0.3, vol: 0.18 },
      { name: "tick", at: ctx.word("turn") - 0.1, vol: 0.18 },
      { name: "tick", at: ctx.word("tool") - 0.1, vol: 0.18 },
      { name: "tick", at: ctx.word("token") - 0.1, vol: 0.18 },
    ];
  },
};
