// 19 · The close, in daylight. The question of frame 01 and its answer, beside the trunk they were
// found in: the fix is a layer of the code, and its card stands among the rules.

import { act } from "./_act.mjs";
import { closeCss, closeHtml } from "./_close.mjs";
import { AT, trunk, trunkCss } from "./_trunk.mjs";

const X = 986;
export default {
  id: "19",
  css: `${trunkCss("#s19")}${closeCss("#s19")}
#s19 .q { position: absolute; left: ${X}px; font: var(--display-w) 78px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s19 .q.ask { color: var(--ink2); font-size: 56px; }
#s19 .mk { position: absolute; left: ${X - 6}px; width: 286px; height: 72px; background: var(--fix); border-radius: 5px; transform-origin: 0 50%; }
#s19 .half2 { position: absolute; left: ${AT.x + 392}px; top: ${AT.y + 20}px; width: 392px; height: 444px; box-sizing: border-box; border: 5px solid var(--link); border-radius: 13px; }
`,
  html(ctx) {
    return `${trunk(ctx, "s19", { tag: "MAIN", n: 45, fix: 30, lime: true })}
<div class="half2" id="s19-half"></div>
<div class="q ask" id="s19-q" style="top:206px">How does one change get into Chrome?</div>
<div class="q" id="s19-a0" style="top:294px" data-layout-allow-overlap>It passes the rules</div><div class="q" id="s19-a1" style="top:374px" data-layout-allow-overlap>that travel with the code.</div>
<i class="mk" id="s19-mk" style="top:554px" data-layout-allow-overlap></i><div class="q" id="s19-b0" style="top:472px" data-layout-allow-overlap>And a good one leaves</div><div class="q" id="s19-b1" style="top:552px" data-layout-allow-overlap><span id="s19-nr" data-layout-allow-overlap>a new rule</span> behind.</div>
${closeHtml("s19")}`;
  },
  motion: act(({ S, T, k, w, end, tw, hold, show, gone, rise, hop, line, $, $$, G }) => {
    tw("#s19-tk", { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, S + 0.25, 0.9, "power2.out");
    tw("#s19-q", { opacity: 0, y: 24 }, { opacity: 1, y: 0 }, w("how") - 0.1, 0.6, "power3.out");
    tw("#s19-a0", { opacity: 0, y: 24 }, { opacity: 1, y: 0 }, w("passes") - 0.15, 0.5, "power3.out");
    tw("#s19-half", { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1 }, w("rules") - 0.1, 0.4, "power2.out", { transformOrigin: "50% 50%" });
    tw("#s19-a1", { opacity: 0, y: 24 }, { opacity: 1, y: 0 }, w("travel") - 0.1, 0.5, "power3.out");
    gone("#s19-half", w("good") - 0.1, 0.5);
    tw("#s19-b0", { opacity: 0, y: 24 }, { opacity: 1, y: 0 }, w("And") - 0.1, 0.5, "power3.out");
    tw("#s19-b1", { opacity: 0, y: 24 }, { opacity: 1, y: 0 }, w("a", 1) - 0.05, 0.5, "power3.out");
    tw("#s19-mk", { scaleX: 0 }, { scaleX: 1 }, w("new") - 0.1, 0.5, "power3.inOut");
    tw("#s19-tab", { y: 0 }, { y: -16 }, w("rule") - 0.1, 0.25, "power2.out");
    tw("#s19-tab", { y: -16 }, { y: 0 }, w("rule") + 0.2, 0.5, "elastic.out(1, 0.5)");
    k.rise($("#s19-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s19-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s19-credit"), end + 0.8, { y: 12, dur: 0.8 });
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("new") - 0.1, vol: 0.2 },
      { name: "seal", at: ctx.word("rule"), vol: 0.2 },
    ];
  },
};
