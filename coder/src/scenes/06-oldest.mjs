// 06 · Asking and taking are one statement. The camera goes down from the house to the worker on
// the right and the table under the floor. On the left the real query: its lines light as the
// voice names what it asks for, while a frame looks along the rows. The job goes up to the bench
// and the worker's name comes down onto the row in the same moment.

import { worldCss, world, hands, at, HOUSE, VAULT, GROUND, PLOT, WORKERS } from "./_world.mjs";
import { codeCss, codeCard } from "./_code.mjs";

const SHOW = [...GROUND, ...WORKERS, ...HOUSE, ...VAULT, ...PLOT, "r2", "r3", "r3p", "r3r", "r3e", "r3b", "ask", "scan"];

// coderd/database/queries/provisionerjobs.sql, lines 7 to 41 at v2.40.2, cut where it says "..."
const QUERY = [
  "UPDATE",
  "  provisioner_jobs",
  "SET",
  "  started_at = @started_at,",
  "  ...",
  "  worker_id = @worker_id",
  "WHERE",
  "  id = (",
  "    SELECT",
  "      id",
  "    ...",
  "      potential_job.started_at IS NULL",
  "    ...",
  "      potential_job.created_at ASC",
  "    FOR UPDATE",
  "    SKIP LOCKED",
  "    LIMIT",
  "      1",
  "  ) RETURNING *;",
];

