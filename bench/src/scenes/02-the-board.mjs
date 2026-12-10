// 02 · The board. The live leaderboard (bench.quirq.dev, captured 10 Dec 2026, UTC). It rises
// in its mount; three callouts land on the words: the stats row on "tested" (the same tests,
// every run), the GPU chip on "machine", and the use-case pills on "ranked".

import { mount } from "./_mount.mjs";

const CROP = { x: 130, y: 0, w: 1180, h: 658 };
const M = { x: 130, y: 222, w: 1156 };

export default {
  id: "02",
  css: `
#s02 .rig { position: absolute; inset: 0; transform-origin: 700px 540px; }
#s02 .callout-label { left: 1322px; }
`,
  html(ctx) {
    const m = mount(ctx, "board@2x.png", CROP, M, { id: "s02-m" });
    const { X, Y } = m;
    const chip = [X(1064), Y(10), X(1246), Y(46)];
    const stats = [X(148), Y(174), X(1292), Y(260)];
    const pills = [X(198), Y(280), X(918), Y(316)];
    const mid = (r) => Math.round((r[1] + r[3]) / 2);
    const box = (id, r, rx) => `<rect pathLength="100" id="${id}" x="${r[0]}" y="${r[1]}" width="${r[2] - r[0]}" height="${r[3] - r[1]}" rx="${rx}"/>`;
    const lead = (id, r) => `<path pathLength="100" id="${id}" d="M${r[2] + 4} ${mid(r)}L1310 ${mid(r)}"/>`;
    return `${ctx.fig(2, "THE BOARD · LIVE, 10 DEC 2026")}
<div class="rig" id="s02-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${box("s02-c1", stats, 12)}${lead("s02-l1", stats)}
  ${box("s02-c2", chip, 18)}${lead("s02-l2", chip)}
  ${box("s02-c3", pills, 18)}${lead("s02-l3", pills)}
</svg>
<div class="callout-label" id="s02-t1" style="top:${mid(stats) - 18}px">the same tests, every run</div>
<div class="callout-label" id="s02-t2" style="top:${mid(chip) - 18}px">the same machine</div>
<div class="callout-label" id="s02-t3" style="top:${mid(pills) - 18}px">a ranking for each job</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s02-m"), { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s02-rig"), { scale: 1 }, { scale: 1.016, duration: T, ease: "none" }, S);
    const beats = [["tested", 1], ["machine", 2], ["ranked", 3]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.15;
      k.draw([$(`#s02-c${i}`)], t, 0.6, 0, "power2.inOut");
      k.draw([$(`#s02-l${i}`)], t + 0.35, 0.35, 0, "power2.out");
      k.rise($(`#s02-t${i}`), t + 0.5, { y: 10, dur: 0.5 });
    }
  },
};
