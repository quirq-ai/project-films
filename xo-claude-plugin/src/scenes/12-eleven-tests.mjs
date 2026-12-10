// 12 · Eleven tests. A typeset terminal card of the LOCAL RUN (FACTS.md "F12"): the README's own
// test command (README.md:74), run on this Mac with Python 3.9.6 and an empty HOME on 10 Dec 2026
// at 21:18 UTC, its output character for character. The eleven results arrive one by one as the
// HUD counts TESTS to 11; "stand-ins" labels what the tests run against (tests/test_xo_app.py:1);
// on "fail" a code card with the check every helper call passes (tests:155-156, wrapped to fit),
// its message underlined in the accent on "printed".

import { termCss, termCard, bar } from "./_term.mjs";

const LH = 29;
const C = { x: 116, y: 196, w: 1000 };
const Q = { x: 1150, y: 470, w: 650 };
const TESTS = [
  "test_create_needs_port_and_dockerfile",
  "test_doctor",
  "test_existing_app_reuses_saved_login",
  "test_existing_app_without_login_needs_rotate",
  "test_failed_rollout_points_to_logs",
  "test_login_requires_rotate_flag",
  "test_port_change_on_existing_app",
  "test_refused_push_suggests_rotate",
  "test_template_app_is_not_pushed",
  "test_up_creates_logs_in_and_deploys",
  "test_webhook_release_is_used_instead_of_a_second_deploy",
];
const LINES = [
  ["c", "python3 -m unittest discover -s tests -v"],
  ...TESTS.map((t) => ["o", `${t} (test_xo_app.HelperTest) ... ok`]),
  ["g", ""],
  ["o2", "-".repeat(70)],
  ["o", "Ran 11 tests in 39.404s"],
  ["g", ""],
  ["o", "OK"],
];

export default {
  id: "12",
  css: `${termCss("#s12", { font: 18, lh: LH, pad: 22, padX: 28 })}
#s12 .t-term { left: ${C.x}px; top: ${C.y}px; width: ${C.w}px; }
#s12 .q-term { left: ${Q.x}px; top: ${Q.y}px; width: ${Q.w}px; }
#s12 .q-term .body { font-size: 18px; line-height: 32px; }
#s12 .q-term .ln { height: 32px; }
#s12 .lab { left: ${Q.x + 6}px; }
`,
  html(ctx) {
    const e = ctx.esc;
    const card = termCard(ctx, "s12", { label: "LOCAL RUN · PYTHON 3.9.6 · NO NETWORK, NO DOCKER", lines: LINES });
    const q = [
      "for secret in (CREATE_PASSWORD, ROTATED_PASSWORD):",
      "    self.assertNotIn(secret, p.stdout + p.stderr,",
      `        <span class="hl">${e('"a registry password was printed"')}<u id="s12-uq"></u></span>)`,
    ];
    return `${ctx.fig(8, "LOCAL RUN · THE README'S TEST COMMAND · 10 DEC 2026")}
<div class="term t-term" id="s12-t">${card}</div>
<div class="callout-label lab" id="s12-lab" style="top:${Q.y - 150}px">the real helper, run against<br>fake xo-launchpad and docker</div>
<div class="term q-term" id="s12-q">${bar("tests/test_xo_app.py:155-156 · WRAPPED")}<div class="body">${q.map((s, i) => `<div class="ln" id="s12-q${i}">${i < 2 ? e(s) : s}</div>`).join("")}</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s12-t"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.03);
    k.typeOn($("#s12-c0"), S + 0.1, 0.55);
    const t0 = S + 0.8, step = 0.16;
    for (let i = 1; i <= 11; i++) tl.fromTo($("#s12-l" + i), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, t0 + (i - 1) * step);
    k.counter(t0, "TESTS", 1, 0.05);
    k.counter(t0 + 0.05, "TESTS", 11, 10 * step + 0.1);
    const tail = t0 + 11 * step + 0.1;
    tl.fromTo([$("#s12-l13"), $("#s12-l14")], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.12 }, tail);
    tl.fromTo($("#s12-l16"), { opacity: 0, scale: 0.8, transformOrigin: "0% 50%" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, tail + 0.35);
    k.rise($("#s12-lab"), k.word(seg, "stand-ins") - 0.1, { y: 8, dur: 0.5 });
    const fail = k.word(seg, "fail") - 0.2;
    tl.fromTo($("#s12-q"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, fail);
    const pr = k.word(seg, "printed") - 0.1;
    k.strike($("#s12-uq"), pr, 0.5, 0);
    k.pulseMeter(pr, 1.2);
  },
  sfx(ctx) {
    const t0 = ctx.seg.start + 0.8;
    return [
      { name: "keys", at: ctx.seg.start + 0.1, vol: 0.22 },
      { name: "tick", at: t0 + 0.8, vol: 0.12 },
      { name: "seal", at: t0 + 11 * 0.16 + 0.45, vol: 0.18 },
    ];
  },
};
