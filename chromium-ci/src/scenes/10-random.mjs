// 10 · Tests that fail at random. The other two failures, and then everything they belong to: 20,000
// dots, each a test that is known to fail now and then. If all of those counted, every other change
// would stand where the fix stands now.

import { act } from "./_act.mjs";
import { AT, fixSheet, plainSheet, trunk, trunkCss, WAIT } from "./_trunk.mjs";

const D = { x: 1062, y: 206, p: 5, cols: 150, rows: 133, last: 50 }; // 150 x 133 + 50 = 20,000
const OURS = [[46, 44], [103, 96]].map(([c, r]) => ({ x: D.x + c * D.p + 2.5, y: D.y + r * D.p + 2.5 }));
const Q = Array.from({ length: 10 }, (_, i) => ({ x: 926 + (i % 2) * 58, y: 216 + Math.floor(i / 2) * 56 }));
export default {
  id: "10",
  css: `${trunkCss("#s10")}
#s10 .dots { position: absolute; left: ${D.x}px; top: ${D.y}px; overflow: visible; }
#s10 .dots circle { fill: color-mix(in oklab, var(--ink) 62%, var(--bg)); }
#s10 .our { position: absolute; width: 62px; height: 62px; margin: -31px 0 0 -31px; box-sizing: border-box; border: 4px solid var(--link); border-radius: 50%; background: var(--bg); }
#s10 .our::after { content: ""; position: absolute; left: 50%; top: 50%; width: 15px; height: 15px; margin: -7.5px 0 0 -7.5px; border-radius: 50%; background: var(--link); }
#s10 #s10-wall { stroke-width: 6; }
#s10 #s10-n { left: 110px; top: 706px; font-size: 176px; }
#s10 #s10-t { left: 600px; top: 722px; font-size: 40px; line-height: 1.08; }
#s10 #s10-own { left: 602px; top: 822px; font-weight: 700; color: var(--ink); font-size: 18px; letter-spacing: 0; }
#s10 #s10-ownt { left: 602px; top: 848px; }
#s10 .q .plain { opacity: 1; }
`,
  html(ctx) {
    const w = D.cols * D.p, h = D.rows * D.p;
    return `${ctx.fig(9, "20,000 TESTS THAT FAIL AT RANDOM")}
${trunk(ctx, "s10", { tag: "MAIN", n: 30, rings: ["tests"] })}
<svg class="dots" id="s10-dots" viewBox="0 0 ${w} ${h + D.p}" width="${w}" height="${h + D.p}"><defs><pattern id="s10-p" patternUnits="userSpaceOnUse" width="${D.p}" height="${D.p}"><circle cx="2.5" cy="2.5" r="1.45"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#s10-p)"/><rect y="${h}" width="${D.last * D.p}" height="${D.p}" fill="url(#s10-p)"/></svg>
${OURS.map((o, i) => `<div class="our" id="s10-o${i}" style="left:${o.x}px;top:${o.y}px"></div>`).join("")}
<svg class="wire"><path pathLength="100" id="s10-wall" d="M${AT.x + 780 + 13} 216V640"/></svg>
<div class="q">${Q.map((q, i) => plainSheet(`s10-q${i}`, { ...q, w: 42, h: 52.5 })).join("")}</div>
<div class="num" id="s10-n">20,000</div><div class="say" id="s10-t">tests known to<br>fail at random</div>
<div class="lab" id="s10-own">ignored as they are known to be flaky</div><div class="lab" id="s10-ownt">THE JOB'S OWN WORDS</div>
${fixSheet("s10-fix", { x: WAIT.x, y: WAIT.tests })}`;
  },
  motion: act(({ S, T, k, w, tw, hold, show, gone, rise, hop, line, fig, $, $$, G }) => {
    fig();
    // the other two
    for (let i = 0; i < 2; i++) tw("#s10-o" + i, { opacity: 0, scale: 3.2, x: G.in[i][0], y: G.in[i][1] }, { opacity: 1, scale: 1, x: 0, y: 0 }, w(i ? "two" : "other") - 0.15, 0.7, "expo.out");
    rise("#s10-own", w("known") - 0.05, 12);
    show("#s10-ownt", w("fail"), 0.4);
    // and the crowd they belong to
    const l = w("like") - 0.1;
    tw("#s10-dots", { clipPath: "circle(0px at " + G.c + ")" }, { clipPath: "circle(920px at " + G.c + ")" }, l, 1.9, "power1.in");
    tw("#s10-n", { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, l, 0.5, "power3.out");
    k.countUp($("#s10-n"), l, 1.5, 2, 20000);
    rise("#s10-t", w("thousand") - 0.1, 14);
    // if every one of them counted
    const e = w("every") - 0.1;
    G.q.forEach(([x, y], i) => {
      const at = e + i * 0.19;
      tw("#s10-q" + i, { x: 900, y: (i % 3 - 1) * 60, opacity: 0, rotation: 14 }, { x: 0, y: 0, opacity: 1, rotation: (i * 37) % 13 - 6 }, at, 0.62, "power3.out");
    });
    line("#s10-wall", w("nothing") - 0.1, 0.4);
    hop("#s10-fix", w("nothing"), 1.06);
  }, { in: [[-40, 120], [60, -160]], c: `${OURS[0].x - D.x}px ${OURS[0].y - D.y}px`, q: Q.map((q) => [q.x, q.y]) }),
  sfx(ctx) {
    const e = ctx.word("every") - 0.1;
    return [
      { name: "tick", at: ctx.word("other") + 0.1, vol: 0.22 },
      { name: "tick", at: ctx.word("two") + 0.1, vol: 0.22 },
      { name: "whoosh", at: ctx.word("like"), vol: 0.14 },
      ...[0, 2, 4, 6, 8].map((i) => ({ name: "page", at: e + i * 0.19 + 0.2, vol: 0.1 })),
      { name: "lock", at: ctx.word("nothing"), vol: 0.22 },
    ];
  },
};