export default {
  id: "06",
  css: `${worldCss("#s06", SHOW)}
${codeCss("#s06", { font: 21, lh: 30.6, padY: 14 })}
#s06 .wire { color: var(--link); }
#s06 .copy rect { fill: var(--link); stroke: none; }
#s06 .copy text { fill: var(--surface); stroke: none; font: 500 17px "JetBrains Mono", monospace; }
#s06 .tint { fill: var(--link); stroke: none; }
#s06 .big { position: absolute; left: 836px; top: 196px; display: flex; align-items: flex-end; gap: 26px; white-space: nowrap; }
#s06 .big b { font: var(--display-w) 196px/1 var(--display); color: var(--link); }
#s06 .big span { padding-bottom: 34px; }
#s06 .big i { display: block; font: italic var(--serif-w) 40px/1.2 var(--serif); color: var(--ink2); }
#s06 .big u { display: block; text-decoration: none; margin-top: 10px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s06 .say { position: absolute; left: 1342px; top: 528px; font: var(--display-w) 58px/1.06 var(--display); color: var(--ink); white-space: nowrap; }
#s06 .say div:last-child { color: var(--link); }
#s06 .pri { position: absolute; left: 1344px; top: 684px; font: 500 16px/1.62 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const [h, m] = at(8, 59, 40);
    const over = `
<g class="hands">${hands("s06", h, m)}</g>
<rect class="tint" id="s06-tint" pathLength="100" x="853" y="521" width="274" height="30" rx="4"/>
<g class="wire was">
  <path pathLength="100" stroke-width="5" d="M502,72L558,136"/><path pathLength="100" stroke-width="5" d="M558,72L502,136"/>
  <path pathLength="100" stroke-width="5" d="M530,134A40,40 0 0 1 530,214"/>
</g>
<g class="copy" id="s06-copy"><rect pathLength="100" x="-44" y="-13" width="88" height="26" rx="5"/><text x="0" y="6" text-anchor="middle">build 1</text></g>`;
    return `${ctx.fig(3, "CODER'S OWN QUERY · V2.40.2")}
${world(ctx, "s06", over, SHOW)}
<div class="big was"><b>30</b><span><i>seconds, and they look anyway</i><u>THE ROW IS STILL THERE</u></span></div>
${codeCard(ctx, "s06-q", { label: "queries/provisionerjobs.sql · v2.40.2", lines: QUERY, style: "left:118px;top:212px;width:676px;height:664px" })}
<div class="say"><div id="s06-say1">Ask and take:</div><div id="s06-say2">one statement.</div></div>
<div class="pri" id="s06-pri">JOBS A PERSON ASKED FOR<br>COME FIRST, THEN THE OLDEST.<br>ONLY JOBS IT IS ABLE TO DO.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const g = (key) => svg.querySelector(".K-" + key);
    // from the house down to the third worker and the table of jobs
    tl.fromTo($("#s06-w"), { x: -328, y: 6, scale: 1.74 }, { x: -377, y: -182, scale: 1.35, duration: 1.15, ease: "power3.inOut" }, S);
    // the card takes the left of the sheet
    tl.fromTo($("#s06-wv"), { clipPath: "inset(0px 0px 0px 0px)" }, { clipPath: "inset(0px 0px 0px 684px)", duration: 0.6, ease: "power3.inOut" }, S + 0.2);
    tl.fromTo($$(".was"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, S + 0.05);
    tl.fromTo(g("bell"), { opacity: 0.35 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.05);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo([g("plot"), g("pegs"), g("t2"), g("td2"), g("old2"), g("r2"), g("t1"), g("td1"), g("old1")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, S + 0.1);
    tl.fromTo($("#s06-q"), { opacity: 0, x: -70 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, S + 0.45);
    tl.fromTo($$("#s06-q .cl > span"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.03 }, S + 0.6);
    // one of them: the other two lamps go down
    tl.fromTo(["cone1", "bulb1", "cone2", "bulb2"].map(g), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none" }, w("one"));
    const band = (i, t) => tl.fromTo($("#s06-q-b" + i), { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.out" }, t);
    const dim = (i, t) => tl.fromTo($("#s06-q-b" + i), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, t);
    k.draw(Array.from(g("ask").querySelectorAll("path")), w("asks"), 0.4, 0, "power2.out");
    // the frame looks along the rows from the top; two have a name on them already
    const scan = g("scan"), s0 = w("database") + 0.05, s1 = w("oldest") + 0.1, s2 = w("nobody") - 0.05;
    tl.fromTo(scan, { opacity: 0, y: 0 }, { opacity: 1, duration: 0.16, ease: "none" }, s0);
    tl.fromTo(g("old3b"), { opacity: 1 }, { opacity: 0.2, duration: 0.14, ease: "none", yoyo: true, repeat: 1 }, s0 + 0.3);
    tl.fromTo(scan, { y: 0 }, { y: 36, duration: 0.26, ease: "power2.inOut", immediateRender: false }, s1);
    tl.fromTo(g("old3b"), { opacity: 1 }, { opacity: 0.2, duration: 0.14, ease: "none", yoyo: true, repeat: 1, immediateRender: false }, s1 + 0.35);
    tl.fromTo(scan, { y: 36 }, { y: 72, duration: 0.26, ease: "power2.inOut", immediateRender: false }, s2);
    band(13, w("oldest"));
    band(11, w("nobody"));
    tl.fromTo(g("r3e"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.35, duration: 0.2, ease: "power2.out", yoyo: true, repeat: 1 }, w("started") - 0.1);
    k.rise($("#s06-pri"), w("started") + 0.1, { y: 10, dur: 0.5 });
    // it gets yours
    tl.fromTo($("#s06-tint"), { opacity: 0 }, { opacity: 0.18, duration: 0.2, ease: "none" }, w("yours") - 0.05);
    band(18, w("yours") - 0.1);
    dim(13, w("yours") + 0.3); dim(11, w("yours") + 0.3);
    // in the same moment: the job up, the name down
    const t0 = w("same") + 0.02, t1 = w("name") + 0.06, c = $("#s06-copy");
    tl.fromTo(c, { x: 948, y: 536, opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, t0 - 0.1);
    tl.fromTo(c, { x: 948, y: 536 }, { x: 1030, y: 271, duration: t1 - t0, ease: "power2.inOut", immediateRender: false }, t0);
    const b = g("r3b");
    tl.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, t0 - 0.1);
    tl.fromTo(b, { x: 153, y: -296, scale: 1.9, transformOrigin: "50% 50%" }, { x: 0, y: 0, scale: 1, duration: t1 - t0, ease: "power2.inOut" }, t0);
    tl.fromTo(g("r3e"), { opacity: 1 }, { opacity: 0, duration: 0.14, ease: "none", immediateRender: false }, t1 - 0.12);
    tl.fromTo(g("ask"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, t0);
    k.rise($("#s06-say1"), w("moment") - 0.1, { y: 18, dur: 0.5 });
    k.rise($("#s06-say2"), w("its") - 0.05, { y: 18, dur: 0.5 });
    band(5, t1 - 0.1); band(3, t1 + 0.1);
    tl.fromTo(g("r3p"), { opacity: 1 }, { opacity: 0, duration: 0.14, ease: "none" }, t1 + 0.15);
    tl.fromTo(g("r3r"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t1 + 0.28);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("asks"), vol: 0.16 },
      { name: "tick", at: ctx.word("database") + 0.05, vol: 0.14 },
      { name: "tick", at: ctx.word("oldest") + 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("nobody"), vol: 0.2 },
      { name: "seal", at: ctx.word("name") + 0.06, vol: 0.28 },
    ];
  },
};
