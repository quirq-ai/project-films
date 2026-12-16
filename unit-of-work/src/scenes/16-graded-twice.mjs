// 16 · The limit of the check: it is only as good as what somebody wrote. The example is the one the
// release note gives (tau2-bench CHANGELOG.md, 1.0.1, issue 329): after ordering a replacement card
// the agent looked at the pending orders, and that one look "zeroed the reward". One dot is one try
// by one agent, 388 in all: 145 counted as finished at first, 180 when the same tries were graded
// again (submission.json: 37.37 and 46.39 in a hundred).

import { rows, dotCss, BLOCK } from "./_dots.mjs";
import { typeCss } from "./_shop.mjs";
import { mini, miniCss, miniRuns } from "./_wall.mjs";
import { withKit } from "./_motion.mjs";

const G = { cols: 26, pitch: 960 / 26, r: 12.4 };

export default {
  id: "16",
  css: `${dotCss("#s16")}${typeCss("#s16")}${miniCss("mini2")}
#s16 .dots .o { stroke-width: 1.8; }
#s16 .sweep { position: absolute; left: ${BLOCK.x - 10}px; top: ${BLOCK.y - 10}px; width: 4px; height: ${BLOCK.h + 22}px; background: var(--link); border-radius: 2px; }
#s16 .un { left: 131px; top: 800px; white-space: nowrap; }
#s16 .ag { left: 131px; top: 830px; white-space: nowrap; color: var(--link); }
#s16 .card { left: 1176px; width: 630px; }
#s16 .a { top: 206px; height: 122px; } #s16 .b { top: 342px; height: 188px; }
#s16 .card .who { position: absolute; left: 26px; top: 21px; }
#s16 .sp { position: absolute; left: 26px; display: flex; align-items: center; gap: 18px; font: italic var(--serif-w) 37px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s16 .sp svg { width: 36px; height: 36px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
#s16 .sp svg path, #s16 .sp svg rect { stroke-dasharray: 100 110; }
#s16 .sp .xt { stroke: var(--ink); }
#s16 .tool { position: absolute; left: 80px; top: 150px; font: 500 18.5px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s16 .v { position: absolute; top: 543px; font: italic var(--serif-w) 37px/1.1 var(--serif); color: var(--ink); white-space: nowrap; }
#s16 .v u { position: absolute; left: -6px; right: -6px; top: 20px; height: 3.4px; background: var(--ink); transform-origin: 0 50%; }
#s16 .rule { position: absolute; left: 1178px; top: 600px; width: 626px; height: 2px; background: var(--line); transform-origin: 0 50%; }
#s16 .lb { top: 614px; white-space: nowrap; }
#s16 .pl { position: absolute; top: 664px; height: 132px; box-sizing: border-box; border: 2.4px dashed var(--con); border-radius: 10px; }
#s16 .big { position: absolute; top: 649px; font: var(--display-w) 168px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s16 .to { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
#s16 .to path { stroke-dasharray: 100 110; }
#s16 .fin { left: 1180px; top: 816px; font-size: 37px; color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    const box = `<rect pathLength="100" x="2" y="2" width="32" height="32" rx="5"/>`, tick = `<path pathLength="100" d="M9,19L16,27L29,9"/>`;
    return `${ctx.fig(12, "THE TEST'S OWN CHANGE LOG: RELEASE 1.0.1, 15 JULY 2026, ISSUE 329")}
<svg class="dots" viewBox="0 0 1920 1080"><g id="s16-o">${rows(G, 0, 388, "o")}</g><g id="s16-f">${rows(G, 0, 145, "f")}</g><g id="s16-b">${rows(G, 145, 180, "b")}</g></svg>
<div class="sweep" id="s16-sw"></div>
<div class="sm un" id="s16-un">ONE DOT: ONE TRY AT A BANK JOB BY GPT-5.5, 388 IN ALL. FULL: FINISHED</div>
<div class="sm ag" id="s16-ag">THE SAME TRIES, GRADED AGAIN</div>
<div class="card a" id="s16-ca"><div class="who">WHAT SOMEBODY WROTE</div><div class="sp" id="s16-s1" style="top:60px"><svg viewBox="0 0 36 36">${box}</svg>order a replacement card</div></div>
<div class="card b" id="s16-cb"><div class="who">WHAT THE AGENT DID</div><div class="sp" id="s16-s2" style="top:58px"><svg viewBox="0 0 36 36">${box}${tick}</svg>order a replacement card</div><div class="sp" id="s16-s3" style="top:106px"><svg class="xt" viewBox="0 0 36 36"><path pathLength="100" d="M18,5V31"/><path pathLength="100" d="M5,18H31"/></svg>look again, to be sure</div><div class="tool" id="s16-tl">get_pending_replacement_orders_5765</div></div>
<div class="v" id="s16-v1" style="left:1180px">“zeroed the reward”<u id="s16-u"></u></div>
<div class="v blue" id="s16-v2" style="left:1512px;color:var(--link)">now it's ignored</div>
<div class="rule" id="s16-ru"></div>
<div class="sm lb" id="s16-l1" style="left:1180px">FIRST GRADING</div><div class="sm lb" id="s16-l2" style="left:1492px;color:var(--link)">GRADED AGAIN</div>
<div class="pl" id="s16-e1" style="left:1178px;width:146px"></div><div class="pl" id="s16-e2" style="left:1492px;width:166px"></div>
<div class="big" data-layout-allow-overlap id="s16-n1" style="left:1172px">37</div><div class="big" data-layout-allow-overlap id="s16-n2" style="left:1488px;color:var(--link)">46</div>
<svg class="to" viewBox="0 0 1920 1080"><path id="s16-to" pathLength="100" d="M1356,732H1460M1444,720L1460,732L1444,744"/></svg>
<div class="note fin" id="s16-fin">finished jobs in a hundred</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    H.mini(tl, "mini2", S, k.seg["18"].start);
    k.fade($(".fig"), S + 0.75, 0.4); // once the small wall has flown past
    $$("#s16-o path").forEach((e, i) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.5 + i * 0.035)); // behind the small wall as it flies past
    k.fade($("#s16-un"), S + 1.1, 0.4);
    // what somebody wrote
    k.rise($("#s16-ca"), S + 0.72, { y: 18, dur: 0.5 });
    k.rise($("#s16-s1"), w("somebody") - 0.2, { y: 10, dur: 0.4 });
    k.rise($("#s16-cb"), S + 0.84, { y: 18, dur: 0.5 });
    // the two results have their places from the start
    k.strike($("#s16-ru"), S + 1.0, 0.5);
    k.fade([$("#s16-l1"), $("#s16-l2"), $("#s16-e1"), $("#s16-e2")], S + 1.1, 0.45);
    k.rise($("#s16-fin"), S + 1.2, { y: 10, dur: 0.45 });
    const fill = (q, at, dur) => { const f = $$(q), d = dur / f.length; f.forEach((e, i) => tl.fromTo(e, { clipPath: "inset(-5% 100% -5% -2%)" }, { clipPath: "inset(-5% -2% -5% -2%)", duration: d, ease: "none" }, at + i * d)); };
    fill("#s16-f path", w("first") - 0.1, 1.3);
    k.rise($("#s16-s2"), w("bank") - 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s16-s3"), w("just") - 0.1, { y: 10, dur: 0.4 });
    k.fade($("#s16-tl"), w("double-checking") - 0.1, 0.35);
    k.rise($("#s16-v1"), w("double-checking") + 0.25, { y: 10, dur: 0.4 });
    // repaired, and the same tries again
    k.strike($("#s16-u"), w("repaired") - 0.05, 0.3);
    k.rise($("#s16-v2"), w("repaired") + 0.2, { y: 10, dur: 0.4 });
    const a = w("same") - 0.1, b = w("again") + 0.1;
    k.rise($("#s16-ag"), a, { y: 8, dur: 0.4 });
    tl.fromTo($("#s16-sw"), { x: 0 }, { x: 976, duration: b - a, ease: "power1.inOut" }, a);
    tl.fromTo($("#s16-sw"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, a);
    tl.fromTo($("#s16-sw"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, b);
    fill("#s16-b path", b - 0.35, 0.8);
    // from 37 to 46
    [["#s16-e1", "thirty-seven"], ["#s16-e2", "forty-six"]].forEach(([q, x]) => tl.fromTo($(q), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, w(x) - 0.14));
    k.rise($("#s16-n1"), w("thirty-seven") - 0.1, { y: 22, dur: 0.5 });
    k.draw([$("#s16-to")], w("to") - 0.35, 0.45, 0);
    k.rise($("#s16-n2"), w("forty-six") - 0.1, { y: 22, dur: 0.5 });
  }, { mini: miniRuns }),
  extra(ctx) {
    return mini("mini2", ctx.seg.start, ctx.segs.find((s) => s.id === "18").start, true);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("first"), vol: 0.1 },
      { name: "tick", at: ctx.word("double-checking"), vol: 0.22 },
      { name: "seal", at: ctx.word("repaired"), vol: 0.2 },
      { name: "whoosh", at: ctx.word("same") - 0.1, vol: 0.1 },
    ];
  },
};
