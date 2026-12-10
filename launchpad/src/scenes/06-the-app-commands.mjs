// 06 · The app commands. An excerpt of the real `xo-launchpad --help` from the LOCAL RUN (its
// "App commands" block, cli.py:108-112; "…" marks the lines left out). The four groups arrive
// dim; a bracket and "23 app commands" on "command" (the HUD returns to APP COMMANDS 23); each
// command the narrator names is underlined on its word, and its group lights: logs and
// releases (Inspect), rollback (Deploy), restart (Lifecycle), env, port and domains (Configure).

import { termBody, termCss, bar, geometry } from "./_term.mjs";

const LINES = [
  ["c", "xo-launchpad --help"],
  ["m", "…"],
  ["o", "App commands:"],
  ["o", "  Inspect     list, get, status, logs, events, releases, artifacts, open"],
  ["o", "  Deploy      create, docker, push, deploy, rollback"],
  ["o", "  Lifecycle   start, stop, restart, delete"],
  ["o", "  Configure   env, port, health, storage, credentials, domains"],
  ["m", "…"],
];
const UNDER = { 3: ["logs", "releases"], 4: "rollback", 5: "restart", 6: ["env", "port", "domains"] };
const TM = { x: 150, y: 250, w: 1170, lh: 44, pad: 26, gap: 12 };
const { top, mid, H } = geometry(TM, LINES);
const BX = TM.x + TM.w + 16;

export default {
  id: "06",
  css: `${termCss("#s06", { font: 25, lh: TM.lh, pad: TM.pad, padX: 34 })}
#s06 .term { left: ${TM.x}px; top: ${TM.y}px; width: ${TM.w}px; height: ${H}px; }
#s06 .lab { left: ${BX + 54}px; }
#s06 .lab b { display: block; font: 400 21px/1.4 "JetBrains Mono", monospace; font-style: normal; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const y = Math.round((mid(3) + mid(6)) / 2);
    return `${ctx.fig(3, "THE APP COMMANDS · LOCAL RUN")}
<div class="term" id="s06-term">${bar("LOCAL RUN · xo-launchpad 0.2.0")}<div class="body">${termBody(ctx, "s06", LINES, UNDER)}</div></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s06-b" d="M${BX - 8} ${top(3) + 5}H${BX}V${top(6) + TM.lh - 5}H${BX - 8}"/><path pathLength="100" id="s06-k" d="M${BX + 4} ${y}H${BX + 42}"/>
</svg>
<div class="callout-label lab" id="s06-n" style="top:${y - 36}px">23 app commands<b>8 · 5 · 4 · 6</b></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const L = (i) => $("#s06-l" + i);
    tl.fromTo($("#s06-term"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.03);
    k.typeOn($("#s06-c0"), S + 0.15, 0.4);
    tl.fromTo([1, 2, 3, 4, 5, 6, 7].map(L), { opacity: 0 }, { opacity: 0.3, duration: 0.25, ease: "none", stagger: 0.04 }, S + 0.6);
    const lit = (idx, at) => tl.fromTo(idx.map(L), { opacity: 0.3 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, at);
    const cmd = k.word(seg, "command");
    lit([2], cmd - 0.2);
    k.draw([$("#s06-b"), $("#s06-k")], cmd, 0.45, 0.2, "power2.inOut");
    k.rise($("#s06-n"), cmd + 0.3, { y: 8, dur: 0.5 });
    k.counter(cmd, "APP COMMANDS", 23, 0.8);
    const u = (id, w, nth = 0) => k.strike($(id), k.word(seg, w, nth) - 0.05, 0.4, 0);
    lit([3], k.word(seg, "logs") - 0.2);
    u("#s06-u3-0", "logs");
    u("#s06-u3-1", "releases");
    lit([4], k.word(seg, "rollbacks") - 0.2);
    u("#s06-u4", "rollbacks");
    lit([5], k.word(seg, "restarts") - 0.2);
    u("#s06-u5", "restarts");
    lit([6], k.word(seg, "environment") - 0.2);
    u("#s06-u6-0", "environment");
    u("#s06-u6-1", "ports");
    u("#s06-u6-2", "domains");
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.14, vol: 0.26 },
      { name: "tick", at: ctx.word("command"), vol: 0.2 },
    ];
  },
};
