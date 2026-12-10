// 11 · The index. The real sessionslist.json a probe made on 10 Dec 2026 with the adapters' own
// write_preliminary_entry, the way a new session starts (no agent ran); "…" marks the fields
// left out (the scratch folder's path, the backend, the time and the usage counts). Claude
// Code's entry lights on "Claude Code" and its nativeSessionId, minted before the agent starts
// and handed to it as --session-id, is underlined on "up front"; Codex's entry lights on
// "Codex" and its empty nativeSessionId, filled in from its first event (thread.started), on
// "first event". Sources: adapters/claude_code/adapter.py:109-139, adapters/codex/
// adapter.py:104-131 and 380-392.

import { term, TERM_CSS, CALLOUT_CSS } from "./_cw.mjs";

const LINES = [
  ["o", "{"],
  ["o", '  "claude:main:web:529ddf14": {'],
  ["o", '    "sessionId": "bbefa2d7-7ab7-4b4b-ab78-90bc51542bf3",'],
  ["o", '    "nativeSessionId": {{cn|"10f943ad-0fdc-48a0-9b1c-db73d0e99fe4"}},'],
  ["m", "    …"],
  ["o", "  },"],
  ["o", '  "codex:main:web:092086e1": {'],
  ["o", '    "sessionId": "36dcfcf0-5b8a-4479-b217-23241383de94",'],
  ["o", '    "nativeSessionId": {{xn|""}},'],
  ["m", "    …"],
  ["o", "  }"],
  ["o", "}"],
];
const TX = 150, TW = 860, BX = TX + TW + 26;

export default {
  id: "11",
  css: TERM_CSS("#s11") + CALLOUT_CSS("#s11") + `
#s11 .callout-label { font-size: 30px; }
`,
  html(ctx) {
    const t = term(ctx, "s11t", LINES, { title: "~/xo-projects/main/.xo/sessions/sessionslist.json", x: TX, y: 236, w: TW, lh: 38, size: 20 });
    const br = (id, a, b) => {
      const y0 = t.lineY(a) + 5, y1 = t.lineY(b) + 33, m = (y0 + y1) / 2;
      return `<path pathLength="100" id="${id}" d="M${BX - 12} ${y0}L${BX} ${y0}L${BX} ${y1}L${BX - 12} ${y1}M${BX} ${m}L${BX + 24} ${m}"/>`;
    };
    const lab = (id, a, b, text, small) => {
      const m = (t.lineY(a) + 5 + t.lineY(b) + 33) / 2;
      return `<div class="callout-label" id="${id}" style="left:${BX + 36}px;top:${m - 20}px">${text}<small>${small}</small></div>`;
    };
    return `${ctx.fig(7, "THE SESSION INDEX · A SCRATCH RUN, 10 DEC 2026")}
${t.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${br("s11-bc", 1, 5)}
  ${br("s11-bx", 6, 10)}
</svg>
${lab("s11-lc", 1, 5, "Claude Code: handed its ID up front", "passed as --session-id when it starts")}
${lab("s11-lx", 6, 10, "Codex: empty until its first event", "filled in from thread.started")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w, n) => k.word(seg, w, n);
    const L = (i) => $("#s11t-l" + i);
    tl.fromTo($("#s11t"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    const all = Array.from(el.querySelectorAll(".ln"));
    tl.fromTo(all, { opacity: 0 }, { opacity: 0.28, duration: 0.4, ease: "none", stagger: 0.03 }, S + 0.3);
    const lit = (idx, at) => tl.fromTo(idx.map(L), { opacity: 0.28 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.06, immediateRender: false }, at);
    const u = (id, at) => tl.fromTo($("#s11t-" + id), { "--u": 0 }, { "--u": 1, duration: 0.45, ease: "power2.out" }, at);

    // Claude Code is handed its ID up front
    lit([0, 1, 2, 3, 4, 5, 11], W("Claude") - 0.1);
    k.draw([$("#s11-bc")], W("handed") - 0.1, 0.45, 0, "power2.inOut");
    u("cn", W("ID") - 0.05);
    k.rise($("#s11-lc"), W("up") - 0.2, { y: 8, dur: 0.5 });
    // Codex reports one in its first event
    lit([6, 7, 8, 9, 10], W("Codex") - 0.1);
    k.draw([$("#s11-bx")], W("reports") - 0.1, 0.45, 0, "power2.inOut");
    u("xn", W("first") - 0.1);
    k.rise($("#s11-lx"), W("first") - 0.05, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.1, vol: 0.1 },
      { name: "tick", at: ctx.word("first") - 0.05, vol: 0.12 },
    ];
  },
};
