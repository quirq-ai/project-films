// 08 · Checked first (night). A LOCAL RUN: a bash session on this Mac (FACTS.md "Local runs",
// the refusals, 22:48 UTC), the second to the fifth runs of executor.mjs with made-up bad
// settings (the first gives the same message as the second): a malformed id, an http
// address, no key, a folder outside /workspace/. Each is refused before anything starts and
// `echo $?` prints 1. The names underline on "session values" and "folder"; the 1s on
// "exit code one".

import { termCss, termCard } from "./_term.mjs";

const LH = 29;
const C = { x: 116, y: 200, w: 1688 };
const TAIL = "This app is created by Agents Hub; its env comes from the agents-executor template.";
const RUNS = [
  ['ENVIRONMENT_ID="env demo!" node executor.mjs', `ENVIRONMENT_ID is missing or malformed. ${TAIL}`, "ENVIRONMENT_ID"],
  ["ENVIRONMENT_ID=env_demo REMOTE_URL=http://remote.example node executor.mjs", `REMOTE_URL must be an https:// or wss:// URL. ${TAIL}`, "REMOTE_URL"],
  ["ENVIRONMENT_ID=env_demo REMOTE_URL=wss://remote.example node executor.mjs", `CODEX_API_KEY is missing. ${TAIL}`, "CODEX_API_KEY"],
  ["ENVIRONMENT_ID=env_demo REMOTE_URL=wss://remote.example CODEX_API_KEY=placeholder WORKSPACE_DIR=/workspace/../etc node executor.mjs", `WORKSPACE_DIR must be one directory under /workspace/. ${TAIL}`, "WORKSPACE_DIR"],
];
const LINES = [["m", "…"]];
const under = {};
RUNS.forEach(([cmd, msg, name]) => {
  LINES.push(["c", cmd]);
  under[LINES.length] = name;
  LINES.push(["o", msg]);
  LINES.push(["c", "echo $?"]);
  under[LINES.length] = "1";
  LINES.push(["o", "1"]);
});

export default {
  id: "08",
  css: `${termCss("#s08", { font: 17, lh: LH, pad: 16, padX: 26 })}
#s08 .c-term { left: ${C.x}px; top: ${C.y}px; width: ${C.w}px; }
#s08 .cl { position: absolute; left: 186px; display: flex; align-items: center; gap: 12px; font: italic var(--serif-w) 25px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s08 .cl i { display: block; width: 40px; height: 2px; background: var(--link); transform-origin: 0 50%; }
#s08 .src { position: absolute; left: ${C.x + 4}px; top: 812px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
`,
  html(ctx) {
    const card = termCard(ctx, "s08", { label: "LOCAL RUN · A BASH SESSION ON THIS MAC · NODE v23.3.0 · env -i, SCRATCH HOME · MADE-UP VALUES", lines: LINES, under });
    // "exit code 1" beside each 1 (line i of the card's body)
    const row = (i) => C.y + 2 + 54 + 16 + i * LH;
    const cl = [4, 8, 12, 16].map((i) => `<div class="cl" id="s08-cl${i}" style="top:${row(i)}px;height:${LH}px"><i id="s08-cli${i}"></i><span>exit code 1</span></div>`).join("");
    return `${ctx.fig(5, "CHECKED FIRST · LOCAL RUN, 10 DEC 2026, 22:48 UTC")}
<div class="term c-term" id="s08-c">${card}</div>
${cl}
<div class="src" id="s08-src">THE CHECKS: config.mjs:3 TO 19 · THE EXIT: executor.mjs:24 TO 29</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s08-c"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.03);
    tl.fromTo($("#s08-l0"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, S + 0.2);
    const starts = [S + 0.45, k.word(seg, "session") - 0.15, k.word(seg, "values") - 0.05, k.word(seg, "folder") - 0.15];
    starts.forEach((t, r) => {
      const base = 1 + r * 4;
      const els = [0, 1, 2, 3].map((j) => $("#s08-l" + (base + j)));
      tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.14, ease: "none", stagger: 0.11 }, t);
    });
    const chk = k.word(seg, "checked") - 0.2;
    [2, 6, 10, 14].forEach((i, j) => k.strike($("#s08-u" + i), chk + j * 0.12, 0.4, 0));
    const one = k.word(seg, "exit") - 0.1;
    [4, 8, 12, 16].forEach((i, j) => {
      const t = one + j * 0.16;
      k.strike($("#s08-u" + i), t, 0.3, 0);
      k.strike($("#s08-cli" + i), t + 0.1, 0.3, 0);
      tl.fromTo($("#s08-cl" + i), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, t + 0.1);
    });
    k.rise($("#s08-src"), k.word(seg, "bad") - 0.1, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.45, vol: 0.16 },
      { name: "tick", at: ctx.word("exit") - 0.05, vol: 0.18 },
    ];
  },
};
