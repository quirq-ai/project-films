// 08 · The answer. A typeset terminal card of the LOCAL RUN (FACTS.md "F08"): the real helper,
// `xo_app.py up demo --port 3000 --context .`, run against the repo's own fake xo-launchpad and
// docker (tests/test_xo_app.py:18-117) with an empty HOME, on 10 Dec 2026 at 21:25 UTC. Every value
// is the fakes' (demo.apps.test, registry.test, the id of ones to fives). "…" marks progress lines
// and JSON keys left out. The command types on; the progress lines arrive dim; the JSON on "JSON";
// the URL, the status and the release number are underlined on their words (RELEASE 1 on
// "release").

import { termCss, termCard } from "./_term.mjs";

const LH = 29;
const C = { x: 130, y: 196, w: 1040 };
const LINES = [
  ["c", "python3 ${CLAUDE_SKILL_DIR}/scripts/xo_app.py up demo --port 3000 --context ."],
  ["o2", "Creating Launchpad app demo ..."],
  ["m", "…"],
  ["o2", "Release 1 started by the push; waiting for it to be ready ..."],
  ["g", ""],
  ["o", "{"],
  ["o", '  "ok": true,'],
  ["o", '  "created": true,'],
  ["o", '  "app": "demo",'],
  ["o", '  "id": "11111111-2222-3333-4444-555555555555",'],
  ["o", '  "url": "https://demo.apps.test",'],
  ["o", '  "status": "running",'],
  ["m", "  …"],
  ["o", '  "release": {'],
  ["o", '    "number": 1,'],
  ["o", '    "rollout_status": "ready",'],
  ["o", '    "source": "webhook"'],
  ["o", "  }"],
  ["o", "}"],
];
const UNDER = { 10: '"url": "https://demo.apps.test"', 11: '"status": "running"', 14: '"number": 1' };
// the centre of line i on screen (the gap line is half a line)
const lineMid = (i) => C.y + 2 + 56 + 22 + i * LH - (i > 4 ? LH / 2 : 0) + LH / 2;
const CH = 11.4; // JetBrains Mono at 19 px

export default {
  id: "08",
  css: `${termCss("#s08", { font: 19, lh: LH, pad: 22, padX: 30 })}
#s08 .a-term { left: ${C.x}px; top: ${C.y}px; width: ${C.w}px; }
#s08 .lab { left: 1262px; }
`,
  html(ctx) {
    const end = (i) => Math.round(C.x + 30 + LINES[i][1].length * CH + 14);
    const leader = (id, i) => `<path pathLength="100" id="${id}" d="M${end(i)} ${lineMid(i)}H1248"/>`;
    const lab = (id, i, s) => `<div class="callout-label lab" id="${id}" style="top:${lineMid(i) - 18}px">${s}</div>`;
    return `${ctx.fig(5, "LOCAL RUN · THE REAL HELPER, THE REPO'S OWN FAKES · 10 DEC 2026")}
<div class="term a-term" id="s08-t">${termCard(ctx, "s08", { label: "LOCAL RUN · FAKE xo-launchpad AND docker FROM tests/ · A MADE-UP APP", lines: LINES, under: UNDER })}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${leader("s08-k0", 10)}${leader("s08-k1", 11)}${leader("s08-k2", 14)}</svg>
${lab("s08-lab0", 10, "the URL")}
${lab("s08-lab1", 11, "its status")}
${lab("s08-lab2", 14, "the release number")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s08-t"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.03);
    k.typeOn($("#s08-c0"), S + 0.12, 0.85);
    const rows = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => $("#s08-l" + (a + i)));
    tl.fromTo(rows(1, 3), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.12 }, S + 1.0);
    const json = k.word(seg, "JSON") - 0.15;
    tl.fromTo(rows(5, 18), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.05 }, json);
    const marks = [["URL", 10, 0], ["status", 11, 1], ["number", 14, 2]];
    for (const [w, i, n] of marks) {
      const t = k.word(seg, w) - 0.12;
      k.strike($("#s08-u" + i), t, 0.4, 0);
      k.draw([$("#s08-k" + n)], t + 0.3, 0.35, 0, "power2.out");
      k.rise($("#s08-lab" + n), t + 0.5, { y: 8, dur: 0.45 });
    }
    k.counter(k.word(seg, "release") - 0.05, "RELEASE", 1, 0.6);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.12, vol: 0.28 },
      { name: "seal", at: ctx.word("JSON") - 0.1, vol: 0.18 },
    ];
  },
};
