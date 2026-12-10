// 04 · Q = V x B. The site's unit beat (/what-is-quirq, LOCAL RUN, 11 Dec 2026): "Minted,
// never self-reported." The definition comes from the site's own data file
// (lib/research.ts:107) and settles on "quirq"; the lede is underlined where it says who sets
// B (on "budget") and how V is scored (on "verified"); the formula is ringed on "V times B";
// the legend on the right names B, V and Q as the narrator does.

import { still, CALLOUT_CSS } from "./_kit.mjs";

const CROP = { x: 560, y: 238, w: 760, h: 530 };
const M = { x: 150, y: 214, w: 940 };

export default {
  id: "04",
  css: CALLOUT_CSS("s04") + `
#s04 .col { position: absolute; left: 1170px; top: 222px; width: 640px; }
#s04 .q { font: italic var(--serif-w) 37px/1.24 var(--serif); color: var(--ink); }
#s04 .src { margin-top: 16px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s04 .rule { height: 1.5px; background: var(--line); margin: 30px 0 26px; transform-origin: 0 50%; }
#s04 .lg { display: flex; align-items: baseline; gap: 26px; height: 74px; }
#s04 .lg b { width: 54px; flex: none; text-align: center; font: var(--display-w) 66px/1 var(--display); color: var(--link); }
#s04 .lg span { font: italic var(--serif-w) 31px/1.2 var(--serif); color: var(--ink2); }
#s04 .note { margin-top: 18px; font: 400 15px/1.6 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
`,
  html(ctx) {
    const m = still(ctx, "what-unit@2x.png", CROP, M, { id: "s04-m" });
    const { X, Y } = m;
    // capture pixels (1x): lede line 1 "A human budgets the outcome at value B." x 692 to 1044
    // (text y 509 to 525); "scores completion V against a definition" x 741 to 1078 (y 566 to
    // 583) and "of done," x 692 to 759 (y 594 to 611); the formula x 693 to 916, y 677 to 720
    const u1 = { x0: X(692), x1: X(1044), y: Y(530) };
    const u2 = { x0: X(741), x1: X(1078), y: Y(588) };
    const u3 = { x0: X(692), x1: X(759), y: Y(616) };
    const f = { x0: X(679), y0: Y(664), x1: X(931), y1: Y(732) };
    return `${ctx.fig(2, "/what-is-quirq · LOCAL RUN, 11 DEC 2026")}
<div class="rig" id="s04-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" class="cl" id="s04-u1" d="M${u1.x0} ${u1.y}L${u1.x1} ${u1.y}"/>
  <path pathLength="100" class="cl" id="s04-u2" d="M${u2.x0} ${u2.y}L${u2.x1} ${u2.y}M${u3.x0} ${u3.y}L${u3.x1} ${u3.y}"/>
  <rect pathLength="100" class="cl" id="s04-f" x="${f.x0}" y="${f.y0}" width="${f.x1 - f.x0}" height="${f.y1 - f.y0}" rx="12"/>
</svg>
</div>
<div class="col">
  <div class="q" id="s04-q">“A quirq is one unit of budget currency of verified, owner-valued, delivered work.”</div>
  <div class="src" id="s04-src">THE SITE'S DATA · lib/research.ts:107</div>
  <div class="rule" id="s04-rule"></div>
  <div class="lg" id="s04-B"><b>B</b><span>the budget a person sets</span></div>
  <div class="lg" id="s04-V"><b>V</b><span>completion, scored by checks</span></div>
  <div class="lg" id="s04-Q"><b>Q</b><span>what is minted: V × B</span></div>
  <div class="note" id="s04-n">QUIRQS INHERIT THE BUDGET'S CURRENCY<br>lib/whitepaper.ts:106</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s04-rig"), { scale: 1, transformOrigin: "24% 20%" }, { scale: 1.03, duration: T, ease: "none" }, S);
    const q = k.word(seg, "quirq") - 0.1;
    k.rise($("#s04-q"), q, { y: 14, dur: 0.8 });
    k.fade($("#s04-src"), q + 0.5, 0.5);
    k.strike($("#s04-rule"), q + 0.6, 0.7);
    const b = k.word(seg, "budget") - 0.15;
    k.draw([$("#s04-u1")], b, 0.6, 0, "power2.inOut");
    k.rise($("#s04-B"), b + 0.2, { y: 12, dur: 0.55 });
    const v = k.word(seg, "verified") - 0.15;
    k.draw([$("#s04-u2")], v, 0.7, 0, "power2.inOut");
    k.rise($("#s04-V"), v + 0.2, { y: 12, dur: 0.55 });
    k.draw([$("#s04-f")], k.word(seg, "V") - 0.15, 0.7, 0, "power2.inOut");
    const mi = k.word(seg, "minted") - 0.2;
    k.rise($("#s04-Q"), mi, { y: 12, dur: 0.55 });
    k.fade($("#s04-n"), mi + 0.5, 0.6);
  },
};
