// 07 · Not root (night). LOCAL RUN A's log, its first eleven lines (the executor's own UTC
// time kept, the docker timestamp column left out), then LOCAL RUN B's process list read
// from /proc (the reader's own line left out). codex exec-server was replaced by a stand-in
// that prints what it was given and runs three made-up commands (FACTS.md "Local runs").
// Underlines land on "supervisor" (its first line), "root" (uid=0), "workspace" (the folder
// and the file node owns) and "node user" (uid=1000); the badge padlock shuts on "user".

import { termCss, termCard } from "./_term.mjs";

const LH = 29;
const A = { x: 116, y: 200, w: 1688 };
const B = { x: 116, y: 634, w: 1688 };
const LOG = [
  ["o", "22:44:17 executor up · health on :8080 · exec-server as uid 1000"],
  ["o", "22:44:17 exec-server → env_demo (workspace /workspace/work)"],
  ["o", "22:44:17 [exec-server] stand-in for: codex exec-server --remote wss://remote.example/env_demo --environment-id env_demo"],
  ["o", "22:44:17 [exec-server] env names: CODEX_API_KEY CODEX_HOME HOME LANG PATH"],
  ["o2", "22:44:17 [exec-server] $ id"],
  ["o", "22:44:17 [exec-server] uid=1000(node) gid=1000(node) groups=1000(node)"],
  ["o2", "22:44:17 [exec-server] $ pwd"],
  ["o", "22:44:17 [exec-server] /workspace/work"],
  ["o2", "22:44:17 [exec-server] $ echo hello > notes.txt && ls -l"],
  ["o", "22:44:17 [exec-server] total 4"],
  ["o", "22:44:17 [exec-server] -rw-r--r-- 1 node node 6 Dec 10 22:44 notes.txt"],
];
const PROCS = [
  ["o", "uid=0 pid=1 node /app/executor.mjs"],
  ["o", "uid=1000 pid=15 /usr/local/bin/node /standin/codex-stay exec-server --remote wss://remote.example/env_demo --environment-id env_demo"],
  ["m", "…"],
];
// callout labels to the right of short lines: [line, text, x]
const CALL = [
  ["a0", "the supervisor, executor.mjs", 900],
  ["a5", "every command the agent runs", 900],
  ["a7", "the workspace, handed to node", 900],
  ["b0", "root only to hand the workspace over", 900],
];

export default {
  id: "07",
  css: `${termCss("#s07", { font: 17, lh: LH, pad: 16, padX: 26 })}
#s07 .a-term { left: ${A.x}px; top: ${A.y}px; width: ${A.w}px; }
#s07 .b-term { left: ${B.x}px; top: ${B.y}px; width: ${B.w}px; }
#s07 .cl { position: absolute; display: flex; align-items: center; gap: 12px; font: italic var(--serif-w) 25px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s07 .cl i { display: block; width: 46px; height: 2px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    const a = termCard(ctx, "s07a", {
      label: "LOCAL RUN A · THE CONTAINER'S LOG · exec-server REPLACED BY A STAND-IN, NO NETWORK",
      lines: LOG,
      under: { 0: "executor up", 5: "uid=1000(node)", 7: "/workspace/work", 10: "node node" },
    });
    const b = termCard(ctx, "s07b", { label: "LOCAL RUN B · WHO RUNS WHAT · READ FROM /proc", lines: PROCS, under: { 0: "uid=0", 1: "uid=1000" } });
    const top = (id) => {
      const [card, n] = [id[0], +id.slice(1)];
      const c = card === "a" ? A : B;
      return c.y + 2 + 54 + 16 + n * LH + 2;
    };
    const cl = CALL.map(([id, t, x]) => `<div class="cl" id="s07-cl-${id}" style="left:${x}px;top:${top(id)}px;height:${LH - 4}px"><i id="s07-cli-${id}"></i><span>${ctx.esc(t)}</span></div>`).join("");
    return `${ctx.fig(4, "NOT ROOT · LOCAL RUNS, 10 DEC 2026, 22:44 AND 22:47 UTC")}
<div class="term a-term" id="s07-a">${a}</div>
<div class="term b-term" id="s07-b">${b}</div>
${cl}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s07-a"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, S + 0.03);
    const lines = Array.from({ length: 11 }, (_, i) => $("#s07a-l" + i));
    tl.fromTo(lines, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: 0.09 }, S + 0.25);
    tl.fromTo($("#s07-b"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, k.word(seg, "runs") - 0.3);
    const call = (id, at) => {
      tl.fromTo($("#s07-cl-" + id), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, at);
      k.strike($("#s07-cli-" + id), at, 0.4, 0);
    };
    const sup = k.word(seg, "supervisor") - 0.1;
    k.strike($("#s07a-u0"), sup, 0.45, 0);
    call("a0", sup + 0.15);
    const root = k.word(seg, "root") - 0.1;
    k.strike($("#s07b-u0"), root, 0.4, 0);
    call("b0", root + 0.15);
    const ws = k.word(seg, "workspace") - 0.1;
    k.strike($("#s07a-u7"), ws, 0.45, 0);
    k.strike($("#s07a-u10"), ws + 0.25, 0.4, 0);
    call("a7", ws + 0.2);
    const user = k.word(seg, "node") - 0.1;
    k.strike($("#s07a-u5"), user, 0.45, 0);
    k.strike($("#s07b-u1"), user + 0.15, 0.4, 0);
    call("a5", user + 0.2);
    k.lockHud(k.word(seg, "user") + 0.05);
    k.pulseMeter(k.word(seg, "user") - 0.2, 2.0);
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("user") + 0.12, vol: 0.3 }];
  },
};
