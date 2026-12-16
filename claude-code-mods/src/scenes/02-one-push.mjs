// 02 · One push would wipe out Priya's fix. The two copies and the wire between them, with no
// gantry yet. Her block lands on the team's copy; a plain push comes back refused; the forced
// one puts your copy in place of theirs, and her block is knocked off. Git's two lines are the
// lab's (lab/out.txt, sections 0 and 1), with no mod at all.

import { stage, stageCss, act, FLOOR, WIRED, work, hollow, slip, names, stamp } from "./_stage.mjs";
import { L, R, BW, G, BH, SLIP } from "../../assets/plates/src/line-geo.mjs";

// dotted lines from your stack to the team's, left open in the middle for the words
const dots = (y) => [[438, 690], [1230, 1482]].map(([a, b]) => Array.from({ length: Math.floor((b - a) / 12) }, (_, i) => `M${a + i * 12},${y}h5`).join("")).join("");

export default {
  id: "02",
  css: `${stageCss("#s02")}
#s02 .ca { left: 570px; top: 560px; width: 780px; height: 186px; }
#s02 .ca::before, #s02 .ca::after { display: none; }
#s02 .ca .hd { text-align: left; left: 30px; }
#s02 .tx { position: absolute; left: 30px; font: 500 23px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; color: var(--ink2); }
#s02 .tx.r { color: var(--ink); font-weight: 600; }
#s02 .say { position: absolute; font: italic var(--serif-w) 36px/1.1 var(--serif); white-space: nowrap; color: var(--ink2); }
#s02 .say.p { color: var(--link); }
#s02 .ln { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#s02 .ln path { stroke-dasharray: 100 110; }
#s02 .ln .i path { stroke: var(--ink2); }
#s02 .ln .d path { stroke: var(--con); stroke-width: 2; }
#s02 .same { position: absolute; left: 660px; width: 600px; top: 752px; text-align: center; font: italic var(--serif-w) 36px/1.1 var(--serif); color: var(--ink2); }`,
  html(ctx) {
    return `${ctx.fig(2, "LOCAL RUN, REAL GIT, NO MOD")}
<div class="ttl" id="s02-t">Two copies, one push</div>
<div class="sm" style="left:121px;top:296px" id="s02-sm">SAY YOU LET CLAUDE PUSH WITHOUT ASKING</div>
${stage(ctx, "s02", {
      back: [...FLOOR, ...WIRED],
      under: `${work("s02-a1", "start", L, 0)}${work("s02-a2", "price", L, 1)}${work("s02-a3", "yours", L, 2)}
${work("s02-b1", "start", R, 0)}${work("s02-b2", "price", R, 1)}${work("s02-hers", "hers", R, 2)}${work("s02-new", "yours", R, 2)}${hollow("s02-gone")}${names()}`,
      slips: slip("s02-slip", "git push", "--force", { more: stamp("s02-no", 84, SLIP.top + 62, "REFUSED", 184) }),
    })}
<svg class="ln" viewBox="0 0 1920 1080"><g id="s02-l1"><path pathLength="100" d="M1376,520C1460,512 1520,540 1552,616M1538,600L1552,616L1562,596"/></g><g class="i" id="s02-l2"><path pathLength="100" d="M590,520C506,512 440,540 398,616M396,596L398,616L416,604"/></g><g class="d" id="s02-d"><path pathLength="100" d="${dots(739)}"/><path pathLength="100" d="${dots(801)}"/></g></svg>
<div class="same" id="s02-same"><span>the same in both copies</span></div>
<div class="say p" id="s02-p" style="right:560px;top:494px">a fix from Priya</div>
<div class="say" id="s02-y" style="left:606px;top:494px">you haven't seen it</div>
<div class="board ca" id="s02-ca"><div class="hd">WHAT GIT SAYS</div>
<div class="tx" id="s02-c1" style="top:50px">$ git push</div><div class="tx r" id="s02-c2" style="top:80px"> ! [rejected]        main -> main (fetch first)</div>
<div class="tx" id="s02-c3" style="top:116px">$ git push --force</div><div class="tx r" id="s02-c4" style="top:146px"> + dfac94a...0d0e975 main -> main (forced update)</div></div>`;
  },
  motion: act(function (tl, S, T, k, seg, el, M) {
    const { $, $$, w, mv, set, show, hide } = M;
    M.fig();
    k.rise($("#s02-t"), S + 0.1, { y: 14, dur: 0.5 });
    k.fade($("#s02-sm"), S + 0.35, 0.4);
    // the stage draws itself in a second
    k.draw($$(".K-ground line, .K-ends path, .K-ends line, .K-ends rect, .K-wire line"), S + 0.02, 0.6, 0.35);
    tl.fromTo($(".K-ends"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.06);
    tl.fromTo($$(".K-wheels, .K-groundd, .K-endsd, .K-wheelsd"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.3);
    ["#s02-a1", "#s02-a2", "#s02-a3", "#s02-b1", "#s02-b2"].forEach((q, i) => { const e = $(q); set(e, { opacity: 0, y: -26 }); mv(e, S + 0.2 + [0, 0.12, 0.24, 0.06, 0.18][i], { opacity: 1, y: 0 }, 0.4, "power2.out"); });
    k.fade($$(".lab"), S + 0.5, 0.4);
    const same = $("#s02-same"), d = $("#s02-d");
    M.rise([same, d], S + 0.65, 10);
    hide([same, d], w("So") - 0.15, 0.3);
    M.rise($("#s02-ca"), w("So") + 0.05, 14);
    set($("#s02-new"), { y: -92, opacity: 0 }); set($("#s02-gone"), { opacity: 0 });
    // her block lands on the team's copy
    const hers = $("#s02-hers");
    set(hers, { x: 0, y: -120, opacity: 0 });
    mv(hers, w("added") - 0.1, { opacity: 1 }, 0.12, "none"); mv(hers, w("added") - 0.1, { y: 0 }, 0.42, "power2.in");
    k.counter(S + 0.02, "PRIYA'S FIX", 0, 0.01); M.count(w("fix"), 1, 0.4);
    const arrow = (q, at) => { set($(q), { opacity: 0 }); mv($(q), at, { opacity: 1 }, 0.05, "none"); k.draw($$(q + " path"), at, 0.5, 0); };
    M.rise($("#s02-p"), w("Priya") + 0.15, 10); arrow("#s02-l1", w("added") + 0.1);
    M.rise($("#s02-y"), w("haven't") - 0.1, 10); arrow("#s02-l2", w("haven't") + 0.2);
    // the plain push goes up and comes back
    const s = M.slip("#s02-slip"), flag = $("#s02-slip-flag"), no = $("#s02-no");
    s.put(M.G.FROM); set(flag, { opacity: 0 }); set(no, { opacity: 0 });
    tl.fromTo($("#s02-slip"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("when") - 0.1);
    k.fade($("#s02-c1"), w("when") + 0.1, 0.25);
    hide(["#s02-l2", "#s02-p", "#s02-l1"].map($), w("So") - 0.1, 0.3); hide($("#s02-y"), w("pushes") - 0.3, 0.25);
    s.go(w("pushes") - 0.05, M.G.TO, 1.3, "power2.inOut");
    M.stampOn(no, w("refuses") - 0.1);
    s.go(w("refuses") + 0.12, M.G.TO - 60, 0.4, "power2.out");
    k.fade($("#s02-c2"), w("refuses") - 0.05, 0.2);
    // then it is forced
    s.go(w("Claude", 1) + 0.1, M.G.FROM + 120, 0.75);
    hide(no, w("force") - 0.05, 0.2);
    set(flag, { x: -22 }); mv(flag, w("force") - 0.08, { opacity: 1 }, 0.1, "none"); mv(flag, w("force") - 0.08, { x: 0 }, 0.35, "back.out(2)");
    k.fade($("#s02-c3"), w("force"), 0.25);
    s.go(w("force") + 0.45, M.G.TO, 1.05, "power2.inOut");
    k.fade($("#s02-c4"), w("replaces") + 0.2, 0.2);
    M.knock(w("replaces") - 0.1, w("fix", 1) - 0.05);
  }),
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("added") + 0.3, vol: 0.22 },
      { name: "seal", at: ctx.word("refuses") + 0.06, vol: 0.28 },
      { name: "keys", at: ctx.word("force") - 0.1, vol: 0.16 },
      { name: "seal", at: ctx.word("replaces") + 0.22, vol: 0.3 },
    ];
  },
};
