// 12 · Fifty-three tests (night). A typeset terminal card of the LOCAL RUN (FACTS.md "Tests"):
// `node --test test/*.test.js` in a scratch copy of dcc15fc, Node 23.3, 10 Dec 2026 at 22:24
// UTC, exit 0. Lines exact from $S/node-test.txt; "…" marks lines left out (the other ✔
// lines, and cancelled, skipped, todo and duration after the summary). TESTS counts to 53 as
// the lines arrive; the refusal tests are bracketed on "refusals"; "pass 53" and "fail 0"
// are underlined on "pass".

import { termCss, termCard } from "./_term.mjs";

const FONT = 17, LH = 26, PAD = 18, PADX = 26;
const C = { x: 116, y: 196, w: 1040 };
const LINES = [
  ["c", "node --test test/*.test.js"],
  ["m", "…"],
  ["o", "✔ denied command is rejected and never runs (5.546458ms)"],
  ["o", "✔ a job signed by an untrusted key is rejected and never runs (4.633584ms)"],
  ["o", "✔ a tampered job (edited after signing) is rejected (4.127542ms)"],
  ["o", "✔ expired, future-dated and other-node jobs are rejected (11.5535ms)"],
  ["o", "✔ a job runs at most once, even if its result is deleted (8.525125ms)"],
  ["o", "✔ a job interrupted mid-run is reported, not re-run (3.145458ms)"],
  ["o", "✔ cancel before start stops the job; cancel signed by an untrusted key is ignored (3.922375ms)"],
  ["o", "✔ controller refuses forged or altered results (6.534917ms)"],
  ["o", "✔ secrets in output are redacted before they leave the node (7.904292ms)"],
  ["m", "…"],
  ["o", "✔ shell metacharacters in argv are not interpreted (1.626417ms)"],
  ["o", "✔ the job sees only the planned environment (1.79025ms)"],
  ["m", "…"],
  ["o", "✔ timeout kills the job and its children (1004.504ms)"],
  ["m", "…"],
  ["o", "ℹ tests 53"],
  ["o2", "ℹ suites 0"],
  ["o", "ℹ pass 53"],
  ["o", "ℹ fail 0"],
  ["m", "…"],
];
const UNDER = { 17: "tests 53", 19: "pass 53", 20: "fail 0" };
const top = (i) => C.y + 2 + 56 + PAD + i * LH;
const BX = C.x + C.w + 16, LX = BX + 40;

export default {
  id: "12",
  css: `${termCss("#s12", { font: FONT, lh: LH, pad: PAD, padX: PADX })}
#s12 .t-term { left: ${C.x}px; top: ${C.y}px; width: ${C.w}px; }
#s12 .lab { left: ${LX}px; }
#s12 .lab .sm { display: block; margin-top: 8px; font: 500 15px/1.3 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
`,
  html(ctx) {
    const card = termCard(ctx, "s12", { label: "LOCAL RUN · A SCRATCH COPY OF dcc15fc · EXIT 0", lines: LINES, under: UNDER });
    const r0 = top(2) + 4, r1 = top(9) + LH - 4, rm = (r0 + r1) / 2;
    const s0 = top(17) + 4, s1 = top(20) + LH - 4, sm = (s0 + s1) / 2;
    return `${ctx.fig(8, "LOCAL RUN · THE PROJECT'S OWN TESTS · 10 DEC 2026 · 22:24 UTC")}
<div class="term t-term" id="s12-t">${card}</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s12-k0" d="M${BX - 10} ${r0}H${BX}V${r1}H${BX - 10}M${BX} ${rm}H${LX - 12}"/>
  <path pathLength="100" id="s12-k1" d="M${BX - 10} ${s0}H${BX}V${s1}H${BX - 10}M${BX} ${sm}H${LX - 12}"/>
</svg>
<div class="callout-label lab" id="s12-lab0" style="top:${Math.round(rm - 20)}px">each refusal,<br>tested by name<span class="sm">NODE AND CONTROLLER</span></div>
<div class="callout-label lab" id="s12-lab1" style="top:${Math.round(sm - 20)}px">all 53 pass<span class="sm">NODE 23.3 ON THIS MAC</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s12-t"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.03);
    k.typeOn($("#s12-c0"), S + 0.1, 0.45);
    const rows = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => $("#s12-l" + (a + i)));
    const t0 = S + 0.65;
    tl.fromTo(rows(1, 16), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", stagger: 0.07 }, t0);
    k.counter(S + 0.05, "TESTS", 0, 0.05);
    k.counter(t0 + 0.05, "TESTS", 53, 1.2);
    const ref = k.word(seg, "refusals") - 0.15;
    k.draw([$("#s12-k0")], ref, 0.5, 0, "power2.out");
    k.rise($("#s12-lab0"), ref + 0.3, { y: 8, dur: 0.45 });
    const ft = k.word(seg, "fifty-three") - 0.4;
    tl.fromTo(rows(17, 21), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", stagger: 0.08 }, ft);
    k.strike($("#s12-u17"), ft + 0.4, 0.4, 0);
    const ps = k.word(seg, "pass") - 0.12;
    k.strike([$("#s12-u19"), $("#s12-u20")], ps, 0.4, 0.12);
    k.draw([$("#s12-k1")], ps + 0.1, 0.45, 0, "power2.out");
    k.rise($("#s12-lab1"), ps + 0.35, { y: 8, dur: 0.45 });
    k.pulseMeter(ps, 1.2);
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "keys", at: S + 0.1, vol: 0.22 },
      { name: "tick", at: S + 1.2, vol: 0.12 },
      { name: "seal", at: ctx.word("pass"), vol: 0.2 },
    ];
  },
};
