// 11 · An agent at work (FIG. 7, night). euler's own run log from the LOCAL RUN (FACTS.md), the
// scratch folder line left out: it follows the hub, takes the hook's push, then commits and
// pushes the two edits made in its folder. On "Every three seconds" the step chip (the default
// interval, cli/src/cli.ts:1033); on "committed" the commit lines are marked; on "pushed" the
// push lines; on "own name" the hub's Activity feed (a crop of the same run's app) circles
// the two pushes it shows under euler. The footnote says plainly that the two edits were made
// by hand, standing in for the agent's own tools.

import { mount } from "./_mount.mjs";

const CROP = { x: 292, y: 245, w: 608, h: 275 };
const M = { x: 1030, y: 262, w: 780 };

const LOG = [
  ["06:24:46", "following 3 projects", ""],
  ["06:25:07", "site: pulled 199efb2", ""],
  ["06:25:22", "euler: <c>committed</c> MEMORY.md (6580a10)", "c"],
  ["06:25:22", "euler: <p>pushed 1 commit</p> (6580a10)", "p"],
  ["06:25:25", "docs: <c>committed</c> faq.md (e86f064)", "c"],
  ["06:25:25", "docs: <p>pushed 1 commit</p> (e86f064)", "p"],
];

export default {
  id: "11",
  css: `
#s11 .term { position: absolute; left: 120px; top: 262px; width: 830px; height: 356px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(0,0,0,.08), 0 40px 80px -30px rgba(0,0,0,.45); overflow: hidden; }
#s11 .bar { height: 52px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
#s11 .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
#s11 .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s11 .body { padding: 24px 30px; font: 400 22px/1.6 "JetBrains Mono", monospace; color: var(--ink); font-variant-ligatures: none; }
#s11 .ln { height: 35px; white-space: pre; }
#s11 .ps { color: var(--link); }
#s11 .t { color: var(--muted); }
#s11 .mk { position: relative; z-index: 0; isolation: isolate; }
#s11 .mk i { position: absolute; z-index: -1; left: -4px; right: -4px; top: 2px; bottom: 0; border-radius: 4px; background: color-mix(in oklab, var(--link) 26%, transparent); }
#s11 .chip { position: absolute; left: 120px; top: 650px; display: flex; align-items: center; gap: 14px; height: 56px; padding: 0 26px 0 18px; border: 2px solid var(--link); border-radius: 28px; background: var(--surface); font: 500 21px/1 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s11 .chip svg { width: 30px; height: 30px; stroke: var(--link); stroke-width: 2.2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s11 .note { position: absolute; left: 120px; top: 800px; font: 400 15px/1.4 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s11 .callout-label.r2 { left: ${M.x}px; }
`,
  html(ctx) {
    const e = ctx.esc;
    const fmt = (s) => e(s).replace(/&lt;([cp])&gt;(.*?)&lt;\/[cp]&gt;/g, (_, k, t) => `<span class="mk">${t}<i class="mk-${k}"></i></span>`);
    const log = LOG.map(([t, s], i) => `<div class="ln" id="s11-l${i}"><span class="t">${t}</span>  ${fmt(s)}</div>`).join("");
    const m = mount(ctx, "local-activity@2x.png", CROP, M, { id: "s11-m" });
    const { X, Y } = m;
    const row = (y) => ({ cx: X(400), cy: Y(y), rx: Math.round(112 * m.s), ry: Math.round(25 * m.s) });
    const r1 = row(376);
    const r2 = row(435);
    const loop = `<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4.5h-4.5"/></svg>`;
    return `${ctx.fig(7, "AN AGENT AT WORK · LOCAL RUN, ACME")}
<div class="term" id="s11-term">
  <div class="bar"><i></i><i></i><i></i><span>EULER · THE AGENT, RUNNING</span></div>
  <div class="body"><div class="ln"><span class="ps">$ </span><span id="s11-cmd">hub agent run euler --host sandbox-1</span></div>${log}</div>
</div>
<div class="chip" id="s11-chip"><span id="s11-loop">${loop}</span>autosync: a step every 3 s, and on every push</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <ellipse pathLength="100" id="s11-c1" cx="${r1.cx}" cy="${r1.cy}" rx="${r1.rx}" ry="${r1.ry}"/>
  <ellipse pathLength="100" id="s11-c2" cx="${r2.cx}" cy="${r2.cy}" rx="${r2.rx}" ry="${r2.ry}"/>
</svg>
<div class="callout-label r2" id="s11-t1" style="top:${M.y + m.h + 22}px">pushed as euler, in the hub's feed</div>
<div class="note" id="s11-note">ILLUSTRATIVE: THE TWO EDITS WERE MADE BY HAND; THE COMMITS AND PUSHES ARE AUTOSYNC'S</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    tl.fromTo($("#s11-term"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    tl.fromTo($("#s11-m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.3);
    k.typeOn($("#s11-cmd"), S + 0.2, 0.7);
    const runs = k.word(seg, "runs");
    tl.fromTo([$("#s11-l0"), $("#s11-l1")], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.35 }, runs - 0.1);
    const every = k.word(seg, "Every") - 0.15;
    k.rise($("#s11-chip"), every, { y: 12, dur: 0.5 });
    tl.fromTo($("#s11-loop"), { rotation: 0 }, { rotation: 720, duration: Math.max(0.5, S + T - every), ease: "none", transformOrigin: "50% 50%" }, every);
    const com = k.word(seg, "committed") - 0.2;
    tl.fromTo([$("#s11-l2"), $("#s11-l4")], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.25 }, com - 0.35);
    k.strike($$(".mk-c"), com + 0.1, 0.4, 0.15);
    const pu = k.word(seg, "pushed") - 0.2;
    tl.fromTo([$("#s11-l3"), $("#s11-l5")], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.25 }, pu - 0.3);
    k.strike($$(".mk-p"), pu + 0.1, 0.4, 0.15);
    const own = k.word(seg, "own") - 0.15;
    k.draw([$("#s11-c1"), $("#s11-c2")], own, 0.6, 0.2, "power2.inOut");
    k.rise($("#s11-t1"), own + 0.4, { y: 10, dur: 0.5 });
    k.fade($("#s11-note"), every + 0.3, 0.6, 0, 1);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.2, vol: 0.22 },
      { name: "tick", at: ctx.word("committed"), vol: 0.18 },
      { name: "tick", at: ctx.word("pushed"), vol: 0.18 },
    ];
  },
};
