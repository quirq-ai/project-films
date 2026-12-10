// 08 · Two command lines. The argument lists each adapter's own _build_cmd returns for a new
// session, printed by a probe on 10 Dec 2026 (no agent was started); "…" stands for the scratch
// folder's path, left out. The card sits dim; Claude Code's list lights on "Claude Code" and its
// prompt's leading /code-writer is underlined on "slash"; Codex's lights on "Codex" and its
// $code-writer is underlined on "dollar"; on "project folder" both folder arguments are
// underlined (--add-dir for Claude Code, -C for Codex) and the note below names them.
// Sources: adapters/claude_code/adapter.py:239-276, adapters/codex/adapter.py:293-330.

import { term, TERM_CSS, CALLOUT_CSS } from "./_cw.mjs";

const LINES = [
  ["h", "== claude new argv:"],
  ["o", '["claude", "--dangerously-skip-permissions",'],
  ["o", ' "--add-dir", {{cdir|"…/xo-projects/main"}},'],
  ["o", ' "--print", "--output-format", "stream-json", "--verbose",'],
  ["o", ' "--session-id", "10f943ad-0fdc-48a0-9b1c-db73d0e99fe4",'],
  ["o", ' "-p", "{{cslash|/code-writer}} fix the login bug"]'],
  ["h", "== codex new argv:"],
  ["o", '["codex", "exec", "--json", "--skip-git-repo-check",'],
  ["o", ' "--dangerously-bypass-approvals-and-sandbox",'],
  ["o", ' "-C", {{xdir|"…/xo-projects/main"}},'],
  ["o", ' "{{xdollar|$code-writer}} fix the login bug"]'],
];
const TX = 150, TW = 860, BX = TX + TW + 26;

export default {
  id: "08",
  css: TERM_CSS("#s08") + CALLOUT_CSS("#s08") + `
#s08 .callout-label { font-size: 30px; }
#s08 .note { position: absolute; left: ${TX + 4}px; top: 806px; font: italic var(--serif-w) 30px/1.2 var(--serif); color: var(--link); white-space: nowrap; }
#s08 .note b { font: 500 21px/1 "JetBrains Mono", monospace; font-style: normal; color: var(--ink2); margin-left: 14px; }
`,
  html(ctx) {
    const t = term(ctx, "s08t", LINES, { title: "each adapter's own _build_cmd · nothing started · 10 Dec 2026", x: TX, y: 236, w: TW, lh: 38, size: 20 });
    const lead = (id, i) => `<path pathLength="100" id="${id}" d="M${BX - 16} ${t.mid(i)}L${BX + 14} ${t.mid(i)}"/>`;
    const lab = (id, i, text, small) => `<div class="callout-label" id="${id}" style="left:${BX + 26}px;top:${t.mid(i) - 19}px">${text}<small>${small}</small></div>`;
    return `${ctx.fig(5, "TWO COMMAND LINES, ONE SKILL")}
${t.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${lead("s08-pc", 5)}
  ${lead("s08-px", 10)}
</svg>
${lab("s08-lc", 5, "Claude Code: /code-writer", "the prompt starts with the skill")}
${lab("s08-lx", 10, "Codex: $code-writer", "the prompt starts with the skill")}
<div class="note" id="s08-note">both run in your project folder<b>--add-dir · -C</b></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w, n) => k.word(seg, w, n);
    const L = (i) => $("#s08t-l" + i);
    tl.fromTo($("#s08t"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    const all = Array.from(el.querySelectorAll(".ln"));
    tl.fromTo(all, { opacity: 0 }, { opacity: 0.28, duration: 0.4, ease: "none", stagger: 0.03 }, S + 0.3);
    const lit = (idx, at) => tl.fromTo(idx.map(L), { opacity: 0.28 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.06, immediateRender: false }, at);
    const u = (id, at) => tl.fromTo($("#s08t-" + id), { "--u": 0 }, { "--u": 1, duration: 0.45, ease: "power2.out" }, at);

    // Claude Code gets slash code-writer
    lit([0, 1, 2, 3, 4, 5], W("Claude") - 0.05);
    const sl = W("slash");
    u("cslash", sl);
    k.draw([$("#s08-pc")], sl + 0.1, 0.35, 0, "power2.out");
    k.rise($("#s08-lc"), sl + 0.2, { y: 8, dur: 0.5 });
    // Codex gets dollar code-writer
    lit([6, 7, 8, 9, 10], W("Codex") - 0.1);
    const dl = W("dollar");
    u("xdollar", dl);
    k.draw([$("#s08-px")], dl + 0.1, 0.35, 0, "power2.out");
    k.rise($("#s08-lx"), dl + 0.2, { y: 8, dur: 0.5 });
    // both inside your project folder
    const pf = W("project");
    u("cdir", pf - 0.25);
    u("xdir", pf - 0.1);
    k.rise($("#s08-note"), pf, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.1, vol: 0.08 },
      { name: "tick", at: ctx.word("slash"), vol: 0.12 },
      { name: "tick", at: ctx.word("dollar"), vol: 0.12 },
    ];
  },
};
