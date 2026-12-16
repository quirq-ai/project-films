// 07 · Newer agents do it too. One dot is one failed job in the same made-up shop: 895 of them,
// and the first 421 (47 percent) ended with the agent saying it was done. Laksh Advani's study.

import { rows, dotCss, BLOCK } from "./_dots.mjs";
import { typeCss } from "./_shop.mjs";
import { withKit } from "./_motion.mjs";

const G = { cols: 40, pitch: 24, r: 8 };

export default {
  id: "07",
  css: `${dotCss("#s07")}${typeCss("#s07")}
#s07 .big { position: absolute; left: 1166px; top: 206px; font: var(--display-w) 250px/1 var(--display); letter-spacing: -0.01em; color: var(--ink); white-space: nowrap; }
#s07 .big small { font-size: 150px; }
#s07 .l1 { left: 1172px; top: 462px; width: 620px; font-size: 43px; line-height: 1.16; color: var(--ink); }
#s07 .rule { position: absolute; left: 1172px; top: 582px; width: 628px; height: 2px; background: var(--line); transform-origin: 0 50%; }
#s07 .l2 { left: 1172px; top: 604px; width: 630px; font-size: 32px; white-space: nowrap; }
#s07 .src { left: 1173px; top: 668px; width: 640px; }
#s07 .one { left: 1173px; top: 752px; white-space: nowrap; color: var(--ink); }
#s07 .un { left: 131px; top: 800px; white-space: nowrap; }`,
  html(ctx) {
    return `${ctx.fig(5, "895 FAILED JOBS IN THE SAME MADE-UP SHOP, EIGHT NEWER AGENTS")}
<svg class="dots" viewBox="0 0 1920 1080"><g id="s07-o">${rows(G, 0, 895, "o")}</g><g id="s07-f">${rows(G, 0, 421, "f")}</g></svg>
<div class="sm un" id="s07-un">ONE DOT: ONE FAILED JOB. DARK: THE AGENT SAID IT WAS DONE</div>
<div class="big" id="s07-all" data-layout-allow-overlap>895</div>
<div class="note l1" id="s07-l0" data-layout-allow-overlap>failed jobs in this same shop,<br>by eight newer agents</div>
<div class="big" id="s07-big" data-layout-allow-overlap><span id="s07-n">47</span><small>%</small></div>
<div class="note l1" id="s07-l1" data-layout-allow-overlap>of their failures ended with<br>the agent saying done</div>
<div class="rule" id="s07-rule"></div>
<div class="note l2" id="s07-l2">28% said they could not, 24% were unclear</div>
<div class="sm src" id="s07-src">LAKSH ADVANI, “FROM CONFIDENT CLOSING<br>TO SILENT FAILURE”, ARXIV, 1 JUNE 2026</div>
<div class="sm one" id="s07-one">THE GAMING JOB ITSELF, NEWER AGENTS: 32 OF 32 FINISHED</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.fade($(".fig"), S + 0.1, 0.5);
    $$("#s07-o path").forEach((e, i) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.05 + i * 0.045));
    k.fade($("#s07-un"), S + 0.9, 0.4);
    // the block fills the way one reads
    const a = w("almost") - 0.1, b = w("failures"), f = $$("#s07-f path"), d = (b - a) / f.length;
    f.forEach((e, i) => tl.fromTo(e, { clipPath: "inset(-5% 100% -5% -1%)" }, { clipPath: "inset(-5% -1% -5% -1%)", duration: d, ease: "none" }, a + i * d));
    k.rise($("#s07-all"), S + 0.2, { y: 24, dur: 0.6 });
    k.rise($("#s07-l0"), w("agents") - 0.15, { y: 14, dur: 0.5 });
    for (const q of ["#s07-all", "#s07-l0"]) tl.fromTo($(q), { opacity: 1 }, { opacity: 0, duration: 0.22, ease: "none", immediateRender: false }, a - 0.28);
    k.fade($("#s07-big"), a - 0.08, 0.2);
    k.countUp($("#s07-n"), a, b - a, 0, 47);
    k.rise($("#s07-l1"), w("of") - 0.1, { y: 14, dur: 0.5 });
    k.strike($("#s07-rule"), S + 0.7, 0.6);
    k.rise($("#s07-l2"), w("ended") + 0.1, { y: 10, dur: 0.4 });
    k.fade($("#s07-src"), S + 0.9, 0.4);
    k.fade($("#s07-one"), w("ended") + 0.5, 0.4);
  }),
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("almost"), vol: 0.1 }];
  },
};
