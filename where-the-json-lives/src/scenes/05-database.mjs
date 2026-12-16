// 05 A program that answers questions. The drawers shut, a line goes round all of them (it is one
// file now), and a counter comes to stand in front: the database. The same question is put to the
// folder and to the counter, on one clock and one scale. Then the wall darkens again: it still
// reads every record.
import { at, base } from "./_mount.mjs";
import { slip, slipCss } from "./_close-wall.mjs";
import { TIMED, nameplate, pins, roomCss, wall } from "./_room.mjs";

const MAX = 640, FOLDER = 324.3, DB = 8.2, RX = 1424;
export default {
  id: "05",
  css: `${base("#s05")}${slipCss("#s05")}${roomCss("#s05")}
#s05-cam { transform-origin: 0 0; }
#s05 .plate-wall .fr { stroke-dasharray: 100 110; }
#s05 .bar { height: 26px; transform-origin: 0 50%; }
#s05 .bar.f { background: var(--ink); } #s05 .bar.d { background: var(--link); }
#s05 .v { font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s05 .v small { font: 400 18px/1 "JetBrains Mono", monospace; color: var(--ink2); margin-left: 12px; }`,
  html(ctx) {
    return `<div class="pw" id="s05-cam"><div class="pw">${wall(ctx, "05")}</div>${pins("s05")}
<div id="s05-ct">${nameplate("s05", "SQLite", "A DATABASE, IN ONE FILE")}
<div class="bd">
  <div id="s05-sql" style="left:0;top:0"><div class="lab" style="left:24px;top:26px">THE SAME QUESTION, SO THAT A PROGRAM CAN ANSWER IT</div><div class="code" style="left:24px;top:72px;font-size:24px">SELECT tag FROM items WHERE body->>'what' = 'umbrella' AND body->>'colour' = 'blue'</div></div>
  <div id="s05-race" style="left:0;top:0">
    <div class="lab" style="left:24px;top:24px">THE FOLDER</div><div class="bar f" id="s05-b0" style="position:absolute;left:214px;top:24px;width:${MAX}px"></div><div class="v" id="s05-v0" style="position:absolute;left:${214 + MAX + 20}px;top:13px">324.3<small>thousandths of a second</small></div>
    <div class="lab" style="left:24px;top:68px">THE DATABASE</div><div class="bar d" id="s05-b1" style="position:absolute;left:214px;top:68px;width:${((MAX * DB) / FOLDER).toFixed(1)}px"></div><div class="v" id="s05-v1" style="position:absolute;left:${214 + 36}px;top:57px">8.2<small>thousandths of a second</small></div>
    <div class="lab" id="s05-slow" style="left:24px;top:110px;font-size:16px">FINDING THE BLUE UMBRELLAS, SHOWN 8 TIMES SLOWER</div>
  </div>
</div></div></div>
${slip("s05-s", RX, 214, 382, "WHAT DO YOU KNOW?", [["what", "umbrella"], ["colour", "blue"]])}
<div id="s05-ph"><div class="note" ${at(RX, 440)}>Already in every phone,<br>and in every Mac.</div><div class="lab" ${at(RX, 520)}>SQLITE.ORG</div></div>
<div id="s05-plan"><div class="lab" ${at(RX, 440)}>SQLITE'S OWN PLAN</div><div class="code" ${at(RX, 468)}><span style="font-size:34px">SCAN items</span></div><div class="note" ${at(RX, 536)}>One record after another,<br>all 20,000 of them.</div></div>
${ctx.fig(2, `LOCAL RUN · SQLITE 3.47.0, PYTHON 3.13.0 · ${TIMED}`)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), $$ = (s) => k.$$(s, el), w = (x, n) => k.word(seg, x, n), off = { immediateRender: false };
    const all = w("all"), keeps = w("keeps"), ans = w("answer"), db = w("database"), lite = w("SQLite"), still = w("still");
    // the drawers shut, the view settles, and the counter comes in
    k.counter(S, "RECORDS READ", 20000, 0.01);
    k.counter(S + 0.25, "RECORDS READ", 0, 0.5);
    tl.fromTo($("#s05-cam"), { x: 25, y: -4, scale: 1.25 }, { x: 0, y: 0, scale: 1, duration: 1.3, ease: "power3.inOut" }, S + 0.1);
    const op = $$(".K-open g"), P = $$(".pin");
    op.forEach((g, i) => tl.fromTo(g, { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none" }, S + 0.08 + i * 0.025));
    tl.fromTo(P, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, S + 0.08);
    const C = [$(".K-counter"), $(".K-counterx")];
    tl.fromTo(C, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, w("program") - 0.45);
    // one line round all of them: one file
    k.draw([$(".fr")], all - 0.1, keeps - all + 0.45, 0, "power2.inOut");
    k.fade($(".fig"), S + 0.2, 0.5);
    // the same slip, and the question
    k.rise($("#s05-s"), w("program") - 0.1, { y: 24, dur: 0.5 });
    k.fade($("#s05-sql .lab"), w("questions") - 0.05, 0.35);
    tl.fromTo($("#s05-sql .code"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.7, ease: "steps(84)" }, w("questions"));
    k.rise($("#s05-nps"), db - 0.05, { y: 10, dur: 0.45 });
    k.rise($("#s05-npn"), lite - 0.08, { y: 22, dur: 0.55 });
    k.fade($("#s05-ph"), lite + 0.25, 0.4);
    // the race: one clock for both, 8 times slower than it ran
    const t0 = lite + 1.0;
    tl.fromTo($("#s05-sql"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", ...off }, t0 - 0.55);
    k.fade($$("#s05-race .lab"), t0 - 0.3, 0.3);
    tl.fromTo($("#s05-b0"), { scaleX: 0 }, { scaleX: 1, duration: 0.3243 * 8, ease: "none" }, t0);
    tl.fromTo($("#s05-b1"), { scaleX: 0 }, { scaleX: 1, duration: 0.0082 * 8, ease: "none" }, t0);
    k.fade($("#s05-v1"), t0 + 0.12, 0.2);
    k.fade($("#s05-v0"), t0 + 0.3243 * 8 + 0.02, 0.2);
    P.forEach((p) => tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", ...off }, t0 + 0.1));
    // and still: every record
    const D = 1.45, t1 = still - 0.05;
    tl.fromTo($("#s05-ph"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", ...off }, t1 - 0.2);
    k.rise($("#s05-plan"), t1 + 0.05, { y: 12, dur: 0.4 });
    op.forEach((g, i) => {
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.01, ease: "none", ...off }, t1 - 0.02);
      tl.fromTo(g.firstElementChild, { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.01, ease: "none", ...off }, S + 1.2);
      tl.fromTo(g.firstElementChild, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: D / 20, ease: "none", ...off }, t1 + (i * D) / 20);
      k.counter(t1 + (i * D) / 20, "RECORDS READ", (i + 1) * 1000, D / 20);
    });
  },
  sfx: (ctx) => [{ name: "seal", at: ctx.word("program") + 0.3, vol: 0.2 }, { name: "keys", at: ctx.word("questions"), vol: 0.26 }, { name: "tick", at: ctx.word("SQLite") + 1.05, vol: 0.26 }, { name: "keys", at: ctx.word("still"), vol: 0.26 }],
};
