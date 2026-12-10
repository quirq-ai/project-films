// 06 · A fresh copy. Five read-only requests to a scratch copy started with an empty home
// folder (127.0.0.1:47391, 10 Dec 2026), typeset from the saved output; "…" marks the health
// line's middle fields, left out. The card sits dim and lights as the narrator names its parts:
// the health line on "answers", the empty session list on "no sessions", the stubbed memory
// (null) and search (always idle) on "stubbed memory and search", and the refused path
// outside home on "nothing outside home" (routers/cowork_agent/files.py, the home check).

import { term, TERM_CSS, CALLOUT_CSS } from "./_cw.mjs";

const LINES = [
  ["c", "$ curl -s 127.0.0.1:47391/health"],
  ["o", '{"status":"healthy", … ,"active_sessions":0}'],
  ["c", "$ curl -s 127.0.0.1:47391/api/sessions"],
  ["o", "{{ses|[]}}"],
  ["c", "$ curl -s 127.0.0.1:47391/api/workspace-memory"],
  ["o", '{"memory":{{mem|null}}}'],
  ["c", "$ curl -s 127.0.0.1:47391/api/fts/index/demo"],
  ["o", '{"status":{{fts|"idle"}},"progress":0}'],
  ["c", `$ curl -s -X POST 127.0.0.1:47391/api/files/list-directory -d '{"path":"/etc"}'`],
  ["o", '{"detail":{{den|"Access denied"}}}'],
];
const BX = 1238;

export default {
  id: "06",
  css: TERM_CSS("#s06") + CALLOUT_CSS("#s06") + `
#s06 .callout-label { font-size: 30px; }
`,
  html(ctx) {
    const t = term(ctx, "s06t", LINES, { title: "a fresh copy · empty home folder · 10 Dec 2026", x: 150, y: 236, w: 1060, lh: 40, size: 20 });
    const br = (id, a, b) => {
      const y0 = t.lineY(a) + 5, y1 = t.lineY(b) + 35, m = (y0 + y1) / 2;
      return `<path pathLength="100" id="${id}" d="M${BX - 12} ${y0}L${BX} ${y0}L${BX} ${y1}L${BX - 12} ${y1}M${BX} ${m}L${BX + 24} ${m}"/>`;
    };
    const lab = (id, a, b, text, small) => {
      const m = (t.lineY(a) + 5 + t.lineY(b) + 35) / 2;
      return `<div class="callout-label" id="${id}" style="left:${BX + 36}px;top:${m - 20}px">${text}<small>${small}</small></div>`;
    };
    return `${ctx.fig(3, "A FRESH COPY, FIVE REQUESTS · 10 DEC 2026")}
${t.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${br("s06-ba", 2, 3)}
  ${br("s06-bb", 4, 7)}
  ${br("s06-bc", 8, 9)}
</svg>
${lab("s06-la", 2, 3, "no sessions yet", "GET /api/sessions answers []")}
${lab("s06-lb", 4, 7, "stubbed memory and search", "null, and always idle")}
${lab("s06-lc", 8, 9, "nothing outside home", "/etc is refused")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w, n) => k.word(seg, w, n);
    const L = (i) => $("#s06t-l" + i);
    tl.fromTo($("#s06t"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    const all = Array.from(el.querySelectorAll(".ln"));
    tl.fromTo(all, { opacity: 0 }, { opacity: 0.28, duration: 0.4, ease: "none", stagger: 0.03 }, S + 0.3);
    const lit = (idx, at) => tl.fromTo(idx.map(L), { opacity: 0.28 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.07, immediateRender: false }, at);
    const u = (id, at) => tl.fromTo($("#s06t-" + id), { "--u": 0 }, { "--u": 1, duration: 0.4, ease: "power2.out" }, at);

    // a fresh copy answers plainly
    lit([0, 1], W("answers") - 0.1);
    // no sessions
    lit([2, 3], W("no") - 0.15);
    u("ses", W("sessions"));
    k.draw([$("#s06-ba")], W("sessions") - 0.05, 0.45, 0, "power2.inOut");
    k.rise($("#s06-la"), W("sessions") + 0.1, { y: 8, dur: 0.5 });
    // stubbed memory and search
    lit([4, 5, 6, 7], W("stubbed") - 0.15);
    k.draw([$("#s06-bb")], W("stubbed"), 0.45, 0, "power2.inOut");
    u("mem", W("memory") - 0.05);
    u("fts", W("search") - 0.05);
    k.rise($("#s06-lb"), W("memory") - 0.1, { y: 8, dur: 0.5 });
    // nothing outside home
    lit([8, 9], W("nothing") - 0.15);
    k.draw([$("#s06-bc")], W("outside") - 0.15, 0.45, 0, "power2.inOut");
    u("den", W("outside"));
    k.rise($("#s06-lc"), W("home") - 0.25, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.1, vol: 0.08 },
      { name: "tick", at: ctx.word("home") - 0.1, vol: 0.12 },
    ];
  },
};
