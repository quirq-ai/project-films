// 08 · Six days in sixty-seven minutes, on one scale. All the testing laid end to end is a band as
// wide as the film, a piece for each of its 146 hours. Then the pieces are shared out: the same
// pieces stand on top of each other, and all of it is as wide as sixty-seven minutes.

import { act } from "./_act.mjs";
import { fixSheet, trunk, trunkCss, WAIT } from "./_trunk.mjs";

const N = 146, B = { x: 120, y: 774, w: 1690, h: 46 }, HOUR = B.w / N;
const TW = { x: 1490, y: 212, w: (67 / 60) * HOUR, h: 3 };
const day = (i) => B.x + i * 24 * HOUR;
const r = (n) => Math.round(n * 100) / 100;
export default {
  id: "08",
  css: `${trunkCss("#s08")}
#s08 .pc { position: absolute; left: ${B.x}px; top: ${B.y}px; width: ${r(HOUR - 1.6)}px; height: ${B.h}px; background: var(--link); transform-origin: 0 0; }
#s08 .ghost { position: absolute; left: ${B.x - 3}px; top: ${B.y - 4}px; width: ${B.w + 4}px; height: ${B.h + 8}px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 4px; }
#s08 .was { position: absolute; left: ${B.x}px; top: ${B.y}px; width: ${B.w - 2}px; height: ${B.h}px; background: var(--link); }
#s08 .cut { position: absolute; left: ${B.x}px; top: ${B.y}px; width: ${r(TW.w)}px; height: ${B.h}px; background: var(--link); transform-origin: 50% 100%; }
#s08 #s08-cutt { left: ${B.x}px; top: ${B.y + B.h + 14}px; color: var(--link); font-weight: 700; }
#s08 .tall { position: absolute; left: ${TW.x - 4}px; top: ${TW.y - 4}px; width: ${r(TW.w + 8)}px; height: ${N * TW.h + 8}px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 3px; }
#s08 .tick { position: absolute; top: ${B.y - 16}px; width: 2px; height: 12px; background: var(--ink); }
#s08 .dn { position: absolute; top: ${B.y + B.h + 12}px; font: italic var(--serif-w) 28px/1 var(--serif); color: var(--ink2); white-space: nowrap; transform: translateX(-50%); }
#s08 #s08-six { left: 1068px; top: 226px; font-size: 250px; }
#s08 #s08-sixt { left: 1192px; top: 359px; font-size: 92px; }
#s08 #s08-sixs { left: 1076px; top: 494px; font-size: 36px; }
#s08 #s08-min { left: 1540px; top: 226px; font-size: 250px; }
#s08 #s08-mint { left: 1552px; top: 456px; font-size: 76px; }
#s08 #s08-mins { left: 1554px; top: 542px; font-size: 36px; }
#s08 #s08-least { left: 1076px; top: 556px; }
#s08 #s08-one { left: ${B.x}px; top: ${B.y - 62}px; }
`,
  html(ctx) {
    return `${ctx.fig(7, "ALL THE TESTING, ON ONE SCALE")}
${trunk(ctx, "s08", { tag: "MAIN", n: 30 })}
<div class="num" id="s08-six" data-layout-allow-overlap>6</div><div class="word" id="s08-sixt" data-layout-allow-overlap>days</div><div class="say" id="s08-sixs">of testing, end to end</div>
<div class="lab" id="s08-least">AT LEAST: 4 OF THE<br>32 ARE CLOSED TO US</div>
<div class="num" id="s08-min" data-layout-allow-overlap>67</div><div class="word" id="s08-mint" data-layout-allow-overlap>minutes</div><div class="say" id="s08-mins">from start to finish</div>
<div class="lab" id="s08-one">ONE PIECE, ONE HOUR. THERE WERE 1,488 PIECES OF MANY SIZES.</div>
${Array.from({ length: 7 }, (_, i) => `<i class="tick" id="s08-k${i}" style="left:${r(day(i)) - 1}px"></i>`).join("")}
${Array.from({ length: 6 }, (_, i) => `<div class="dn" id="s08-d${i}" style="left:${r(day(i) + 12 * HOUR)}px">day ${i + 1}</div>`).join("")}
<div class="was" id="s08-was"></div><div class="cut" id="s08-cut"></div><div class="lab" id="s08-cutt">67 MIN</div><div class="ghost" id="s08-ghost"></div><div class="tall" id="s08-tall"></div>
<div id="s08-pcs">${Array.from({ length: N }, () => `<i class="pc"></i>`).join("")}</div>
${fixSheet("s08-fix", { x: WAIT.x, y: WAIT.jobs })}`;
  },
  motion: act(({ S, T, k, w, tw, hold, show, gone, rise, hop, line, fig, $, $$, G }) => {
    fig();
    // laid end to end
    const a = w("Add") + 0.05, pcs = $$(".pc");
    show("#s08-ghost", a - 0.1, 0.3);
    pcs.forEach((e, i) => tw(e, { x: i * G.hour, y: -70, scaleX: 1, scaleY: 1, opacity: 0 }, { x: i * G.hour, y: 0, scaleX: 1, scaleY: 1, opacity: 1 }, a + i * 0.0155, 0.34, "power2.out"));
    show("#s08-one", a + 0.5, 0.4);
    for (let i = 0; i < 7; i++) show("#s08-k" + i, a + i * 0.37, 0.2);
    for (let i = 0; i < 6; i++) rise("#s08-d" + i, a + 0.2 + i * 0.37, 10, 0.35);
    tw("#s08-six", { opacity: 0, y: 34 }, { opacity: 1, y: 0 }, w("six") - 0.12, 0.5, "power3.out");
    rise("#s08-sixt", w("days") - 0.1, 20, 0.5);
    rise("#s08-sixs", w("days") + 0.15, 12);
    show("#s08-least", w("days") + 0.5, 0.5);
    // shared out: the same pieces, side by side in time
    const t = w("Shared") - 0.05;
    show("#s08-tall", t + 0.1, 0.4);
    tw("#s08-was", { opacity: 0 }, { opacity: 0.13 }, t + 0.2, 1.2, "none");
    // (each goes along the band to the foot of the tower and climbs it, so that none crosses a word)
    pcs.forEach((e, i) => {
      const nth = (i * 53) % G.n, at = t + nth * 0.0085;
      tw(e, { x: i * G.hour }, { x: G.tx }, at, 0.5, "power2.inOut");
      tw(e, { scaleX: 1, scaleY: 1 }, { scaleX: G.sx, scaleY: G.sy }, at + 0.34, 0.3, "power2.inOut");
      tw(e, { y: 0 }, { y: G.ty + (G.n - 1 - nth) * G.th }, at + 0.38, 0.46, "power2.inOut");
    });
    tw("#s08-min", { opacity: 0, y: 34 }, { opacity: 1, y: 0 }, w("sixty-seven") - 0.12, 0.5, "power3.out");
    tw("#s08-cut", { scaleY: 0 }, { scaleY: 1 }, w("sixty-seven"), 0.45, "power3.out");
    show("#s08-cutt", w("sixty-seven") + 0.2, 0.3);
    k.counter(w("minutes"), "HOURS SINCE THE PROPOSAL", 1, 0.6);
    rise("#s08-mint", w("minutes") - 0.1, 20, 0.5);
    rise("#s08-mins", w("minutes") + 0.15, 12);
  }, { n: N, hour: HOUR, tx: TW.x - B.x, ty: TW.y - B.y, th: TW.h, sx: TW.w / (HOUR - 1.6), sy: (TW.h - 0.7) / B.h }),
  sfx(ctx) {
    const a = ctx.word("Add"), t = ctx.word("Shared");
    return [
      ...Array.from({ length: 7 }, (_, i) => ({ name: "tick", at: a + 0.1 + i * 0.35, vol: 0.12 })),
      { name: "whoosh", at: t + 0.1, vol: 0.18 },
      { name: "lock", at: t + 1.9, vol: 0.2 },
    ];
  },
};
